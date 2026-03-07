import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  /** Minimum display time in ms (default: 1200) */
  minDuration?: number;
  /** Translated tagline shown below the logo */
  tagline?: string;
}

export default function LoadingScreen({ minDuration = 1200, tagline }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!containerRef.current || !barRef.current || !logoRef.current) return;

    const tl = gsap.timeline();

    // Animate logo in
    tl.fromTo(
      logoRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
    );

    // Animate tagline
    if (textRef.current) {
      tl.fromTo(
        textRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.out' },
        '-=0.2',
      );
    }

    // Progress bar fill
    tl.fromTo(
      barRef.current,
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: minDuration / 1000, ease: 'power1.inOut' },
      0.3,
    );

    // Fade out the entire screen
    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in',
        onComplete: () => setVisible(false),
      },
      `>0.1`,
    );

    return () => { tl.kill(); };
  }, [minDuration]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-deep"
      aria-hidden="true"
    >
      {/* Logo */}
      <img
        ref={logoRef}
        src="/logo-light.svg"
        alt="Swadeshi Hotels"
        width="200"
        height="50"
        className="h-12 w-auto object-contain opacity-0"
      />

      {/* Tagline */}
      {tagline && (
        <p
          ref={textRef}
          className="mt-4 text-xs tracking-[0.35em] uppercase text-brand-white/40 opacity-0 font-light"
        >
          {tagline}
        </p>
      )}

      {/* Progress bar */}
      <div className="absolute bottom-0 inset-x-0 h-0.5 bg-brand-white/10">
        <div
          ref={barRef}
          className="h-full bg-brand-accent origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
