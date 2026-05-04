import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface AnimatedGridProps {
  className?: string;
}

const AnimatedGrid: React.FC<AnimatedGridProps> = ({ className }) => {
  const columns = 10;
  const rows = 6;
  const totalCells = columns * rows;

  const cells = useMemo(() => Array.from({ length: totalCells }), [totalCells]);

  return (
    <div 
      className={`absolute inset-0 grid overflow-hidden pointer-events-none ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        backgroundColor: '#2D4B37', // Forest Green base
      }}
    >
      {cells.map((_, i) => {
        // Create a random offset for the yellow tint so it's not binary
        const hasYellow = Math.random() > 0.5;
        const colorSequence = hasYellow 
          ? ['#2D4B37', '#768e54', '#f1eb60', '#768e54', '#2D4B37'] // Transition through mid-green to yellow
          : ['#2D4B37', '#3d5e4a', '#2D4B37', '#1e3325', '#2D4B37']; // Subtle pulses within green shades

        return (
          <motion.div
            key={i}
            className="w-full h-full border-[0.5px] border-white/5"
            animate={{
              backgroundColor: colorSequence,
            }}
            transition={{
              duration: Math.random() * 8 + 4, // Longer, smoother transitions
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 10,
            }}
          />
        );
      })}
    </div>
  );
};

export default AnimatedGrid;
