/* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps, @typescript-eslint/no-unused-vars */
import { useParams, Link, useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Heart, MessageCircle, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useBlog } from '@/contexts/BlogContext';
import type { Comment } from '@/contexts/BlogContext';
import NewsletterForm from '@/components/NewsletterForm';
import ArticleCard from '@/components/ArticleCard';

const SESSION_ID_KEY = 'olabisi_session_id';
function getSessionId() {
  let id = sessionStorage.getItem(SESSION_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_ID_KEY, id);
  }
  return id;
}

gsap.registerPlugin(ScrollTrigger);

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { posts, trackPageView, getCommentsForPost, addCommentToPost, getLikeCountForPost, toggleLikeForPost } = useBlog();

  const post = posts.find(p => p.slug === slug);
  const related = post ? posts.filter(p => p.slug !== post.slug && p.published).slice(0, 3) : [];

  // Engagement state
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Load engagement data
  useEffect(() => {
    if (post) {
      trackPageView(`/writing/${post.slug}`);
      getLikeCountForPost(post.id).then(setLikes);
      
      const hasLiked = localStorage.getItem(`liked_${post.id}`) === 'true';
      setLiked(hasLiked);

      getCommentsForPost(post.id).then(setComments);
    }
  }, [post]);

  useEffect(() => {
    if (!post) return;

    const hero = heroRef.current;
    if (hero) {
      gsap.fromTo(
        hero.querySelector('.article-hero-img'),
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' }
      );
      gsap.fromTo(
        hero.querySelectorAll('.article-hero-text'),
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.3,
        }
      );
    }

    const body = bodyRef.current;
    if (body) {
      gsap.fromTo(
        body.querySelectorAll('p, blockquote, .section-break'),
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out',
          scrollTrigger: { trigger: body, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    }

    const closing = closingRef.current;
    if (closing) {
      gsap.fromTo(
        closing.querySelectorAll('.closing-item'),
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
          scrollTrigger: { trigger: closing, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, [post]);

  const handleLike = async () => {
    if (!post) return;
    const session = getSessionId();
    const result = await toggleLikeForPost(post.id, session);
    setLiked(result.liked);
    setLikes(result.count);
    localStorage.setItem(`liked_${post.id}`, result.liked ? 'true' : 'false');
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!post || !commentText.trim()) return;
    const comment = await addCommentToPost(post.id, commentName, commentText);
    setComments(prev => [comment, ...prev]);
    setCommentText('');
    setCommentName('');
    setCommentSubmitted(true);
    setTimeout(() => setCommentSubmitted(false), 3000);
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center">
        <h1 className="font-display text-3xl text-deep-mocha mb-4">Essay Not Found</h1>
        <Link to="/writing" className="font-sans uppercase hover-underline" style={{ fontSize: 12, letterSpacing: '0.1em', color: '#C9A96E' }}>
          BACK TO ALL WRITING &rarr;
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-cream min-h-screen">
      {/* Back button */}
      <div className="content-max pt-24 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 font-sans uppercase transition-colors hover:text-soft-gold" style={{ fontSize: 12, letterSpacing: '0.1em', color: '#8B7355' }}>
          <ArrowLeft size={16} />
          Back
        </button>
      </div>

      {/* Hero */}
      <div ref={heroRef} className="relative w-full">
        <div className="relative w-full overflow-hidden" style={{ height: 'clamp(400px, 60vh, 600px)' }}>
          <img src={post.image} alt={post.title} className="article-hero-img w-full h-full object-cover" style={{ objectPosition: 'center 20%' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(26,20,16,0.05) 0%, rgba(26,20,16,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 z-10" style={{ padding: 'clamp(30px, 5vw, 60px)' }}>
            <p className="article-hero-text font-sans uppercase" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#C9A96E', marginBottom: 16 }}>
              {post.category}
            </p>
            <h1 className="article-hero-text font-display" style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#FBF7F0', textShadow: '0 2px 30px rgba(26,20,16,0.4)', maxWidth: 800 }}>
              {post.title}
            </h1>
            {post.subtitle && (
              <p className="article-hero-text font-body italic mt-3" style={{ fontSize: 'clamp(18px, 2vw, 22px)', color: 'rgba(251,247,240,0.85)', lineHeight: 1.4, maxWidth: 700 }}>
                {post.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Metadata + engagement */}
        <div className="article-max" style={{ padding: '32px 24px' }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <p className="font-sans" style={{ fontSize: 13, color: '#8B7355' }}>
              {post.date} &middot; {post.readTime} &middot; Olabisi
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={handleLike}
                className="flex items-center gap-2 transition-all duration-300"
                style={{ color: liked ? '#C9A96E' : '#8B7355' }}
              >
                <Heart size={18} fill={liked ? '#C9A96E' : 'none'} />
                <span className="font-sans" style={{ fontSize: 13 }}>{likes}</span>
              </button>
              <a href="#comments" className="flex items-center gap-2 transition-colors hover:text-soft-gold" style={{ color: '#8B7355' }}>
                <MessageCircle size={18} />
                <span className="font-sans" style={{ fontSize: 13 }}>{comments.length}</span>
              </a>
            </div>
          </div>
          <div style={{ height: 1, backgroundColor: 'rgba(139,115,85,0.2)', marginTop: 24 }} />
        </div>
      </div>

      {/* Body */}
      <article ref={bodyRef} className="article-max" style={{ padding: '40px 24px 60px' }}>
        <div className="article-content font-body" style={{ fontSize: 20, color: '#5C4A3A', lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: post.content }} />
        <style>{`
          .article-content p { margin-bottom: 28px; font-size: 20px; line-height: 1.75; color: #5C4A3A; }
          .article-content blockquote { position: relative; margin: 48px 0; padding: 0; text-align: center; font-family: 'Playfair Display', serif; font-size: 26px; font-style: italic; color: #3D2B1F; line-height: 1.5; }
          .article-content blockquote::before { content: ''; display: block; width: 40px; height: 1px; background-color: #C9A96E; margin: 0 auto 20px; }
          .article-content .section-break { text-align: center; margin: 48px 0; color: #C9A96E; font-size: 20px; }
          .article-content strong { color: #3D2B1F; font-weight: 500; }
          .article-content em { font-style: italic; }
          @media (max-width: 768px) {
            .article-content p { font-size: 18px; line-height: 1.7; }
            .article-content blockquote { font-size: 20px; }
          }
        `}</style>
      </article>

      {/* Closing */}
      <div ref={closingRef} className="article-max" style={{ paddingBottom: 60 }}>
        <div className="closing-item mb-10">
          <p className="font-body italic" style={{ fontSize: 18, color: 'rgba(92,74,58,0.85)', lineHeight: 1.7 }}>
            If this resonated, I'd love to hear where you are in your own journey. Leave a comment — this is a safe space for the stubborn-hearted among us.
          </p>
        </div>
        <div className="closing-item mb-12">
          <div style={{ width: 60, height: 1, backgroundColor: '#C9A96E', marginBottom: 12 }} />
          <p className="font-display italic" style={{ fontSize: 18, color: '#3D2B1F' }}>— Olabisi</p>
        </div>

        {/* Engagement bar */}
        <div className="closing-item flex items-center justify-center gap-6 mb-12 py-6" style={{ borderTop: '1px solid rgba(139,115,85,0.12)', borderBottom: '1px solid rgba(139,115,85,0.12)' }}>
          <button onClick={handleLike} className="flex items-center gap-2 px-5 py-2 rounded-sm transition-all duration-300" style={{ border: `1px solid ${liked ? '#C9A96E' : 'rgba(139,115,85,0.3)'}`, color: liked ? '#C9A96E' : '#8B7355', backgroundColor: liked ? 'rgba(201,169,110,0.08)' : 'transparent' }}>
            <Heart size={16} fill={liked ? '#C9A96E' : 'none'} />
            <span className="font-sans" style={{ fontSize: 12, letterSpacing: '0.1em' }}>{liked ? 'LIKED' : 'LIKE'} ({likes})</span>
          </button>
          <a href="#comments" className="flex items-center gap-2 px-5 py-2 rounded-sm transition-all duration-300 hover:border-soft-gold" style={{ border: '1px solid rgba(139,115,85,0.3)', color: '#8B7355' }}>
            <MessageCircle size={16} />
            <span className="font-sans" style={{ fontSize: 12, letterSpacing: '0.1em' }}>COMMENTS ({comments.length})</span>
          </a>
        </div>

        {/* Subscribe prompt */}
        <div className="closing-item text-center" style={{ borderTop: '1px solid rgba(139,115,85,0.15)', paddingTop: 40 }}>
          <h3 className="font-display" style={{ fontSize: 24, color: '#3D2B1F', marginBottom: 8 }}>Continue the conversation</h3>
          <p className="font-body" style={{ fontSize: 16, color: 'rgba(92,74,58,0.7)', marginBottom: 24 }}>Subscribe to receive every new essay directly in your inbox.</p>
          <div className="flex justify-center"><NewsletterForm compact /></div>
        </div>
      </div>

      {/* Comments Section */}
      <section id="comments" style={{ backgroundColor: '#F5EDE0', padding: '80px 0' }}>
        <div className="article-max">
          <div className="flex items-center gap-3 mb-8">
            <MessageCircle size={20} color="#C9A96E" />
            <h3 className="font-display" style={{ fontSize: 24, color: '#3D2B1F' }}>Comments</h3>
            <span className="font-sans" style={{ fontSize: 13, color: '#8B7355' }}>({comments.length})</span>
          </div>

          {/* Comment form */}
          <form onSubmit={handleCommentSubmit} className="mb-10" style={{ backgroundColor: '#FFFFFF', padding: 28, borderRadius: 4, boxShadow: '0 2px 12px rgba(61,43,31,0.04)' }}>
            <p className="font-sans uppercase mb-4" style={{ fontSize: 11, letterSpacing: '0.12em', color: '#8B7355' }}>SHARE YOUR THOUGHTS</p>
            <div className="mb-4">
              <input
                type="text"
                value={commentName}
                onChange={e => setCommentName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full font-sans focus:outline-none"
                style={{ height: 42, backgroundColor: '#FBF7F0', border: '1px solid rgba(139,115,85,0.2)', borderRadius: 2, padding: '0 14px', fontSize: 14, color: '#5C4A3A' }}
                onFocus={e => { e.target.style.borderColor = '#C9A96E'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(139,115,85,0.2)'; }}
              />
            </div>
            <div className="mb-4">
              <textarea
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Write your comment..."
                required
                rows={4}
                className="w-full font-body focus:outline-none resize-none"
                style={{ backgroundColor: '#FBF7F0', border: '1px solid rgba(139,115,85,0.2)', borderRadius: 2, padding: '12px 14px', fontSize: 16, color: '#5C4A3A', lineHeight: 1.6 }}
                onFocus={e => { e.target.style.borderColor = '#C9A96E'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(139,115,85,0.2)'; }}
              />
            </div>
            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="flex items-center gap-2 font-sans uppercase transition-all duration-300 hover:scale-[1.02]"
                style={{ height: 42, padding: '0 24px', backgroundColor: '#3D2B1F', color: '#FBF7F0', fontSize: 11, letterSpacing: '0.12em', borderRadius: 2, border: 'none', cursor: 'pointer' }}
              >
                <Send size={14} />
                POST COMMENT
              </button>
              {commentSubmitted && (
                <span className="font-sans" style={{ fontSize: 13, color: '#C9A96E' }}>Comment posted! Thank you.</span>
              )}
            </div>
          </form>

          {/* Comments list */}
          {comments.length === 0 ? (
            <div className="text-center py-10">
              <p className="font-body" style={{ fontSize: 16, color: 'rgba(92,74,58,0.6)' }}>No comments yet. Be the first to share your thoughts.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {comments.map(comment => (
                <div key={comment.id} style={{ backgroundColor: '#FFFFFF', padding: 24, borderRadius: 4, boxShadow: '0 2px 8px rgba(61,43,31,0.03)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(201,169,110,0.15)' }}>
                      <span className="font-display" style={{ fontSize: 12, color: '#C9A96E' }}>{comment.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-sans" style={{ fontSize: 13, color: '#3D2B1F', fontWeight: 500 }}>{comment.name}</p>
                      <p className="font-sans" style={{ fontSize: 11, color: '#8B7355' }}>{new Date(comment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <p className="font-body" style={{ fontSize: 16, color: '#5C4A3A', lineHeight: 1.65 }}>{comment.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section style={{ backgroundColor: '#FBF7F0', padding: '80px 0' }}>
          <div className="mx-auto" style={{ maxWidth: 1000, padding: '0 24px' }}>
            <p className="font-sans uppercase text-center mb-10" style={{ fontSize: 11, letterSpacing: '0.2em', color: '#C9A96E' }}>MORE TO READ</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map(p => (
                <ArticleCard key={p.id} post={p} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
