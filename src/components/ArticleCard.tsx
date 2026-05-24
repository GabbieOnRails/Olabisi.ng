import { Link } from 'react-router';
import type { Post } from '@/data/posts';

interface ArticleCardProps {
  post: Post;
  variant?: 'large' | 'medium' | 'compact';
}

export default function ArticleCard({ post, variant = 'medium' }: ArticleCardProps) {
  if (variant === 'large') {
    return (
      <Link to={`/writing/${post.slug}`} className="group block">
        <div className="overflow-hidden rounded-sm">
          <div className="relative">
            <img
              src={post.image}
              alt={post.title}
              className="w-full object-cover transition-transform ease-out group-hover:scale-[1.04]"
              style={{ transitionDuration: '600ms', aspectRatio: '4/3' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,20,16,0.15)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span
              className="absolute top-4 left-4 font-sans uppercase"
              style={{
                fontSize: 10,
                letterSpacing: '0.15em',
                backgroundColor: 'rgba(251,247,240,0.9)',
                color: '#3D2B1F',
                padding: '6px 14px',
                borderRadius: 2,
              }}
            >
              {post.category}
            </span>
          </div>
        </div>
        <h3
          className="font-display mt-6"
          style={{ fontSize: 28, color: '#3D2B1F', lineHeight: 1.2 }}
        >
          {post.title}
        </h3>
        {post.subtitle && (
          <p
            className="font-body italic mt-2"
            style={{ fontSize: 17, color: '#5C4A3A' }}
          >
            {post.subtitle}
          </p>
        )}
        <p
          className="font-sans mt-4"
          style={{ fontSize: 12, color: '#8B7355' }}
        >
          {post.date} &middot; {post.readTime}
        </p>
        <p
          className="font-body mt-4 line-clamp-3"
          style={{ fontSize: 17, color: 'rgba(92,74,58,0.8)', lineHeight: 1.65 }}
        >
          {post.excerpt}
        </p>
        <span
          className="inline-block font-sans uppercase mt-5 hover-underline"
          style={{
            fontSize: 12,
            letterSpacing: '0.1em',
            color: '#C9A96E',
          }}
        >
          READ ESSAY &rarr;
        </span>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link to={`/writing/${post.slug}`} className="group block">
        <div className="overflow-hidden rounded-sm">
          <img
            src={post.image}
            alt={post.title}
            className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            style={{ aspectRatio: '16/10' }}
          />
        </div>
        <p
          className="font-sans uppercase mt-4"
          style={{ fontSize: 10, letterSpacing: '0.15em', color: '#C9A96E' }}
        >
          {post.category}
        </p>
        <h3
          className="font-display mt-2 line-clamp-2"
          style={{ fontSize: 18, color: '#3D2B1F', lineHeight: 1.3 }}
        >
          {post.title}
        </h3>
        <p
          className="font-sans mt-2"
          style={{ fontSize: 11, color: '#8B7355' }}
        >
          {post.date} &middot; {post.readTime}
        </p>
      </Link>
    );
  }

  // medium (default)
  return (
    <Link to={`/writing/${post.slug}`} className="group block">
      <div className="overflow-hidden rounded-sm">
        <img
          src={post.image}
          alt={post.title}
          className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ aspectRatio: '16/10' }}
        />
      </div>
      <p
        className="font-sans uppercase mt-4"
        style={{ fontSize: 10, letterSpacing: '0.15em', color: '#C9A96E' }}
      >
        {post.category}
      </p>
      <h3
        className="font-display mt-2 line-clamp-2"
        style={{ fontSize: 20, color: '#3D2B1F', lineHeight: 1.3 }}
      >
        {post.title}
      </h3>
      <p
        className="font-body mt-2 line-clamp-3"
        style={{ fontSize: 15, color: 'rgba(92,74,58,0.7)', lineHeight: 1.6 }}
      >
        {post.excerpt}
      </p>
      <p
        className="font-sans mt-3"
        style={{ fontSize: 11, color: '#8B7355' }}
      >
        {post.date} &middot; {post.readTime}
      </p>
    </Link>
  );
}
