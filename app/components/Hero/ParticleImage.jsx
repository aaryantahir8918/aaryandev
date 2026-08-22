"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ParticleImage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    
    let particles = [];
    // Separate the two animations to avoid GSAP overwriting conflicts
    let anim = { entrance: 1, scroll: 0 }; 
    let w, h;
    let img = new Image();
    let rafId;
    
    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });

    const initParticles = () => {
      particles = [];
      if (!w || !h || !img.width) return;

      const scale = Math.min(w / img.width, h / img.height) * 0.95; 
      const drawW = Math.floor(img.width * scale);
      const drawH = Math.floor(img.height * scale);
      
      let density = Math.max(2, Math.floor(drawW / 120));
      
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
            
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * Math.max(w, h) * 1.5 + Math.max(w, h)*0.5;
            const startX = targetX + Math.cos(angle) * radius;
            const startY = targetY + Math.sin(angle) * radius - h;
            
            const r = imgData[index];
            const g = imgData[index + 1];
            const b = imgData[index + 2];
            
            particles.push({
              targetX,
              targetY,
              startX,
              startY,
              color: `rgba(${r},${g},${b},${alpha/255})`
            });
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      
      // Combine the two values (clamped to 1)
      const p = Math.min(1, anim.entrance + anim.scroll);
      
      if (p > 0.99) return; // Save CPU when fully invisible
      
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        
        const currentX = pt.targetX + (pt.startX - pt.targetX) * p;
        const currentY = pt.targetY + (pt.startY - pt.targetY) * p;
        
        ctx.fillStyle = pt.color;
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
        if (img.complete) {
          initParticles();
        }
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    w = canvas.width = canvas.parentElement.clientWidth;
    h = canvas.height = canvas.parentElement.clientHeight;

    img.src = "/aaryandev-transparent.png"; 
    img.onload = () => {
      initParticles();
      rafId = requestAnimationFrame(renderLoop);
      
      // The preloader takes ~3.5 seconds total.
      // Wait for it to finish before bringing the particles together.
      gsap.to(anim, {
        entrance: 0,
        duration: 3.5,
        ease: "power3.inOut",
        delay: 3.5 
      });
      
      gsap.to(anim, {
        scroll: 1,
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: window.innerHeight,
          scrub: true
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
