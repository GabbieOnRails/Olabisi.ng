import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ArticleCard from '@/components/ArticleCard';
import SectionLabel from '@/components/SectionLabel';
import { useBlog } from '@/contexts/BlogContext';

gsap.registerPlugin(ScrollTrigger);

export default function Blog() {
  const { posts, categories, trackPageView } = useBlog();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder] = useState<'newest' | 'oldest'>('newest');

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView('/writing');
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (header) {
      gsap.fromTo(
        header.querySelectorAll('.blog-header-item'),
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );
    }
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (grid) {
      gsap.fromTo(
        grid.querySelectorAll('.blog-card'),
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, [activeCategory, searchQuery, sortOrder, posts]);

  const publishedPosts = posts.filter(p => p.published);

  const searchPostsLocal = (query: string) => {
    const lower = query.toLowerCase();
    return publishedPosts.filter(
      p =>
        p.title.toLowerCase().includes(lower) ||
        p.excerpt.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower)
    );
  };

  const getPostsByCategoryLocal = (category: string) => {
    if (category === 'All') return publishedPosts;
    return publishedPosts.filter(p => p.category.toLowerCase() === category.toLowerCase());
  };

  let filtered = searchQuery
    ? searchPostsLocal(searchQuery)
    : getPostsByCategoryLocal(activeCategory);

  if (sortOrder === 'oldest') {
    filtered = [...filtered].reverse();
  }

  return (
    <main className="min-h-screen bg-cream">
      {/* Header */}
      <div
        ref={headerRef}
        style={{ backgroundColor: '#F5EDE0', padding: '140px 0 60px' }}
      >
        <div className="content-max text-center">
          <div className="blog-header-item">
            <SectionLabel text="THE ARCHIVE" />
          </div>
          <h1
            className="blog-header-item font-display"
            style={{
              fontSize: 'clamp(34px, 4vw, 48px)',
              color: '#3D2B1F',
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            All the Letters
          </h1>
          <p
            className="blog-header-item font-body mx-auto"
            style={{
              fontSize: 18,
              color: 'rgba(92,74,58,0.75)',
              lineHeight: 1.6,
              maxWidth: 560,
            }}
          >
            Every essay, from the earliest to the most recent. Browse by
            category, or simply scroll and let something find you.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div
        className="sticky z-10 bg-cream"
        style={{ top: 70, borderBottom: '1px solid rgba(139,115,85,0.15)' }}
      >
        <div className="content-max py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setSearchQuery('');
                  }}
                  className="font-sans transition-all duration-250"
                  style={{
                    fontSize: 12,
                    padding: '6px 16px',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor:
                      activeCategory === cat ? '#3D2B1F' : 'transparent',
                    backgroundColor:
                      activeCategory === cat ? '#3D2B1F' : 'transparent',
                    color: activeCategory === cat ? '#FBF7F0' : '#5C4A3A',
                    cursor: 'pointer',
                    letterSpacing: '0.05em',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                color="rgba(139,115,85,0.4)"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setActiveCategory('All');
                }}
                placeholder="Search essays..."
                className="font-sans w-full sm:w-[220px] transition-all duration-300 focus:outline-none"
                style={{
                  height: 36,
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(139,115,85,0.25)',
                  borderRadius: 2,
                  padding: '0 12px 0 36px',
                  fontSize: 13,
                  color: '#5C4A3A',
                }}
                onFocus={e => {
                  e.target.style.borderColor = '#C9A96E';
                  e.target.style.boxShadow =
                    '0 0 0 3px rgba(201,169,110,0.12)';
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'rgba(139,115,85,0.25)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Article grid */}
      <div style={{ padding: '60px 0' }}>
        <div className="content-max">
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map(post => (
              <div key={post.id} className="blog-card">
                <ArticleCard post={post} variant="compact" />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p
                className="font-body"
                style={{ fontSize: 18, color: 'rgba(92,74,58,0.6)' }}
              >
                No essays found matching your search.
              </p>
            </div>
          )}

          {/* Pagination info */}
          {filtered.length > 0 && (
            <p
              className="font-sans text-center mt-10"
              style={{ fontSize: 12, color: '#8B7355' }}
            >
              Showing {filtered.length} of {filtered.length} essays
            </p>
          )}

          {/* Archival note */}
          <div
            className="text-center mt-16 pt-8"
            style={{ borderTop: '1px solid rgba(139,115,85,0.1)' }}
          >
            <p
              className="font-body italic"
              style={{ fontSize: 14, color: 'rgba(139,115,85,0.5)', lineHeight: 1.7 }}
            >
              The archive began in 2024.
            </p>
            <p
              className="font-body italic mt-1"
              style={{ fontSize: 14, color: 'rgba(139,115,85,0.4)', lineHeight: 1.7 }}
            >
              Earlier writings remain on Substack.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
