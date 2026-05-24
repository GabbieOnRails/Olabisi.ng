import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import NewsletterForm from '@/components/NewsletterForm';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll('.news-item');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      items,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      style={{ backgroundColor: '#E8DDD0', padding: '100px 0' }}
    >
      <div className="mx-auto text-center" style={{ maxWidth: 600, padding: '0 24px' }}>
        <div className="news-item">
          <SectionLabel text="STAY CLOSE" />
        </div>
        <h2
          className="news-item font-display"
          style={{
            fontSize: 'clamp(28px, 3.5vw, 38px)',
            color: '#3D2B1F',
            lineHeight: 1.15,
            marginBottom: 16,
          }}
        >
          Letters in Your Inbox
        </h2>
        <p
          className="news-item font-body"
          style={{
            fontSize: 18,
            color: 'rgba(92,74,58,0.8)',
            lineHeight: 1.65,
            marginBottom: 40,
          }}
        >
          New essays arrive quietly — no noise, no urgency, just words that meet
          you where you are. Join the community of readers who receive every
          letter first.
        </p>
        <div className="news-item flex justify-center">
          <NewsletterForm />
        </div>
        <p
          className="news-item font-sans mt-4"
          style={{ fontSize: 11, color: 'rgba(139,115,85,0.5)' }}
        >
          No spam. No sharing. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
