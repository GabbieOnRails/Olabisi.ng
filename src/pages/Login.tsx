import { useState } from 'react';
import { Link } from 'react-router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Demo auth - in production this would use Better Auth
    setTimeout(() => {
      if (email === 'admin@olabisi.ng' && password === 'Bisiwrites01') {
        localStorage.setItem('olabisi_admin', 'true');
        window.location.href = '/dashboard';
      } else {
        setError('Invalid credentials. Try admin@olabisi.ng / Bisiwrites01');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cream"
      style={{ padding: '0 24px' }}
    >
      <div className="w-full" style={{ maxWidth: 400 }}>
        <div className="text-center mb-10">
          <Link to="/" className="inline-block">
            <h1
              className="font-display"
              style={{ fontSize: 28, color: '#3D2B1F' }}
            >
              Olabisi's Space
            </h1>
            <p
              className="font-sans uppercase mt-1"
              style={{
                fontSize: 10,
                letterSpacing: '0.15em',
                color: '#C9A96E',
              }}
            >
              ADMIN LOGIN
            </p>
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
          style={{
            backgroundColor: '#FFFFFF',
            padding: 40,
            borderRadius: 4,
            boxShadow: '0 4px 20px rgba(61,43,31,0.05)',
          }}
        >
          {error && (
            <p
              className="font-sans text-center"
              style={{ fontSize: 13, color: '#A05040', padding: '8px 0' }}
            >
              {error}
            </p>
          )}

          <div>
            <label
              className="block font-sans uppercase mb-2"
              style={{ fontSize: 11, letterSpacing: '0.1em', color: '#8B7355' }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full font-sans transition-all duration-300 focus:outline-none"
              style={{
                height: 44,
                border: '1px solid rgba(139,115,85,0.3)',
                borderRadius: 2,
                padding: '0 14px',
                fontSize: 14,
                color: '#5C4A3A',
                backgroundColor: '#FBF7F0',
              }}
              onFocus={e => {
                e.target.style.borderColor = '#C9A96E';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'rgba(139,115,85,0.3)';
              }}
              required
            />
          </div>

          <div>
            <label
              className="block font-sans uppercase mb-2"
              style={{ fontSize: 11, letterSpacing: '0.1em', color: '#8B7355' }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full font-sans transition-all duration-300 focus:outline-none"
              style={{
                height: 44,
                border: '1px solid rgba(139,115,85,0.3)',
                borderRadius: 2,
                padding: '0 14px',
                fontSize: 14,
                color: '#5C4A3A',
                backgroundColor: '#FBF7F0',
              }}
              onFocus={e => {
                e.target.style.borderColor = '#C9A96E';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'rgba(139,115,85,0.3)';
              }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full font-sans uppercase transition-all duration-300"
            style={{
              height: 48,
              backgroundColor: '#3D2B1F',
              color: '#FBF7F0',
              fontSize: 12,
              letterSpacing: '0.12em',
              borderRadius: 2,
              border: 'none',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#5C4A3A';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = '#3D2B1F';
            }}
          >
            {loading ? 'SIGNING IN...' : 'SIGN IN'}
          </button>
        </form>

        <p
          className="font-sans text-center mt-6"
          style={{ fontSize: 12, color: '#8B7355' }}
        >
          <Link to="/" className="hover-underline" style={{ color: '#C9A96E' }}>
            &larr; Back to Olabisi's Space
          </Link>
        </p>
      </div>
    </main>
  );
}
