"use client";

/**
 * AnimateBox.dev — Text Reveal 03 (React)
 * https://animatebox.dev
 *
 * Scroll-scrubbed character fade-in-up. Client component — mount on headlines.
 * © AnimateBox.dev — free / licensed use per product terms.
 */

import { useEffect, useMemo, useRef } from "react";
import { createTextReveal03 } from "./text-reveal-03.js";
import "./TextReveal03.css";

function resolveCopy(text, children) {
  if (typeof text === "string") return text;
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children
      .map((child) =>
        typeof child === "string" || typeof child === "number" ? String(child) : ""
      )
      .join("")
      .replace(/\s+/g, " ")
      .trim();
  }
  return "";
}

/**
 * @param {{
 *   children?: import("react").ReactNode,
 *   text?: string,
 *   duration?: number,
 *   stagger?: number,
 *   delay?: number,
 *   ease?: string,
 *   y?: number,
 *   fromOpacity?: number,
 *   blur?: number,
 *   start?: string,
 *   end?: string,
 *   scrub?: boolean | number,
 *   once?: boolean,
 *   color?: string,
 *   mutedColor?: string,
 *   background?: string,
 *   className?: string,
 *   as?: keyof HTMLElementTagNameMap,
 * }} props
 */
export function TextReveal03({
  children,
  text,
  duration = 0.7,
  stagger = 0.02,
  delay = 0,
  ease = "power3.out",
  y = 40,
  fromOpacity = 0,
  blur = 0,
  start = "top 82%",
  end = "top 40%",
  scrub = true,
  once = true,
  color,
  mutedColor,
  background,
  className = "",
  as: Tag = "h1",
}) {
  const rootRef = useRef(null);
  const copy = useMemo(() => resolveCopy(text, children), [text, children]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !copy) return undefined;

    const instance = createTextReveal03(root, {
      text: copy,
      duration,
      stagger,
      delay,
      ease,
      y,
      fromOpacity,
      blur,
      start,
      end,
      scrub,
      once,
      color,
      mutedColor,
      background,
    });

    return () => instance.destroy();
  }, [
    copy,
    duration,
    stagger,
    delay,
    ease,
    y,
    fromOpacity,
    blur,
    start,
    end,
    scrub,
    once,
    color,
    mutedColor,
    background,
  ]);

  return (
    <Tag
      ref={rootRef}
      className={`ab-text-reveal-03 ${className}`.trim()}
      data-animatebox="text-reveal-03"
      data-ab-brand="AnimateBox.dev"
    >
      {copy}
    </Tag>
  );
}

export default TextReveal03;
