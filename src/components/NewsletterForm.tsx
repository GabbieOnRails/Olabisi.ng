import { useState } from 'react';
import { Check } from 'lucide-react';
import { useBlog } from '@/contexts/BlogContext';

interface NewsletterFormProps {
  compact?: boolean;
}

export default function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const { addSubscriber } = useBlog();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    const result = await addSubscriber(email);
    
    if (result.success) {
      setStatus('success');
      setMessage(result.message);
    } else {
      setStatus('error');
      setMessage(result.message);
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'rgba(201,169,110,0.15)' }}
        >
          <Check size={20} color="#C9A96E" />
        </div>
        <p className="font-body text-center" style={{ fontSize: 18, color: '#3D2B1F' }}>
          {message}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Your email address"
        className="font-sans transition-all duration-300 focus:outline-none"
        style={{
          width: compact ? 260 : 320,
          maxWidth: '100%',
          height: 48,
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(139,115,85,0.3)',
          borderRadius: 2,
          padding: '0 16px',
          fontSize: 14,
          color: '#5C4A3A',
        }}
        onFocus={e => {
          e.target.style.borderColor = '#C9A96E';
          e.target.style.boxShadow = '0 0 0 3px rgba(201,169,110,0.15)';
        }}
        onBlur={e => {
          e.target.style.borderColor = 'rgba(139,115,85,0.3)';
          e.target.style.boxShadow = 'none';
        }}
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="font-sans uppercase transition-all duration-300 hover:scale-[1.02] disabled:opacity-60"
        style={{
          height: 48,
          padding: '0 28px',
          backgroundColor: '#C9A96E',
          color: '#3D2B1F',
          fontSize: 12,
          letterSpacing: '0.12em',
          borderRadius: 2,
          border: 'none',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = '#D4B87A';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = '#C9A96E';
        }}
      >
        {status === 'submitting' ? '...' : 'SUBSCRIBE'}
      </button>
      {status === 'error' && (
        <p className="font-sans text-center sm:text-left" style={{ fontSize: 13, color: '#A05040' }}>
          {message}
        </p>
      )}
    </form>
  );
}
