import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useStaggerReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", { opacity: 0, y: 14, duration: 0.5, stagger: 0.07, ease: "power3.out", clearProps: "opacity,transform" });
    }, root);
    return () => ctx.revert();
  }, []);
  return ref;
}

export function CountUp({ value, delay = 0 }: { value: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const counter = { n: 0 };
    el.textContent = "0";
    const tween = gsap.to(counter, {
      n: value,
      duration: 1.2,
      delay,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = Math.round(counter.n).toLocaleString("en-US");
      },
    });
    return () => {
      tween.kill();
      el.textContent = value.toLocaleString("en-US");
    };
  }, [value, delay]);
  return <span ref={ref}>{value.toLocaleString("en-US")}</span>;
}

export function useGrowBars<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".bar", { scaleY: 0, duration: 0.7, stagger: 0.06, delay: 0.35, ease: "power3.out", clearProps: "transform" });
    }, root);
    return () => ctx.revert();
  }, []);
  return ref;
}
