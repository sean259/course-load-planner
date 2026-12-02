"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: number;
  delay?: number; // milliseconds to wait before counting
}

// Shows a number that smoothly counts from its old value to its new value
export default function CountUp({ value, delay = 0 }: CountUpProps) {
  const [display, setDisplay] = useState(0);
  const currentRef = useRef(0);

  useEffect(() => {
    const from = currentRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduceMotion ? 0 : 700;
    let frame = 0;
    let startTime = 0;

    function tick(now: number) {
      if (startTime === 0) startTime = now;
      const progress = duration === 0 ? 1 : Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // fast at first, slow at the end
      const next = Math.round(from + (value - from) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    const timer = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [value, delay]);

  return <>{display}</>;
}
