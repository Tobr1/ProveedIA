"use client";

import { useEffect, useState } from "react";

type RobotMotion = {
  x: number;
  y: number;
  eyeX: number;
  eyeY: number;
};

export function RobotBackground() {
  const [motion, setMotion] = useState<RobotMotion>({ x: 0, y: 0, eyeX: 0, eyeY: 0 });

  useEffect(() => {
    let frame = 0;

    function handlePointerMove(event: PointerEvent) {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const dx = (event.clientX - centerX) / centerX;
        const dy = (event.clientY - centerY) / centerY;

        setMotion({
          x: Math.max(-1, Math.min(1, dx)) * 18,
          y: Math.max(-1, Math.min(1, dy)) * 14,
          eyeX: Math.max(-1, Math.min(1, dx)) * 6,
          eyeY: Math.max(-1, Math.min(1, dy)) * 5,
        });
      });
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[25] overflow-hidden" aria-hidden="true">
      <div className="absolute right-[-90px] top-[130px] h-[520px] w-[520px] rounded-full bg-blue-500/10 blur-3xl dark:bg-sky-400/10" />
      <div className="absolute bottom-[-160px] left-[28%] h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-400/10" />

      <div
        className="robot-float absolute bottom-8 right-8 hidden opacity-95 transition-transform duration-300 ease-out md:block"
        style={{ transform: `translate3d(${motion.x}px, ${motion.y}px, 0) rotate(${motion.x * 0.14}deg)` }}
      >
        <div className="relative">
          <div className="absolute -left-20 top-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/90 px-4 py-3 text-sm font-black text-[var(--foreground)] shadow-[0_18px_45px_rgba(37,99,235,0.18)] backdrop-blur-md dark:bg-[var(--surface)]/80">
            ProveedIA
          </div>

          <svg width="210" height="250" viewBox="0 0 210 250" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_28px_60px_rgba(37,99,235,0.36)]">
            <path d="M105 48V23" stroke="url(#robotLine)" strokeWidth="8" strokeLinecap="round" />
            <circle cx="105" cy="15" r="11" fill="url(#robotGlow)" />
            <path d="M45 118C25 129 17 148 20 170C24 196 47 211 72 207" stroke="url(#robotLine)" strokeWidth="11" strokeLinecap="round" />
            <path d="M165 118C185 129 193 148 190 170C186 196 163 211 138 207" stroke="url(#robotLine)" strokeWidth="11" strokeLinecap="round" />
            <rect x="38" y="49" width="134" height="108" rx="36" fill="url(#robotFace)" stroke="url(#robotLine)" strokeWidth="7" />
            <rect x="55" y="164" width="100" height="66" rx="26" fill="url(#robotBody)" stroke="url(#robotLine)" strokeWidth="7" />
            <path d="M75 184H135" stroke="white" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" />
            <path d="M75 205H99" stroke="white" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
            <path d="M112 205H136" stroke="white" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
            <g style={{ transform: `translate(${motion.eyeX}px, ${motion.eyeY}px)` }}>
              <circle cx="80" cy="99" r="18" fill="#EAF7FF" />
              <circle cx="130" cy="99" r="18" fill="#EAF7FF" />
              <circle cx="85" cy="101" r="7" fill="#0F51E8" />
              <circle cx="135" cy="101" r="7" fill="#0F51E8" />
              <circle cx="88" cy="98" r="3" fill="white" />
              <circle cx="138" cy="98" r="3" fill="white" />
            </g>
            <path d="M81 131C92 139 118 139 129 131" stroke="#EAF7FF" strokeWidth="7" strokeLinecap="round" />
            <circle cx="48" cy="136" r="8" fill="#22D3EE" opacity="0.9" />
            <circle cx="162" cy="136" r="8" fill="#A78BFA" opacity="0.9" />
            <circle cx="65" cy="237" r="10" fill="url(#robotGlow)" />
            <circle cx="145" cy="237" r="10" fill="url(#robotGlow)" />
            <defs>
              <linearGradient id="robotFace" x1="41" y1="52" x2="174" y2="164" gradientUnits="userSpaceOnUse">
                <stop stopColor="#24C6FF" />
                <stop offset="0.52" stopColor="#2563EB" />
                <stop offset="1" stopColor="#6D28D9" />
              </linearGradient>
              <linearGradient id="robotBody" x1="58" y1="164" x2="155" y2="233" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1D4ED8" />
                <stop offset="1" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="robotLine" x1="18" y1="15" x2="193" y2="236" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7DD3FC" />
                <stop offset="0.55" stopColor="#2563EB" />
                <stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
              <radialGradient id="robotGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(105 15) rotate(90) scale(20)">
                <stop stopColor="#FFFFFF" />
                <stop offset="0.35" stopColor="#38BDF8" />
                <stop offset="1" stopColor="#2563EB" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
