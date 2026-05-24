import { useRef, useEffect, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollEntranceProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  stagger?: number;
  className?: string;
  duration?: number;
  y?: number;
  x?: number;
}

export default function ScrollEntrance({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  duration = 0.8,
  y = 40,
  x = 40,
}: ScrollEntranceProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (direction === 'up') fromVars.y = y;
    else if (direction === 'left') fromVars.x = -x;
    else if (direction === 'right') fromVars.x = x;

    const children = el.children.length > 1 ? el.children : [el];
    const hasMultiple = el.children.length > 1;

    gsap.set(hasMultiple ? children : el, fromVars);

    const tween = gsap.to(hasMultiple ? children : el, {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      delay,
      stagger: hasMultiple ? 0.12 : 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.kill();
    };
  }, [direction, delay, duration, y, x]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
