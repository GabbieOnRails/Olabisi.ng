import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ArticleCard from '@/components/ArticleCard';
import SectionLabel from '@/components/SectionLabel';
import { useBlog } from '@/contexts/BlogContext';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedWriting() {
  const { posts } = useBlog();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const header = section.querySelector('.featured-header');
    const large = section.querySelector('.featured-large');
    const smalls = section.querySelectorAll('.featured-small');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      header,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
      .fromTo(
        large,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(
        smalls,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 },
        '-=0.6'
      );

    return () => { tl.kill(); };
  }, [posts]);

  // Retrieve published essays
  const publishedPosts = posts.filter(p => p.published);

  if (publishedPosts.length === 0) {
    return null; // Don't crash if posts load asynchronously
  }

  const featured = publishedPosts[0];
  const small1 = publishedPosts[1] || publishedPosts[0];
  const small2 = publishedPosts[2] || publishedPosts[0];

  return (
    <section
      ref={sectionRef}
      className="bg-cream"
      style={{ padding: '120px 0' }}
    >
      <div className="content-max">
        <div className="featured-header">
          <SectionLabel text="FEATURED WRITING" />
          <h2
            className="font-display text-center"
            style={{
              fontSize: 'clamp(30px, 4vw, 42px)',
              color: '#3D2B1F',
              lineHeight: 1.15,
              marginBottom: 64,
            }}
          >
            Words That Find You
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-10">
          <div className="featured-large">
            <ArticleCard post={featured} variant="large" />
          </div>
          <div className="flex flex-col gap-8">
            <div className="featured-small">
              <ArticleCard post={small1} variant="medium" />
            </div>
            <div className="featured-small">
              <ArticleCard post={small2} variant="medium" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
