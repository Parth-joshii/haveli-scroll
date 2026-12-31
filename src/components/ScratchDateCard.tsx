import { useEffect, useRef, useState } from "react";
import { weddingData } from "../data/wedding";

export function ScratchDateCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#D49B35");
    grad.addColorStop(0.5, "#B88A44");
    grad.addColorStop(1, "#E5BD67");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(94, 17, 29, 0.25)";
    for (let i = -20; i < canvas.width + 20; i += 14) {
      ctx.fillRect(i, 0, 2, canvas.height);
    }

    ctx.fillStyle = "#5E111D";
    ctx.font = "600 11px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ SCRATCH TO REVEAL DATE ✦", canvas.width / 2, canvas.height / 2);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="hanging-sway relative w-64 rounded-xl border-2 border-[#B88A44]/70 bg-[#FFFDF8] px-5 py-5 text-center shadow-xl">
      {/* Hanging string */}
      <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 flex flex-col items-center" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#B88A44]" />
        <span className="h-5 w-0.5 bg-[#B88A44]/75" />
      </div>

      <h3 className="font-script text-4xl text-[#7A1C2A]">Save the Date</h3>
      <p className="mt-1 font-garamond text-base italic text-[#3C2620]">We&apos;re Getting Married!</p>
      <p className="mt-2 font-ui text-[10px] font-semibold tracking-[0.26em] text-[#B88A44]">
        {weddingData.date.day}
      </p>

      <div className="relative mx-auto mt-2 h-16 w-full overflow-hidden rounded-lg border border-[#B88A44]/40 bg-[#FAF3E6] flex flex-col items-center justify-center">
        <span className="font-ui text-[10px] font-semibold tracking-[0.22em] text-[#7A1C2A]">
          {weddingData.date.month} {weddingData.date.year}
        </span>
        <span className="font-playfair text-3xl font-semibold text-[#7A1C2A]">
          {weddingData.date.dayNum}
        </span>
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={240}
            height={64}
            onPointerDown={(e) => {
              drawing.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawing.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawing.current = false;
            }}
            onPointerLeave={() => {
              drawing.current = false;
            }}
            className="absolute inset-0 size-full cursor-crosshair touch-none"
          />
        )}
      </div>

      <p className="mt-2 font-ui text-[10px] font-medium tracking-wider text-[#3C2620]/80">
        {weddingData.date.time}
      </p>
      {!revealed && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-2 font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A1C2A] underline decoration-[#B88A44] underline-offset-4"
        >
          Reveal
        </button>
      )}
    </div>
  );
}
