"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type CursorState = "default" | "hover-link" | "hover-cta" | "hover-work";

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const raf  = useRef<number>(0);

  useEffect(() => {
    if (prefersReduced) return;

    function onMove(e: MouseEvent) {
      pos.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement;
      const isWork = !!target.closest("[data-cursor='work']");
      const isCta  = !!target.closest("[data-cursor='cta']");
      const isLink = !!target.closest("a,button,[role='button']");

      setState(isWork ? "hover-work" : isCta ? "hover-cta" : isLink ? "hover-link" : "default");
    }

    function animate() {
      // Dot: instant
      if (dotRef.current) {
        dotRef.current.style.left = `${pos.current.x}px`;
        dotRef.current.style.top  = `${pos.current.y}px`;
      }
      // Ring: lerp
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`;
        ringRef.current.style.top  = `${ring.current.y}px`;
      }
      raf.current = requestAnimationFrame(animate);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    raf.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className={`cursor-ring ${state === "default" ? "" : state}`} />
    </>
  );
}
