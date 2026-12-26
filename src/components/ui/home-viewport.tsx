"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export function HomeViewport({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const viewportRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const compositionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    const composition = compositionRef.current;
    if (!viewport || !content || !composition) return;

    const updateScale = () => {
      const { paddingTop, paddingBottom } = getComputedStyle(content);
      const availableHeight = viewport.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom);
      const naturalHeight = composition.offsetHeight;
      const scale = naturalHeight > 0 ? Math.min(1, Math.max(0, availableHeight / naturalHeight)) : 1;
      composition.style.setProperty("--home-scale", String(scale));
    };

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(viewport);
    resizeObserver.observe(composition);
    updateScale();
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <main className="home-page" ref={viewportRef}>
      <div className="radial-mesh" />
      <ThemeToggle />
      <div className="home-content" ref={contentRef}>
        <div className="home-composition" ref={compositionRef}>{children}</div>
        {footer}
      </div>
    </main>
  );
}
