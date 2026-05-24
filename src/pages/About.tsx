import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import NewsletterForm from '@/components/NewsletterForm';

gsap.registerPlugin(ScrollTrigger);

const topics = [
  {
    title: 'Faith',
    description:
      'Not the performative kind. The real kind. The kind that survives doubt, anger, silence, and the long nights when God feels far away.',
  },
  {
    title: 'Becoming',
    description:
      'The slow, unglamorous work of growing into yourself. The detours that become destinations. The person you are still learning to be.',
  },
  {
    title: 'Purpose',
    description:
      'What you are here to do, and the courage it takes to admit when the answer changes. The fear of starting over. The freedom of finally beginning.',
  },
  {
    title: 'Healing',
    description:
      'The kind that happens in small moments over many years. The grief you didn\'t know you were carrying. The relief of finally putting it down.',
  },
  {
    title: 'Womanhood',
    description:
      'Navigating ambition and tenderness. Strength and vulnerability. The expectations placed on us and the lives we choose anyway.',
  },
  {
    title: 'Identity',
    description:
      'Who we become when faith transforms us — but does not erase us. Learning that becoming whole is not the same thing as becoming less human.',
  },
];

export default function About() {
  const headerRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HTMLDivElement>(null);
  const topicsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];

    // Header entrance
    const header = headerRef.current;
    if (header) {
      tweens.push(gsap.fromTo(
        header.querySelector('.about-hero-img'),
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' }
      ));
      tweens.push(gsap.fromTo(
        header.querySelectorAll('.about-hero-text'),
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.4 }
      ));
    }

    // My Story entrance
    const story = storyRef.current;
    if (story) {
      tweens.push(gsap.fromTo(
        story.querySelectorAll('.story-text'),
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out',
          scrollTrigger: { trigger: story, start: 'top 80%', toggleActions: 'play none none none' },
        }
      ));
    }

    // About the Writer entrance
    const writer = writerRef.current;
    if (writer) {
      tweens.push(gsap.fromTo(
        writer.querySelectorAll('.writer-text'),
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out',
          scrollTrigger: { trigger: writer, start: 'top 80%', toggleActions: 'play none none none' },
        }
      ));
      tweens.push(gsap.fromTo(
        writer.querySelector('.writer-image'),
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: writer, start: 'top 80%', toggleActions: 'play none none none' },
        }
      ));
    }

    // Topics entrance
    const topicsEl = topicsRef.current;
    if (topicsEl) {
      tweens.push(gsap.fromTo(
        topicsEl.querySelectorAll('.topic-card'),
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: topicsEl, start: 'top 80%', toggleActions: 'play none none none' },
        }
      ));
    }

    // CTA entrance
    const cta = ctaRef.current;
    if (cta) {
      tweens.push(gsap.fromTo(
        cta.querySelectorAll('.cta-item'),
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out',
          scrollTrigger: { trigger: cta, start: 'top 85%', toggleActions: 'play none none none' },
        }
      ));
    }

    return () => {
      tweens.forEach(t => t.kill());
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <main className="min-h-screen bg-cream">
      {/* 1. Header — B&W editorial portrait */}
      <div ref={headerRef} className="relative w-full">
        <div className="relative w-full overflow-hidden about-header-hero">
          <img
            src="/images/portrait-bw.jpg"
            alt="Olabisi — editorial portrait"
            className="about-hero-img w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(26,20,16,0.05) 0%, rgba(26,20,16,0.25) 60%, rgba(26,20,16,0.55) 100%)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 z-10"
            style={{ padding: 'clamp(30px, 4vw, 50px)' }}
          >
            <p
              className="about-hero-text font-sans uppercase"
              style={{ fontSize: 11, letterSpacing: '0.2em', color: '#C9A96E', marginBottom: 12 }}
            >
              ABOUT
            </p>
            <h1
              className="about-hero-text font-display"
              style={{
                fontSize: 'clamp(38px, 5vw, 56px)',
                lineHeight: 1.1,
                color: '#FBF7F0',
                textShadow: '0 2px 20px rgba(26,20,16,0.35)',
              }}
            >
              Olabisi
            </h1>
            <p
              className="about-hero-text font-body italic mt-2"
              style={{ fontSize: 20, color: 'rgba(251,247,240,0.85)' }}
            >
              On Being Found
            </p>
          </div>
        </div>
      </div>

      {/* 2. Why I Write — origin story */}
      <section ref={storyRef} style={{ padding: 'clamp(80px, 10vw, 120px) 0' }}>
        <div className="content-max" style={{ maxWidth: 720 }}>
          <div className="story-text">
            <SectionLabel text="MY STORY" centered={false} />
          </div>
          <h2
            className="story-text font-display"
            style={{
              fontSize: 'clamp(28px, 3.5vw, 36px)',
              color: '#3D2B1F',
              lineHeight: 1.15,
              marginBottom: 40,
            }}
          >
            Why I Write
          </h2>
          <div
            className="font-body"
            style={{ fontSize: 18, color: '#5C4A3A', lineHeight: 1.75 }}
          >
            <p className="story-text" style={{ marginBottom: 24 }}>
              I grew up in a home where words were inheritance.<br />
              Not entertainment. Inheritance.<br />
              The way wisdom travelled from one generation to the next.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              I learned early that the right words could shift something inside a person.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              Could liberate.<br />
              Could heal.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              I became a lawyer because I believe in structure.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              In clarity.<br />
              In careful argument.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              But I became a writer because there are things logic alone cannot hold.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              The private doubts.<br />
              The quiet longings.<br />
              The questions we are afraid to ask out loud.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              Those are the territories I explore here.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              I write about faith as someone learning to trust the process of not knowing.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              I write about identity as a Nigerian woman navigating multiple worlds.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              I write about becoming because I am still becoming.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              Every essay is a letter.<br />
              Sometimes to you.<br />
              Sometimes to me.<br />
              Always honest.
            </p>
            <p className="story-text" style={{ marginBottom: 24 }}>
              I made a promise to myself:<br />
              I would never show up here just to fill space.
            </p>
            <p className="story-text">
              If I am writing, it is because I have something true to say.
            </p>
          </div>
          <div className="story-text mt-10">
            <div style={{ width: 50, height: 1, backgroundColor: '#C9A96E', marginBottom: 12 }} />
            <p className="font-display italic" style={{ fontSize: 18, color: '#3D2B1F' }}>
              — Olabisi
            </p>
          </div>
        </div>
      </section>

      {/* 3. About the Writer — portrait + reflective bio */}
      <section ref={writerRef} style={{ padding: 'clamp(80px, 10vw, 120px) 0', backgroundColor: '#F5EDE0' }}>
        <div className="content-max">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-20 items-start">
            {/* Text */}
            <div className="flex flex-col order-2 lg:order-1">
              <div className="writer-text">
                <SectionLabel text="ABOUT THE WRITER" centered={false} />
              </div>
              <h2
                className="writer-text font-display"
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
                className="writer-text font-body italic"
                style={{ fontSize: 20, color: '#5C4A3A', marginBottom: 32 }}
              >
                Writer of quiet truths
              </p>
              <div
                className="font-body"
                style={{ fontSize: 18, color: '#5C4A3A', lineHeight: 1.75 }}
              >
                <p className="writer-text" style={{ marginBottom: 20 }}>
                  I write about the quiet things we carry.
                </p>
                <p className="writer-text" style={{ marginBottom: 20 }}>
                  Faith and uncertainty. Becoming and unbecoming. The tension between ambition and surrender. The ache of wanting more from life while still learning to be present in the one you already have.
                </p>
                <p className="writer-text" style={{ marginBottom: 20 }}>
                  I write about what it means to be an African woman navigating spirituality, purpose, womanhood, healing, identity, and the quiet pressure of trying to become everything at once.
                </p>
                <p className="writer-text" style={{ marginBottom: 20 }}>
                  By day, my life is filled with structure, responsibility, conversations, deadlines, people, movement. But in the moments I can steal back for myself, I return here — to this desk, to these thoughts, to the words I cannot ignore.
                </p>
                <p className="writer-text" style={{ marginBottom: 12 }}>
                  This space is my offering.
                </p>
                <p className="writer-text" style={{ marginBottom: 20 }}>
                  Not because I have all the answers, but because I believe honest words can make people feel less alone. Sometimes writing is clarity. Sometimes it is survival. Sometimes it is simply proof that we were here, feeling deeply, trying sincerely, becoming slowly.
                </p>
                <p className="writer-text">
                  If something here resonates with you, I hope you stay awhile.
                </p>
              </div>
            </div>

            {/* Portrait */}
            <div className="writer-image order-1 lg:order-2">
              <img
                src="/images/olabisi-portrait-closeup.jpg"
                alt="Olabisi"
                className="w-full object-cover rounded-sm"
                style={{
                  aspectRatio: '3/4',
                  objectPosition: 'center 15%',
                  boxShadow: '0 20px 60px rgba(61,43,31,0.12)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. What I Write About */}
      <section ref={topicsRef} style={{ padding: '100px 0' }}>
        <div className="mx-auto" style={{ maxWidth: 1000, padding: '0 24px' }}>
          <div className="topic-card text-center">
            <SectionLabel text="WHAT YOU WILL FIND HERE" />
          </div>
          <h2
            className="topic-card font-display text-center"
            style={{
              fontSize: 'clamp(28px, 3.5vw, 36px)',
              color: '#3D2B1F',
              marginBottom: 56,
            }}
          >
            The Things I Stay Up Thinking About
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map(topic => (
              <div
                key={topic.title}
                className="topic-card bg-cream rounded-sm p-9"
                style={{
                  borderLeft: '3px solid #C9A96E',
                  boxShadow: '0 4px 20px rgba(61,43,31,0.05)',
                }}
              >
                <h3
                  className="font-display"
                  style={{ fontSize: 20, color: '#3D2B1F', marginBottom: 12 }}
                >
                  {topic.title}
                </h3>
                <p
                  className="font-body"
                  style={{
                    fontSize: 16,
                    color: 'rgba(92,74,58,0.8)',
                    lineHeight: 1.65,
                  }}
                >
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section ref={ctaRef} style={{ backgroundColor: '#F5EDE0', padding: '100px 0' }}>
        <div className="mx-auto text-center" style={{ maxWidth: 600, padding: '0 24px' }}>
          <div className="cta-item flex justify-center mb-8">
            <span style={{ fontSize: 20, color: '#C9A96E' }}>&#10022;</span>
          </div>
          <p
            className="cta-item font-display italic"
            style={{
              fontSize: 24,
              color: '#3D2B1F',
              lineHeight: 1.5,
              marginBottom: 32,
            }}
          >
            I write to liberate. Mine first, then yours. If something here
            resonates, I hope you will stay awhile.
          </p>
          <div
            className="cta-item mx-auto mb-8"
            style={{ width: 40, height: 1, backgroundColor: '#C9A96E' }}
          />
          <h3
            className="cta-item font-display"
            style={{ fontSize: 32, color: '#3D2B1F', marginBottom: 12 }}
          >
            Join the Space
          </h3>
          <p
            className="cta-item font-body"
            style={{
              fontSize: 17,
              color: 'rgba(92,74,58,0.75)',
              marginBottom: 32,
            }}
          >
            New essays arrive quietly — thoughtful letters on the things that
            matter most. No noise. Just words.
          </p>
          <div className="cta-item flex justify-center">
            <NewsletterForm compact />
          </div>
          <p
            className="cta-item font-sans mt-4"
            style={{ fontSize: 11, color: 'rgba(139,115,85,0.5)' }}
          >
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <style>{`
        .about-header-hero {
          height: clamp(380px, 55vh, 520px);
        }
        .about-header-hero img {
          object-position: center 15%;
        }
        @media (max-width: 768px) {
          .about-header-hero {
            height: clamp(320px, 45vh, 420px);
          }
          .about-header-hero img {
            object-position: center 10%;
            transform: scale(1.08);
            transform-origin: center 15%;
          }
        }
        @media (max-width: 480px) {
          .about-header-hero {
            height: 70vh;
            min-height: 380px;
            max-height: 500px;
          }
          .about-header-hero img {
            object-position: center top;
            transform: scale(1.15);
            transform-origin: 52% 8%;
          }
        }
      `}</style>
    </main>
  );
}
