import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#3D2B1F' }}>
      <div className="content-max" style={{ paddingTop: 80, paddingBottom: 60 }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h3 className="font-display text-2xl" style={{ color: '#FBF7F0' }}>
              Olabisi's Space
            </h3>
            <p
              className="font-sans uppercase mt-2"
              style={{
                fontSize: 11,
                letterSpacing: '0.15em',
                color: '#C9A96E',
              }}
            >
              On Being Found
            </p>
            <p
              className="font-body mt-4"
              style={{
                fontSize: 16,
                color: '#8B7355',
                lineHeight: 1.65,
              }}
            >
              Letters on faith, becoming, identity, purpose, healing, and the quiet work of becoming whole.
            </p>
          </div>

          {/* Column 2 - Explore */}
          <div>
            <h4
              className="font-sans uppercase mb-5"
              style={{
                fontSize: 11,
                letterSpacing: '0.15em',
                color: '#C9A96E',
              }}
            >
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Writing', path: '/writing' },
                { label: 'About', path: '/about' },
                { label: 'Newsletter', path: '/?newsletter=true' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body transition-colors duration-300 hover:text-cream"
                    style={{
                      fontSize: 16,
                      color: 'rgba(251,247,240,0.7)',
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Connect */}
          <div>
            <h4
              className="font-sans uppercase mb-5"
              style={{
                fontSize: 11,
                letterSpacing: '0.15em',
                color: '#C9A96E',
              }}
            >
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <span
                  className="font-body"
                  style={{
                    fontSize: 16,
                    color: 'rgba(251,247,240,0.7)',
                  }}
                >
                  olabisi.ng
                </span>
              </li>
              <li>
                <span
                  className="font-body"
                  style={{
                    fontSize: 16,
                    color: 'rgba(251,247,240,0.7)',
                  }}
                >
                  IG: @olabisispace
                </span>
              </li>
              <li>
                <span
                  className="font-body"
                  style={{
                    fontSize: 16,
                    color: 'rgba(251,247,240,0.7)',
                  }}
                >
                  hello@olabisi.ng
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div
        className="content-max"
        style={{
          borderTop: '1px solid rgba(201,169,110,0.2)',
          paddingTop: 24,
          paddingBottom: 24,
        }}
      >
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="font-sans" style={{ fontSize: 11, color: '#8B7355' }}>
            &copy; 2026 Olabisi's Space. All rights reserved.
          </span>
          <span
            className="font-sans"
            style={{ fontSize: 11, color: 'rgba(139,115,85,0.5)' }}
          >
            For the becoming.
          </span>
        </div>
      </div>
    </footer>
  );
}
