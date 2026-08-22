"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Hero.module.scss";

export default function ParticleImage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    
    let particles = [];
    let animationState = { progress: 1 }; // 1 = scattered, 0 = assembled
    let w, h;
    let img;
    let rafId;
    
    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });

    const initParticles = () => {
      particles = [];
      
      const scale = Math.min(w / img.width, h / img.height) * 0.95; 
      const drawW = Math.floor(img.width * scale);
      const drawH = Math.floor(img.height * scale);
      
      // Dynamic density based on size to maintain ~15k-25k particles max
      let density = Math.max(2, Math.floor(drawW / 150));
      
      const offsetX = (w - drawW) / 2;
      const offsetY = (h - drawH) / 2;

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
            const targetX = x + offsetX;
            const targetY = y + offsetY;
            
            // Scatter from random directions far away, mostly top/sides
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * Math.max(w, h) * 1.5 + Math.max(w, h)*0.5;
            const startX = targetX + Math.cos(angle) * radius;
            const startY = targetY + Math.sin(angle) * radius - h; // biased upwards so they fall in
            
            // We use the exact pixel color from the image (mostly black/grey)
            const r = imgData[index];
            const g = imgData[index + 1];
            const b = imgData[index + 2];
            
            particles.push({
              targetX,
              targetY,
              startX,
              startY,
              // Cache color string for performance
              color: `rgba(${r},${g},${b},${alpha/255})`
            });
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      
      const p = animationState.progress;
      
      // Opt: skip drawing if totally invisible/scattered way out
      if (p > 0.99) return;
      
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        
        const currentX = pt.targetX + (pt.startX - pt.targetX) * p;
        const currentY = pt.targetY + (pt.startY - pt.targetY) * p;
        
        ctx.fillStyle = pt.color;
        // The closer to target, the slightly larger/more solid they can be, or just constant size
        ctx.fillRect(currentX, currentY, 1.5, 1.5); 
      }
    };

    const renderLoop = () => {
      draw();
      rafId = requestAnimationFrame(renderLoop);
    };

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (!canvas.parentElement) return;
        w = canvas.width = canvas.parentElement.clientWidth;
        h = canvas.height = canvas.parentElement.clientHeight;
        if (img && img.complete) {
          initParticles();
        }
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    
    // Initial setup
    w = canvas.width = canvas.parentElement.clientWidth;
    h = canvas.height = canvas.parentElement.clientHeight;

    img = new Image();
    img.src = "/aaryandev-transparent.png"; // Processed image
    img.onload = () => {
      initParticles();
      
      rafId = requestAnimationFrame(renderLoop);
      
      // Entrance Animation
      gsap.to(animationState, {
        progress: 0,
        duration: 2.8,
        ease: "power3.inOut",
        delay: 0.8 // Wait for preloader a bit
      });
      
      // Dissolve on Scroll
      gsap.to(animationState, {
        progress: 1,
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: 1.5 // Smooth scrubbing
        }
      });
    };

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
      cancelAnimationFrame(rafId);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
}
