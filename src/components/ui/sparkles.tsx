import React, { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const SparklesCore = (props: {
  id?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
  className?: string;
}) => {
  const {
    id,
    background = "transparent",
    minSize = 1,
    maxSize = 3,
    speed = 2,
    particleColor = "#FFF",
    particleDensity = 100,
    className,
  } = props;
  const idValue = useId();
  const generatedId = id || idValue;

  return (
    <div className={cn("relative w-full h-full", className)}>
      <svg className="absolute inset-0 h-full w-full" style={{ background }}>
        <defs>
          <radialGradient id={`gradient-${generatedId}`}>
            <stop offset="0%" stopColor={particleColor} stopOpacity="1" />
            <stop offset="100%" stopColor={particleColor} stopOpacity="0" />
          </radialGradient>
        </defs>
        {[...Array(particleDensity)].map((_, i) => {
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          const size = Math.random() * (maxSize - minSize) + minSize;
          const duration = Math.random() * speed + speed;

          return (
            <motion.circle
              key={i}
              cx={`${x}%`}
              cy={`${y}%`}
              r={size}
              fill={`url(#gradient-${generatedId})`}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.8, 1, 0.8],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay: Math.random() * speed,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </svg>
    </div>
  );
};
