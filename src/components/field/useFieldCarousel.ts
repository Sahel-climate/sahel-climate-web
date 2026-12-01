import { useCallback, useEffect, useRef, useState } from "react";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return reduced;
}

export function useFieldCarousel(total: number, isRTL: boolean) {
  const reduced = usePrefersReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Initialise visibility without calling setState in an effect.
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );

  const hold = hovered || focused;

  // Navigate to a selected card.
  const go = useCallback(
    (index: number) => {
      const track = trackRef.current;

      if (!track || total === 0) return;

      const target = Math.max(0, Math.min(total - 1, index));

      const slide = track.children[target];

      if (!slide) return;

      const trackRect = track.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();

      const distance = isRTL
        ? slideRect.right - trackRect.right
        : slideRect.left - trackRect.left;

      track.scrollBy({
        left: distance,
        behavior: reduced ? "auto" : "smooth",
      });
    },
    [total, reduced, isRTL],
  );

  // Detect the active card.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();

        let best = 0;
        let distance = Infinity;

        Array.from(track.children)
          .slice(0, total)
          .forEach((child, index) => {
            const rect = child.getBoundingClientRect();

            const currentDistance = Math.abs(
              isRTL ? rect.right - trackRect.right : rect.left - trackRect.left,
            );

            if (currentDistance < distance) {
              distance = currentDistance;
              best = index;
            }
          });

        setActive(best);
      });
    };

    track.addEventListener("scroll", onScroll, {
      passive: true,
    });

    onScroll();

    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isRTL, total]);

  // Observe carousel visibility.
  useEffect(() => {
    const root = rootRef.current;

    if (!root || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, [total]);

  // Autoplay every 6.5 seconds.
  useEffect(() => {
    if (!playing || hold || !visible || reduced || total < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden) return;

      go(active + 1 >= total ? 0 : active + 1);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [playing, hold, visible, reduced, active, total, go]);

  // Manual navigation stops autoplay.
  const manual = (index: number) => {
    setPlaying(false);
    go(index);
  };

  const togglePlay = () => {
    setPlaying((value) => !value);
  };

  return {
    rootRef,
    trackRef,
    active,
    playing,
    reduced,
    hold,
    manual,
    togglePlay,
    setPlaying,
    setHovered,
    setFocused,
  };
}
