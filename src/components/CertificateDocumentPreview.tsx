import { useEffect, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Loader2, ExternalLink } from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const renderedPdfCache = new Map<string, string>();

/**
 * Trims excessive uniform white/near-white outer margins from a rendered PDF canvas
 * so certificates embedded inside A4 portrait pages fill their viewer cleanly.
 */
function trimUniformMargins(source: HTMLCanvasElement): string {
  const ctx = source.getContext("2d", { willReadFrequently: true });
  if (!ctx) return source.toDataURL("image/png");

  const { width, height } = source;
  const { data } = ctx.getImageData(0, 0, width, height);

  let top = height;
  let bottom = 0;
  let left = width;
  let right = 0;

  // Step by 2px for fast scanning across high-DPI canvases
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      // Non-background pixel (not pure/near white and visible)
      if (a > 20 && (r < 246 || g < 246 || b < 246)) {
        if (y < top) top = y;
        if (y > bottom) bottom = y;
        if (x < left) left = x;
        if (x > right) right = x;
      }
    }
  }

  // Fallback if image was blank or bounds invalid
  if (right <= left || bottom <= top) {
    return source.toDataURL("image/png");
  }

  const pad = 12;
  const cropX = Math.max(0, left - pad);
  const cropY = Math.max(0, top - pad);
  const cropW = Math.min(width - cropX, right - left + pad * 2);
  const cropH = Math.min(height - cropY, bottom - top + pad * 2);

  // Only crop if there's meaningful excess margin (> 4%)
  if (cropW > width * 0.96 && cropH > height * 0.96) {
    return source.toDataURL("image/png");
  }

  const trimmed = document.createElement("canvas");
  trimmed.width = cropW;
  trimmed.height = cropH;
  const tCtx = trimmed.getContext("2d");
  if (!tCtx) return source.toDataURL("image/png");

  tCtx.fillStyle = "#FFFFFF";
  tCtx.fillRect(0, 0, cropW, cropH);
  tCtx.drawImage(source, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

  return trimmed.toDataURL("image/png");
}

interface CertificateDocumentPreviewProps {
  url: string;
  fileType: "pdf" | "image";
  title: string;
  maxHeightClass?: string;
}

export default function CertificateDocumentPreview({
  url,
  fileType,
  title,
  maxHeightClass = "max-h-[420px]",
}: CertificateDocumentPreviewProps) {
  const [renderedSrc, setRenderedSrc] = useState<string | null>(() => {
    if (fileType === "image") return url;
    return renderedPdfCache.get(url) ?? null;
  });
  const [loading, setLoading] = useState<boolean>(
    () => fileType === "pdf" && !renderedPdfCache.has(url)
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (fileType === "image") {
      setRenderedSrc(url);
      setLoading(false);
      setFailed(false);
      return;
    }

    const cached = renderedPdfCache.get(url);
    if (cached) {
      setRenderedSrc(cached);
      setLoading(false);
      setFailed(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setFailed(false);

    (async () => {
      try {
        const loadingTask = pdfjsLib.getDocument({ url });
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);

        const baseViewport = page.getViewport({ scale: 1 });
        // Render around ~1200px wide for sharp display without slowing down mobile
        const targetScale = Math.min(2.2, Math.max(1.2, 1200 / baseViewport.width));
        const viewport = page.getViewport({ scale: targetScale });

        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas 2D unavailable");

        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;

        const dataUrl = trimUniformMargins(canvas);
        renderedPdfCache.set(url, dataUrl);

        if (!cancelled) {
          setRenderedSrc(dataUrl);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setFailed(true);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [url, fileType]);

  if (loading) {
    return (
      <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center gap-2.5 text-[var(--text-muted)]">
        <Loader2 size={22} className="animate-spin text-[var(--accent-emerald)]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
          Rendering Certificate...
        </span>
      </div>
    );
  }

  if (failed || !renderedSrc) {
    return (
      <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-[var(--text-muted)]">
          Preview unavailable inline for this document.
        </p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider text-[#F6F3EC]"
          style={{ backgroundColor: "var(--accent-emerald)" }}
        >
          <span>Open Certificate</span>
          <ExternalLink size={13} />
        </a>
      </div>
    );
  }

  return (
    <img
      src={renderedSrc}
      alt={`${title} certificate`}
      className={`w-full h-auto ${maxHeightClass} object-contain rounded-xl shadow-[var(--shadow-card)] border`}
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "#FFFFFF",
      }}
    />
  );
}
