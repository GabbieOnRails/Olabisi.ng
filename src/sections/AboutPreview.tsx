import { useRef, useEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const texts = section.querySelectorAll('.about-text');
    const image = section.querySelector('.about-image');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      texts,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }
    ).fromTo(
      image,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
      '-=0.5'
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-cream"
      style={{ padding: '120px 0' }}
    >
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-20 items-center">
          {/* Text */}
          <div className="flex flex-col order-2 lg:order-1">
            <div className="about-text">
              <SectionLabel text="ABOUT THE WRITER" centered={false} />
            </div>
            <h2
              className="about-text font-display"
              style={{
                fontSize: 'clamp(36px, 4vw, 48px)',
                color: '#3D2B1F',
                lineHeight: 1.1,
                marginBottom: 8,
              }}
            >
              Olabisi
            </h2>
            <p
              className="about-text font-body italic"
              style={{
                fontSize: 20,
                color: '#5C4A3A',
                marginBottom: 28,
              }}
            >
              Writer of quiet truths
            </p>
            <div
              className="font-body"
              style={{ fontSize: 18, color: '#5C4A3A', lineHeight: 1.75 }}
            >
              <p className="about-text" style={{ marginBottom: 20 }}>
                I write about the quiet things we carry.
              </p>
              <p className="about-text" style={{ marginBottom: 20 }}>
                Faith and uncertainty. Becoming and unbecoming. The tension between ambition and surrender. The ache of wanting more from life while still learning to be present in the one you already have.
              </p>
              <p className="about-text" style={{ marginBottom: 20 }}>
                I write about what it means to be an African woman navigating spirituality, purpose, womanhood, healing, identity, and the quiet pressure of trying to become everything at once.
              </p>
              <p className="about-text" style={{ marginBottom: 20 }}>
                By day, my life is filled with structure, responsibility, conversations, deadlines, people, movement. But in the moments I can steal back for myself, I return here — to this desk, to these thoughts, to the words I cannot ignore.
              </p>
              <p className="about-text" style={{ marginBottom: 12 }}>
                This space is my offering.
              </p>
              <p className="about-text" style={{ marginBottom: 20 }}>
                Not because I have all the answers, but because I believe honest words can make people feel less alone. Sometimes writing is clarity. Sometimes it is survival. Sometimes it is simply proof that we were here, feeling deeply, trying sincerely, becoming slowly.
              </p>
              <p className="about-text">
                If something here resonates with you, I hope you stay awhile.
              </p>
            </div>
            <Link
              to="/about"
              className="about-text inline-block font-sans uppercase hover-underline mt-7"
              style={{
                fontSize: 12,
                letterSpacing: '0.1em',
                color: '#C9A96E',
              }}
            >
              READ MORE OF MY STORY &rarr;
            </Link>
          </div>

          {/* Image */}
          <div className="about-image order-1 lg:order-2">
            <img
              src="/images/olabisi-portrait-closeup.jpg"
              alt="Olabisi"
              className="w-full object-cover rounded-sm about-preview-image"
              style={{
                aspectRatio: '3/4',
                boxShadow: '0 20px 60px rgba(61,43,31,0.12)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
