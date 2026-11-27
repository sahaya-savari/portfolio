import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import LanyardRaw from "./Lanyard";

// Permissive prop types for the untyped Three.js component
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = ComponentType<Record<string, any>>;
const Lanyard = LanyardRaw as unknown as Loose;

function drawRoundedRectPath(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y);
  g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

function drawIdBadgeFace(photo: HTMLImageElement | null, back: boolean): string {
  const W = 1536;
  const H = 2160;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";

  g.fillStyle = "#09090f";
  g.fillRect(0, 0, W, H);

  if (photo) {
    // Sample top-left pixel of photo so the background above the head extends seamlessly past the lanyard hole
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = 1;
    sampleCanvas.height = 1;
    const sc = sampleCanvas.getContext("2d");
    let topBg = "#b6b8bc";
    if (sc) {
      sc.drawImage(photo, 2, 2, 1, 1, 0, 0, 1, 1);
      const px = sc.getImageData(0, 0, 1, 1).data;
      topBg = `rgb(${px[0]}, ${px[1]}, ${px[2]})`;
    }
    g.fillStyle = topBg;
    g.fillRect(0, 0, W, H);

    // Full-bleed edge-to-edge portrait positioned below the lanyard punch-hole
    const topOffset = 200;
    const targetH = Math.round(H * 0.78);
    const s = Math.max(W / photo.width, targetH / photo.height);
    const dw = photo.width * s;
    const dh = photo.height * s;
    g.save();
    g.filter = "contrast(1.04) saturate(1.02)";
    g.drawImage(photo, (W - dw) / 2, topOffset, dw, dh);
    g.restore();

    // Smooth dark gradient over lower suit area for crisp AI DEV text
    const fade = g.createLinearGradient(0, H * 0.56, 0, H * 0.78);
    fade.addColorStop(0, "rgba(9, 9, 15, 0)");
    fade.addColorStop(1, "rgba(9, 9, 15, 1)");
    g.fillStyle = fade;
    g.fillRect(0, H * 0.56, W, H * 0.24);
    g.fillStyle = "#09090f";
    g.fillRect(0, H * 0.78, W, H * 0.22);
  }

  // Bold, large, high-contrast "AI DEV" + Identity at the bottom of the card
  const infoY = Math.round(H * 0.74);
  g.textAlign = "center";
  g.fillStyle = "#ffffff";
  g.font = "800 152px 'Plus Jakarta Sans', system-ui, sans-serif";
  g.fillText(back ? "SAHAYA" : "AI DEV", W / 2, infoY + 150);

  g.fillStyle = "#c7d2fe";
  g.font = "700 62px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  g.fillText(back ? "AI / ML ENGINEER" : "SAHAYA SAVARI F", W / 2, infoY + 255);

  g.fillStyle = "rgba(255, 255, 255, 0.75)";
  g.font = "600 40px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  g.fillText("SAHAYASAVARI.DEV", W / 2, infoY + 340);

  return c.toDataURL("image/png");
}

function useBadge() {
  const [badge, setBadge] = useState<{ front: string; back: string } | null>(null);
  useEffect(() => {
    const img = new Image();
    img.src = `${import.meta.env.BASE_URL}profile.jpg`;
    const draw = (photo: HTMLImageElement | null) => {
      setBadge({
        front: drawIdBadgeFace(photo, false),
        back: drawIdBadgeFace(photo, true),
      });
    };

    if (img.complete && img.naturalWidth > 0) {
      draw(img);
    } else {
      img.onload = () => draw(img);
      img.onerror = () => {
        const fallback = new Image();
        fallback.src = `${import.meta.env.BASE_URL}profile.webp`;
        if (fallback.complete && fallback.naturalWidth > 0) {
          draw(fallback);
        } else {
          fallback.onload = () => draw(fallback);
          fallback.onerror = () => draw(null);
        }
      };
    }
  }, []);
  return badge;
}

export default function HeroBadge() {
  const badge = useBadge();
  if (!badge) return null;
  return (
    <Lanyard
      frontImage={badge.front}
      backImage={badge.back}
      finish="matte"
      metal="silver"
      strapColor="#18181b"
      cardColor="#0b0b14"
      size={0.68}
      strapLength={0.18}
      breeze={0.3}
      intro={false}
      interactive={true}
    />
  );
}
