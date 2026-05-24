/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/set-state-in-effect, react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

export interface Post {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string;
  published: boolean;
  featured?: boolean;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'active' | 'unsubscribed';
}

export interface Campaign {
  id: string;
  subject: string;
  content: string;
  sentAt: string;
  recipientCount: number;
  status: string;
  isMock: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  name: string;
  text: string;
  date: string;
}

export interface AnalyticsData {
  siteViews: number;
  viewsByMonth: { label: string; views: number }[];
  topPosts: { title: string; views: number }[];
  geoData: { country: string; count: number }[];
  trafficLog: any[];
}

interface BlogContextType {
  posts: Post[];
  categories: string[];
  subscribers: Subscriber[];
  campaigns: Campaign[];
  analytics: AnalyticsData;
  isLoading: boolean;
  refreshData: () => Promise<void>;
  addSubscriber: (email: string) => Promise<{ success: boolean; message: string }>;
  uploadSubscribersCsv: (csvContent: string) => Promise<{ success: boolean; message: string }>;
  sendBulkEmail: (subject: string, content: string) => Promise<{ success: boolean; message: string; campaign?: Campaign }>;
  createPost: (postData: Partial<Post>) => Promise<{ success: boolean; post?: Post; message: string }>;
  updatePost: (id: string, postData: Partial<Post>) => Promise<{ success: boolean; post?: Post; message: string }>;
  deletePost: (id: string) => Promise<{ success: boolean; message: string }>;
  addCustomCategory: (name: string) => Promise<{ success: boolean; message: string }>;
  trackPageView: (pagePath: string) => Promise<void>;
  getCommentsForPost: (postId: string) => Promise<Comment[]>;
  addCommentToPost: (postId: string, name: string, text: string) => Promise<Comment>;
  getLikeCountForPost: (postId: string) => Promise<number>;
  toggleLikeForPost: (postId: string, sessionId: string) => Promise<{ liked: boolean; count: number }>;
}

const BlogContext = createContext<BlogContextType | null>(null);

export function BlogProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    siteViews: 0,
    viewsByMonth: [],
    topPosts: [],
    geoData: [],
    trafficLog: []
  });
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    try {
      const [postsRes, catRes, subRes, analyticsRes, campaignsRes] = await Promise.all([
        fetch('/api/posts'),
        fetch('/api/categories'),
        fetch('/api/subscribers'),
        fetch('/api/analytics'),
        fetch('/api/campaigns')
      ]);

      if (postsRes.ok) {
        const postsData = await postsRes.json();
        setPosts(postsData);
      }
      if (catRes.ok) {
        const catData = await catRes.json();
        setCategories(catData);
      }
      if (subRes.ok) {
        const subData = await subRes.json();
        setSubscribers(subData);
      }
      if (analyticsRes.ok) {
        const analyticsData = await analyticsRes.json();
        setAnalytics(analyticsData);
      }
      if (campaignsRes.ok) {
        const campaignsData = await campaignsRes.json();
        setCampaigns(campaignsData);
      }
    } catch (e) {
      console.error('Failed to sync state from backend API endpoints', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const trackPageView = async (pagePath: string) => {
    try {
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pagePath })
      });
      // Optionally trigger micro-refresh
      const analyticsRes = await fetch('/api/analytics');
      if (analyticsRes.ok) {
        setAnalytics(await analyticsRes.json());
      }
    } catch (e) {
      console.warn('PageView tracking logged warning', e);
    }
  };

  const addSubscriber = async (email: string) => {
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        // Reload subscribers list in background
        const subRes = await fetch('/api/subscribers');
        if (subRes.ok) {
          setSubscribers(await subRes.json());
        }
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Subscription failed.' };
    } catch (e) {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const uploadSubscribersCsv = async (csvData: string) => {
    try {
      const res = await fetch('/api/subscribers/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csvData })
      });
      const data = await res.json();
      if (res.ok) {
        const subRes = await fetch('/api/subscribers');
        if (subRes.ok) {
          setSubscribers(await subRes.json());
        }
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Import failed.' };
    } catch (e) {
      return { success: false, message: 'CSV transfer failed' };
    }
  };

  const sendBulkEmail = async (subject: string, content: string) => {
    try {
      const res = await fetch('/api/campaigns/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, content })
      });
      const data = await res.json();
      if (res.ok) {
        const campRes = await fetch('/api/campaigns');
        if (campRes.ok) {
          setCampaigns(await campRes.json());
        }
        return { success: true, message: data.message, campaign: data.campaign };
      }
      return { success: false, message: data.message || 'Failed to send bulk email.' };
    } catch (e) {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const createPost = async (postData: Partial<Post>) => {
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      });
      const data = await res.json();
      if (res.ok) {
        await refreshData();
        return { success: true, post: data.post, message: 'Essay created successfully!' };
      }
      return { success: false, message: data.message || 'Failed to create essay.' };
    } catch (e) {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const updatePost = async (id: string, postData: Partial<Post>) => {
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...postData, id })
      });
      const data = await res.json();
      if (res.ok) {
        await refreshData();
        return { success: true, post: data.post, message: 'Essay updated successfully!' };
      }
      return { success: false, message: data.message || 'Failed to update essay.' };
    } catch (e) {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const deletePost = async (id: string) => {
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (res.ok) {
        await refreshData();
        return { success: true, message: 'Essay deleted successfully!' };
      }
      return { success: false, message: data.message || 'Failed to delete essay.' };
    } catch (e) {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const addCustomCategory = async (name: string) => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });
      const data = await res.json();
      if (res.ok) {
        setCategories(data.categories);
        return { success: true, message: 'Category added!' };
      }
      return { success: false, message: data.message || 'Failed to add category.' };
    } catch (e) {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const getCommentsForPost = async (postId: string): Promise<Comment[]> => {
    try {
      const res = await fetch(`/api/posts/${postId}/comments`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  };

  const addCommentToPost = async (postId: string, name: string, text: string): Promise<Comment> => {
    const res = await fetch(`/api/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, text })
    });
    return await res.json();
  };

  const getLikeCountForPost = async (postId: string): Promise<number> => {
    try {
      const res = await fetch(`/api/posts/${postId}/likes`);
      if (res.ok) {
        const data = await res.json();
        return data.count;
      }
    } catch (e) {
      console.error(e);
    }
    return 0;
  };

  const toggleLikeForPost = async (postId: string, sessionId: string): Promise<{ liked: boolean; count: number }> => {
    const res = await fetch(`/api/posts/${postId}/likes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    });
    return await res.json();
  };

  return (
    <BlogContext.Provider
      value={{
        posts,
        categories,
        subscribers,
        campaigns,
        analytics,
        isLoading,
        refreshData,
        addSubscriber,
        uploadSubscribersCsv,
        sendBulkEmail,
        createPost,
        updatePost,
        deletePost,
        addCustomCategory,
        trackPageView,
        getCommentsForPost,
        addCommentToPost,
        getLikeCountForPost,
        toggleLikeForPost
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
}
