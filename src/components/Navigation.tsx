/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Writing', path: '/writing' },
    { label: 'About', path: '/about' },
    { label: 'Newsletter', path: '/?newsletter=true' },
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          height: 70,
          backgroundColor: scrolled ? 'rgba(251,247,240,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="content-max h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start">
            <span
              className="font-display text-lg tracking-tight"
              style={{ color: scrolled || !isHome ? '#3D2B1F' : '#FBF7F0' }}
            >
              ON BEING FOUND
            </span>
            <span
              className="font-sans uppercase tracking-widest"
              style={{
                fontSize: 10,
                letterSpacing: '0.15em',
                color: scrolled || !isHome ? '#C9A96E' : '#C9A96E',
              }}
            >
              Letters on faith, identity, healing, and becoming.
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="font-sans uppercase hover-underline"
                style={{
                  fontSize: 12,
                  letterSpacing: '0.12em',
                  color: scrolled || !isHome ? '#5C4A3A' : '#FBF7F0',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Subscribe button */}
          <Link
            to="/?newsletter=true"
            className="hidden md:block font-sans uppercase border-b transition-all duration-300 hover:bg-[#C9A96E] hover:text-[#3D2B1F] hover:border-[#C9A96E] hover:px-4 hover:py-1 hover:rounded-sm"
            style={{
              fontSize: 12,
              letterSpacing: '0.15em',
              color: '#C9A96E',
              borderColor: '#C9A96E',
            }}
          >
            Subscribe
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu
              size={24}
              color={scrolled || !isHome ? '#3D2B1F' : '#FBF7F0'}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#FBF7F0' }}
        >
          <button
            className="absolute top-5 right-6"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} color="#3D2B1F" />
          </button>
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-display text-deep-mocha"
                style={{
                  fontSize: 32,
                  opacity: 1,
                  animation: `fadeInUp 0.5s ease ${i * 0.1}s both`,
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
