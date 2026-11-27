import { answerQuestion } from "./sahayaKnowledge";

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

const CHAT_API_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_CHAT_API_URL) || "/api/chat";

function isHtmlPayload(text: string): boolean {
  const trimmed = text.trimStart().toLowerCase();
  return trimmed.startsWith("<!doctype") || trimmed.startsWith("<html");
}

export async function sendChatMessage(
  messages: ChatMessage[],
  onChunk?: (chunk: string) => void,
): Promise<string> {
  const lastUserMessage = messages[messages.length - 1]?.content || "";

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

    const res = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`AI API responded with status ${res.status}`);
    }

    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    if (contentType.includes("text/html")) {
      throw new Error("AI API returned HTML instead of chat response");
    }

    // Check if response is streaming plain text (not JSON)
    if (res.body && onChunk && !contentType.includes("application/json")) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        if (isHtmlPayload(fullText)) {
          await reader.cancel();
          throw new Error("AI API streamed HTML instead of chat response");
        }
        onChunk(fullText);
      }

      if (fullText.trim()) return fullText.trim();
    }

    // Fallback to json if non-streaming
    const data = await res.json();
    if (data?.content) return data.content;
    if (data?.error) throw new Error(data.error);

    return answerQuestion(lastUserMessage);
  } catch (err) {
    console.warn("Live AI API unavailable, using offline knowledge base fallback:", err);
    // Graceful offline fallback
    return answerQuestion(lastUserMessage);
  }
}
