"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  animation?: "fade" | "slide-up" | "scale";
  delay?: number;
  className?: string;
}

export default function AnimateOnScroll({
  children,
  animation = "slide-up",
  delay = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            timer = setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [delay]);

  const animationClass = {
    fade: "animate-fade-in",
    "slide-up": "animate-fade-up",
    scale: "animate-scale-in",
  }[animation];

  return (
    <div
      ref={ref}
      className={`${isVisible ? animationClass : "scroll-reveal-hidden"} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
