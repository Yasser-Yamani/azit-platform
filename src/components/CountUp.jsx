"use client";

import { useEffect, useRef, useState } from "react";

export default function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1600,
}) {
  const elementRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(value);

  const formatter = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  });

  const fullText = `${prefix}${formatter.format(value)}${suffix}`;
  const animatedText = `${prefix}${formatter.format(displayValue)}${suffix}`;

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    // The full value remains visible without animation support.
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      return;
    }

    let frameId = null;
    let observer = null;
    let cancelled = false;
    let started = false;

    function showFinalValue() {
      cancelled = true;

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      observer?.disconnect();
      setDisplayValue(value);
    }

    function handleMotionChange(event) {
      if (event.matches) {
        showFinalValue();
      }
    }

    function startAnimation() {
      if (started || cancelled) return;

      started = true;
      observer?.disconnect();

      const startTime = performance.now();
      const animationDuration = Math.max(1, duration);

      function tick(now) {
        if (cancelled) return;

        const progress = Math.min((now - startTime) / animationDuration, 1);

        // Fast start, then a gradual settle at the final value.
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setDisplayValue(Math.round(value * easedProgress));

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          frameId = null;
        }
      }

      frameId = requestAnimationFrame(tick);
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
        }
      },
      {
        threshold: 0.6,
      },
    );

    observer.observe(element);
    motionPreference.addEventListener("change", handleMotionChange);

    return () => {
      cancelled = true;
      observer.disconnect();

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, [value, duration]);

  return (
    <span
      ref={elementRef}
      style={{
        display: "inline-grid",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {/* Reserve the final width to prevent layout movement. */}
      <span
        aria-hidden="true"
        style={{
          gridArea: "1 / 1",
          visibility: "hidden",
        }}
      >
        {fullText}
      </span>

      <span aria-hidden="true" style={{ gridArea: "1 / 1" }}>
        {animatedText}
      </span>

      {/* Screen readers receive the final figure only. */}
      <span className="visually-hidden">{fullText}</span>
    </span>
  );
}
