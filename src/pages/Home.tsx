import { useEffect } from 'react';
import { useLocation } from 'react-router';
import Hero from '@/sections/Hero';
import FeaturedWriting from '@/sections/FeaturedWriting';
import Philosophy from '@/sections/Philosophy';
import Newsletter from '@/sections/Newsletter';
import { useBlog } from '@/contexts/BlogContext';

export default function Home() {
  const location = useLocation();
  const { trackPageView } = useBlog();

  useEffect(() => {
    trackPageView('/');
    // Scroll to newsletter if ?newsletter=true
    const params = new URLSearchParams(location.search);
    if (params.get('newsletter') === 'true') {
      setTimeout(() => {
        const el = document.getElementById('newsletter');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }, [location]);

  return (
    <main>
      <Hero />
      <FeaturedWriting />
      <Philosophy />
      <Newsletter />
    </main>
  );
}
