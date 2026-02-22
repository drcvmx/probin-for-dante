import { useState, useEffect, useCallback } from "react";

interface UseMobileCarouselOptions {
  totalItems: number;
  intervalMs?: number;
  isMobile: boolean;
}

export const useMobileCarousel = ({
  totalItems,
  intervalMs = 3000,
  isMobile,
}: UseMobileCarouselOptions) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalItems);
  }, [totalItems]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
  }, [totalItems]);

  const goTo = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (!isMobile) return;

    const interval = setInterval(next, intervalMs);
    return () => clearInterval(interval);
  }, [isMobile, intervalMs, next]);

  return {
    activeIndex,
    next,
    prev,
    goTo,
  };
};

export default useMobileCarousel;
