"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reduceMotion } from "@/utils/animations";

export default function ParticleImage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const prefersReducedMotion = reduceMotion();

    let particles = [];
    const anim = { entrance: 1, scroll: 0 };
    let w = 0;
    let h = 0;
    let pixelRatio = 1;
    const img = new Image();
    let rafId;
    let entranceTween;
    let scrollTween;

    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });

    const initParticles = () => {
      particles = [];
      if (!w || !h || !img.width || !offCtx) return;

      let targetW, targetH, targetX, targetY;
      if (w <= 900) {
        targetW = w * 0.60;
        targetH = h * 0.70;
        targetX = (w * 1.10) - targetW;
        targetY = h * 0.30;
      } else {
        targetW = w * 0.40;
        targetH = h * 0.70;
        targetX = (w * 0.95) - targetW;
        targetY = h * 0.15;
      }

      const scale = Math.min(targetW / img.width, targetH / img.height) * 0.95;
      const drawW = Math.floor(img.width * scale);
      const drawH = Math.floor(img.height * scale);

      const density = Math.max(2, Math.round(drawW / 260));
      const offsetX = targetX + (targetW - drawW) / 2;
      const offsetY = targetY + (targetH - drawH) / 2;

      offCanvas.width = drawW;
      offCanvas.height = drawH;
      offCtx.clearRect(0, 0, drawW, drawH);
      offCtx.drawImage(img, 0, 0, drawW, drawH);

      const imgData = offCtx.getImageData(0, 0, drawW, drawH).data;

      for (let y = 0; y < drawH; y += density) {
        for (let x = 0; x < drawW; x += density) {
          const index = (y * drawW + x) * 4;
          const alpha = imgData[index + 3];

          if (alpha > 50) {
            const finalX = x + offsetX;
            const finalY = y + offsetY;

            const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
            const random = seed - Math.floor(seed);
            const angle = random * Math.PI * 2;
            const radius = Math.max(w, h) * (0.35 + random * 0.8);
            const startX = finalX + Math.cos(angle) * radius;
            const startY = finalY + Math.sin(angle) * radius;

            const r = imgData[index];
            const g = imgData[index + 1];
            const b = imgData[index + 2];

            const luminance = (r * 0.2126 + g * 0.7152 + b * 0.0722) / 255;
            particles.push({
              targetX: finalX,
              targetY: finalY,
              startX,
              startY,
              size: 0.75 + (1 - luminance) * 0.65,
              color: `rgba(${r},${g},${b},${alpha / 255})`,
            });
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const progress = Math.min(1, Math.max(0, anim.entrance + anim.scroll));
      const fade = Math.max(0, 1 - Math.max(0, progress - 0.82) / 0.18);
      if (fade === 0) return;

      ctx.globalAlpha = fade;
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];

        const currentX = pt.targetX + (pt.startX - pt.targetX) * progress;
        const currentY = pt.targetY + (pt.startY - pt.targetY) * progress;

        ctx.fillStyle = pt.color;
        ctx.fillRect(currentX, currentY, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;
    };

    const renderLoop = () => {
      draw();
      rafId = requestAnimationFrame(renderLoop);
    };

    const resizeCanvas = () => {
      if (!canvas.parentElement) return;
      w = canvas.parentElement.clientWidth;
      h = canvas.parentElement.clientHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * pixelRatio);
      canvas.height = Math.round(h * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (img.complete && img.width) {
        initParticles();
        if (prefersReducedMotion) draw();
      }
    };

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 200);
    };

    resizeCanvas();
    window.addEventListener("resize", handleResize);

    img.src = "/aaryandev-transparent.png";
    img.onload = () => {
      initParticles();
      if (prefersReducedMotion) {
        anim.entrance = 0;
        draw();
        return;
      }

      rafId = requestAnimationFrame(renderLoop);

      entranceTween = gsap.to(anim, {
        entrance: 0,
        duration: 3.5,
        ease: "power3.inOut",
        delay: 3.5,
      });

      scrollTween = gsap.to(anim, {
        scroll: 1,
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: window.innerHeight,
          scrub: 0.8,
        },
      });
    };

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      entranceTween?.kill();
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
      img.onload = null;
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
}
