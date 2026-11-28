"use client";

import { MotionConfig } from "framer-motion";

/** Respektuje ustawienie systemowe "ogranicz ruch". */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
