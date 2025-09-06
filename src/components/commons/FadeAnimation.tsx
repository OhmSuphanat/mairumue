"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";

interface props {
  children: React.ReactNode;
  className?: string;
}

export default function FadeAnimation({ children, className }: props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <div
      ref={ref}
      className={`${className}`}
      style={{
        transform: isInView ? "none" : "translateY(20px) scale(0.95)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.6s ease-out 0.5s",
      }}
    >
      {children}
    </div>
  );
}
