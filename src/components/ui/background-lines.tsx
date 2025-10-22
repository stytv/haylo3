import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundLines = ({
  children,
  className,
  svgOptions,
}: {
  children: React.ReactNode;
  className?: string;
  svgOptions?: {
    duration?: number;
  };
}) => {
  return (
    <div className={cn("relative w-full h-screen overflow-hidden bg-white dark:bg-black", className)}>
      <SVGComponent svgOptions={svgOptions} />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

const SVGComponent = ({
  svgOptions,
}: {
  svgOptions?: {
    duration?: number;
  };
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 900"
      className="absolute inset-0 w-full h-full"
    >
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(100, 181, 246, 0.3)" />
          <stop offset="100%" stopColor="rgba(224, 247, 250, 0.3)" />
        </linearGradient>
      </defs>
      {[...Array(20)].map((_, i) => {
        const yStart = (i / 20) * 100;
        return (
          <motion.line
            key={i}
            x1="0"
            y1={`${yStart}%`}
            x2="100%"
            y2={`${yStart}%`}
            stroke="url(#gradient1)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: svgOptions?.duration || 2,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        );
      })}
      {[...Array(20)].map((_, i) => {
        const xStart = (i / 20) * 100;
        return (
          <motion.line
            key={`v-${i}`}
            x1={`${xStart}%`}
            y1="0"
            x2={`${xStart}%`}
            y2="100%"
            stroke="url(#gradient1)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: svgOptions?.duration || 2,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        );
      })}
    </svg>
  );
};
