"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface Node3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  label?: string;
  accent: "blue" | "emerald" | "violet" | "muted";
  size: number;
}

const SKILL_LABELS = [
  "Python",
  "ARIMA",
  "React",
  "Airflow",
  "Figma",
  "SQL",
  "ETL",
  "Inventory",
  "Prophet",
  "TypeScript",
  "A/B Test",
  "Scrum",
];

function createSkillLattice(count: number): Node3D[] {
  const nodes: Node3D[] = [];
  const accents: Node3D["accent"][] = ["blue", "emerald", "violet", "muted", "muted"];

  // Structured 3D ribbon / neural skill lattice (no planets, no asteroids)
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 4;
    const radius = 210 + ((i * 37) % 150);
    const spreadY = ((i * 53) % 340) - 170;
    const x = Math.cos(t) * radius + (((i * 19) % 70) - 35);
    const y = spreadY + Math.sin(t * 0.7) * 55;
    const z = Math.sin(t) * radius + (((i * 29) % 90) - 45);

    const hasLabel = i % 6 === 0 && i / 6 < SKILL_LABELS.length;
    nodes.push({
      x,
      y,
      z,
      baseX: x,
      baseY: y,
      baseZ: z,
      label: hasLabel ? SKILL_LABELS[Math.floor(i / 6)] : undefined,
      accent: hasLabel ? accents[i % 3] : accents[i % accents.length],
      size: hasLabel ? 3.2 : 1.7,
    });
  }
  return nodes;
}

export function SkillConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();
  const isLanding = pathname === "/";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const nodes = createSkillLattice(66);
    let animId = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollProgress = 0;
    let angleY = 0;

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMouseMove(e: MouseEvent) {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.65;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    }

    function onScroll() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    }

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const colorMap: Record<Node3D["accent"], string> = {
      blue: "96, 165, 250",
      emerald: "52, 211, 153",
      violet: "167, 139, 250",
      muted: "161, 161, 170",
    };

    function render() {
      if (!ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Smoothly ease mouse parallax + continuous gentle rotation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      if (!prefersReducedMotion) {
        angleY += 0.0018;
      }

      const rotY = angleY + mouseX + scrollProgress * 1.1;
      const rotX = mouseY + scrollProgress * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Camera zooms smoothly deeper through the skill lattice as user scrolls
      const cameraZ = 560 - scrollProgress * 190;
      const focal = 520;

      const projected: {
        sx: number;
        sy: number;
        depth: number;
        alpha: number;
        node: Node3D;
      }[] = [];

      for (const n of nodes) {
        // Rotate Y then X
        const x1 = n.baseX * cosY - n.baseZ * sinY;
        const z1 = n.baseZ * cosY + n.baseX * sinY;
        const y2 = n.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.baseY * sinX;

        const dz = z2 + cameraZ;
        if (dz <= 40) continue;

        const scale = focal / dz;
        const sx = w * 0.5 + x1 * scale;
        const sy = h * 0.5 + y2 * scale;
        const alpha = Math.min(0.92, Math.max(0.08, 1 - dz / 920));

        projected.push({ sx, sy, depth: dz, alpha, node: n });
      }

      // Draw crisp skill-mesh connections between nearby 3D nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19000) {
            const distAlpha = (1 - distSq / 19000) * 0.24 * Math.min(a.alpha, b.alpha);
            const activeTint =
              scrollProgress > 0.25 && (a.node.accent !== "muted" || b.node.accent !== "muted")
                ? `rgba(96, 165, 250, ${distAlpha * 1.4})`
                : `rgba(161, 161, 170, ${distAlpha})`;
            ctx.strokeStyle = activeTint;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw nodes + floating monospace skill tags
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      for (const p of projected) {
        const rgb = colorMap[p.node.accent];
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.node.size * (520 / p.depth), 0, Math.PI * 2);
        ctx.fill();

        if (p.node.label && p.alpha > 0.35) {
          ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.85, p.alpha * 0.9)})`;
          ctx.fillText(p.node.label, p.sx + 7, p.sy + 3);
        }
      }

      animId = window.requestAnimationFrame(render);
    }

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${
        isLanding ? "opacity-85" : "opacity-35"
      }`}
    />
  );
}
