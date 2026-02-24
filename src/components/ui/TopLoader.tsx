"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useGlobalLoading } from "@/store/loadingStore";

/**
 * Thin indeterminate top bar shown while global loading is true.
 * Uses subtle width animation loops while loading is active.
 */
export default function TopLoader() {
  const isLoading = useGlobalLoading((s) => s.isLoading);
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);
  const rafRef = useRef<number | null>(null);

  // Animate width while loading (indeterminate)
  useEffect(() => {
    if (!isLoading) {
      // finish animation quickly then hide
      setWidth(100);
      const t = setTimeout(() => {
        setVisible(false);
        setWidth(0);
      }, 250);
      return () => clearTimeout(t);
    }

    setVisible(true);

    const tick = () => {
      setWidth((w) => {
        // accelerate then slow
        const delta = w < 60 ? 3 : w < 85 ? 1.5 : 0.4;
        const next = Math.min(98, w + delta);
        return next;
      });
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [isLoading]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "2px",
        width: "100%",
        zIndex: 9999,
        background: "transparent",
      }}
      aria-hidden="true"
    >
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background:
            "linear-gradient(90deg, rgba(16,185,129,1) 0%, rgba(5,150,105,1) 100%)",
          transition: "width 120ms linear",
          boxShadow: "0 0 6px rgba(16,185,129,0.6)",
        }}
      />
    </div>
  );
}
