import { useEffect } from "react";

/** Progressive enhancement: the page works before JS, and motion never blocks content. */
export function usePortfolioMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>(
      "main section:not(#home) .section-title, main section:not(#home) .section-subtitle, main .card-glow, main .reveal-item"
    ));
    let observer: IntersectionObserver | undefined;

    if (!reduced.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("has-revealed");
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
      revealTargets.forEach((el) => {
        el.classList.add("will-reveal");
        observer?.observe(el);
      });
    }

    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      root.style.setProperty("--scroll-progress", String(progress));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let hovered: HTMLElement | null = null;
    const onPointerMove = (event: PointerEvent) => {
      if (reduced.matches || !finePointer.matches || event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest<HTMLElement>(".card-glow, .portrait-frame, .magnetic-action");
      if (hovered && hovered !== card) hovered.classList.remove("pointer-active");
      hovered = card;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      card.style.setProperty("--pointer-x", `${x}px`);
      card.style.setProperty("--pointer-y", `${y}px`);
      card.style.setProperty("--tilt-x", `${(0.5 - y / rect.height) * 5}deg`);
      card.style.setProperty("--tilt-y", `${(x / rect.width - 0.5) * 5}deg`);
      card.classList.add("pointer-active");
    };
    const resetPointer = () => {
      hovered?.classList.remove("pointer-active");
      hovered = null;
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", resetPointer);

    return () => {
      observer?.disconnect();
      revealTargets.forEach((el) => el.classList.remove("will-reveal", "has-revealed"));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", resetPointer);
      resetPointer();
      if (frame) cancelAnimationFrame(frame);
      root.style.removeProperty("--scroll-progress");
    };
  }, []);
}
