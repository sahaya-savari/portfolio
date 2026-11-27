import { afterEach, describe, expect, it, vi } from "vitest";
import { sendChatMessage } from "../lib/aiService";

describe("sendChatMessage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("falls back to offline knowledge base when /api/chat returns SPA index.html (text/html)", async () => {
    const htmlResponse = new Response("<!DOCTYPE html><html><body>SPA</body></html>", {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(htmlResponse));

    const onChunk = vi.fn();
    const reply = await sendChatMessage(
      [{ role: "user", content: "What are your skills?" }],
      onChunk,
    );

    expect(onChunk).not.toHaveBeenCalled();
    expect(reply).toContain("PostgreSQL");
    expect(reply).toContain("React.js");
  });

  it("parses JSON response without streaming raw JSON string", async () => {
    const jsonResponse = new Response(JSON.stringify({ content: "Direct JSON answer" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse));

    const onChunk = vi.fn();
    const reply = await sendChatMessage([{ role: "user", content: "hi" }], onChunk);

    expect(onChunk).not.toHaveBeenCalled();
    expect(reply).toBe("Direct JSON answer");
  });

  it("streams plain text chunks when API returns text/plain", async () => {
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode("Hello "));
        controller.enqueue(encoder.encode("world!"));
        controller.close();
      },
    });
    const textResponse = new Response(stream, {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(textResponse));

    const chunks: string[] = [];
    const reply = await sendChatMessage([{ role: "user", content: "hi" }], (c) => chunks.push(c));

    expect(chunks).toEqual(["Hello ", "Hello world!"]);
    expect(reply).toBe("Hello world!");
  });

  it("falls back to offline knowledge base on network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network down")));

    const reply = await sendChatMessage([{ role: "user", content: "How can I contact Sahaya?" }]);

    expect(reply).toContain("contact@sahayasavari.dev");
  });
});
