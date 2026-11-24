"use client";

import { useEffect, useRef } from "react";

export default function ShaderGradientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Color palette inspired by luxury spa & terracotta
    const render = () => {
      time += 0.008;
      const w = canvas.width;
      const h = canvas.height;

      // Base deep warm luxury background
      ctx.fillStyle = "#0D0B0A";
      ctx.fillRect(0, 0, w, h);

      // Create multiple overlapping fluid radial orbs
      const orbs = [
        {
          x: w * 0.5 + Math.sin(time * 0.9) * (w * 0.22),
          y: h * 0.5 + Math.cos(time * 0.7) * (h * 0.18),
          r: Math.min(w, h) * 0.55,
          color: "rgba(158, 77, 43, 0.42)", // Terracotta
        },
        {
          x: w * 0.4 + Math.cos(time * 0.8) * (w * 0.25),
          y: h * 0.45 + Math.sin(time * 1.1) * (h * 0.2),
          r: Math.min(w, h) * 0.65,
          color: "rgba(217, 119, 6, 0.35)", // Amber glow
        },
        {
          x: w * 0.6 + Math.sin(time * 1.2) * (w * 0.2),
          y: h * 0.55 + Math.cos(time * 0.9) * (h * 0.22),
          r: Math.min(w, h) * 0.5,
          color: "rgba(72, 82, 67, 0.38)", // Sage / Olive depth
        },
        {
          x: w * 0.5 + Math.cos(time * 1.4) * (w * 0.15),
          y: h * 0.5 + Math.sin(time * 0.8) * (h * 0.15),
          r: Math.min(w, h) * 0.38,
          color: "rgba(245, 234, 225, 0.22)", // Warm silk highlight
        },
      ];

      for (const orb of orbs) {
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, "rgba(13, 11, 10, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none filter blur-[60px] opacity-80"
    />
  );
}
