import { useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const chevron = chevronRef.current;
    if (!section || !image) return;

    const isMobile = window.innerWidth <= 768;
    const tweens: gsap.core.Tween[] = [];

    if (!isMobile) {
      // Parallax on image (desktop only)
      const parallax = gsap.to(image, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      tweens.push(parallax);
    }

    // Text fade out on scroll
    const textFade = gsap.to(text, {
      opacity: 0,
      y: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: '20% top',
        end: '60% top',
        scrub: true,
      },
    });
    tweens.push(textFade);

    // Chevron fade out
    const chevronFade = gsap.to(chevron, {
      opacity: 0,
      scrollTrigger: {
        trigger: section,
        start: '10% top',
        end: '20% top',
        scrub: true,
      },
    });
    tweens.push(chevronFade);

    return () => {
      tweens.forEach(t => t.kill());
    };
  }, []);

  useEffect(() => {
    // Entrance animation
    const tl = gsap.timeline({ delay: 0.5 });
    tl.fromTo(
      '.hero-chevron',
      { opacity: 0 },
      { opacity: 0.6, duration: 0.5 }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden hero-section"
      style={{ height: '100vh', minHeight: 500 }}
    >
      {/* Background image with parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0"
        style={{ willChange: 'transform' }}
      >
        {/* Original editorial image — desktop shows full, mobile crops with adjusted focus */}
        <img
          src="/images/hero-editorial.jpg"
          alt="Olabisi writing at her desk by a sunlit window"
          className="w-full h-full object-cover hero-image-original"
        />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(251,247,240,0.1) 0%, rgba(251,247,240,0) 30%, rgba(26,20,16,0.15) 70%, rgba(26,20,16,0.5) 100%)',
        }}
      />

      {/* Text content — mobile-only subtle brand title */}
      <div
        ref={textRef}
        className="absolute left-0 right-0 z-10 px-6"
        style={{ bottom: 80, textAlign: 'center' }}
      >
        {/* Mobile: subtle refined brand name */}
        <div className="md:hidden">
          <h1
            className="font-display"
            style={{
              fontSize: 28,
              letterSpacing: '0.04em',
              color: '#FBF7F0',
              textShadow: '0 2px 12px rgba(26,20,16,0.35)',
              lineHeight: 1.2,
            }}
          >
            Olabisi's Space
          </h1>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={chevronRef}
        className="hero-chevron absolute left-1/2 -translate-x-1/2 z-10 opacity-0"
        style={{ bottom: 32 }}
      >
        <ChevronDown
          size={20}
          color="#FBF7F0"
          className="animate-bounce-slow"
        />
        <style>{`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(8px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 2s ease-in-out infinite;
          }

          /* Hero: desktop positioning */
          .hero-image-original {
            object-position: center 20%;
          }
          /* Mobile: shift right to avoid cropping the text, keep portrait centered */
          @media (max-width: 768px) {
            .hero-image-original {
              object-position: 68% center;
            }
          }
          @media (max-width: 480px) {
            .hero-image-original {
              object-position: 72% center;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
