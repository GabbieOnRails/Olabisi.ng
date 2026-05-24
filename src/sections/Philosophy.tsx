import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const image = section.querySelector('.phil-image');
    const texts = section.querySelectorAll('.phil-text');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      image,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
    ).fromTo(
      texts,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
      '-=0.6'
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: '#F5EDE0', padding: '140px 0' }}
    >
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image — full composition preserved with object-contain */}
          <div className="phil-image relative overflow-hidden rounded-sm flex items-center justify-center" style={{ backgroundColor: '#E8DDD0' }}>
            <img
              src="/images/philosophy-portrait.jpg"
              alt="Olabisi writing at her desk"
              className="w-full"
              style={{
                objectFit: 'contain',
                objectPosition: 'center',
              }}
            />
          </div>

          {/* Text */}
          <div className="flex flex-col">
            <div className="phil-text">
              <SectionLabel text="THE EDITORIAL PHILOSOPHY" centered={false} />
            </div>
            <h2
              className="phil-text font-display"
              style={{
                fontSize: 'clamp(32px, 4vw, 44px)',
                color: '#3D2B1F',
                lineHeight: 1.1,
                marginBottom: 24,
              }}
            >
              On Being Found
            </h2>
            <div
              className="font-body space-y-6"
              style={{ fontSize: 19, color: '#5C4A3A', lineHeight: 1.75 }}
            >
              <p className="phil-text">
                This space is built on a single conviction: that the most
                important things in life are not achieved. They are received.
                Not manufactured, but discovered. Not forced, but surrendered to.
              </p>
              <p className="phil-text">
                <em>On Being Found</em> is an ongoing series of letters — to you,
                to me, to anyone who has ever felt lost in their own life. We
                write about the slow, unglamorous work of becoming. The detours
                that turn out to be destinations. The silence that teaches more
                than noise ever could.
              </p>
              <p className="phil-text">
                Here, we do not chase productivity. We cultivate presence. We do
                not glorify hustle. We honour the pause. And we believe that the
                life you are being prepared for is always better than the one you
                are mourning.
              </p>
            </div>
            <div className="phil-text mt-8">
              <div
                className="mb-3"
                style={{
                  width: 40,
                  height: 1,
                  backgroundColor: '#C9A96E',
                }}
              />
              <p
                className="font-display italic"
                style={{ fontSize: 18, color: '#3D2B1F' }}
              >
                — Olabisi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
