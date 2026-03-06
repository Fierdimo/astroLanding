import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Slide {
  src: string;
  alt: string;
}

interface HeroSliderIslandProps {
  slides: Slide[];
  /** Auto-advance interval in ms (default: 6000) */
  interval?: number;
}

export default function HeroSliderIsland({ slides, interval = 6000 }: HeroSliderIslandProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((i) => (i + 1) % slides.length);
  }, [slides.length]);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [next, interval, paused]);

  return (
    <div
      className="absolute inset-0 z-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="absolute inset-0"
        >
          <img
            src={slides[current]!.src}
            alt={slides[current]!.alt}
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dot navigation */}
      <div className="absolute bottom-6 right-6 z-30 flex gap-2" aria-label="Hero navigation">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current
                ? 'w-6 bg-brand-accent'
                : 'w-1.5 bg-brand-white/40 hover:bg-brand-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
