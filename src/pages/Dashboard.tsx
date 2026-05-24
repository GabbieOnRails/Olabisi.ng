/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, react-hooks/set-state-in-effect, react-refresh/only-export-components, @typescript-eslint/ban-ts-comment */
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  LogOut,
  Eye,
  Clock,
  Mail,
  Plus,
  Search,
  Check,
  Upload,
  Image as ImageIcon,
  Edit,
  Trash2,
  Globe,
  TrendingUp,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { useBlog } from '@/contexts/BlogContext';
import type { Post } from '@/contexts/BlogContext';

type Tab = 'overview' | 'posts' | 'subscribers' | 'analytics';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    posts,
    categories,
    subscribers,
    campaigns,
    analytics,
    createPost,
    updatePost,
    deletePost,
    uploadSubscribersCsv,
    addCustomCategory,
    sendBulkEmail
  } = useBlog();

  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isNewPost, setIsNewPost] = useState(false);

  // Authentication check
  useEffect(() => {
    const check = localStorage.getItem('olabisi_admin');
    if (!check) {
      navigate('/login');
    } else {
      setIsAdmin(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('olabisi_admin');
    navigate('/login');
  };

  if (!isAdmin) return null;

  const activeSubs = subscribers.filter(s => s.status === 'active');
  const publishedPosts = posts.filter(p => p.published);
  const totalViews = analytics.siteViews || 0;

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { key: 'posts', label: 'Letters Suite', icon: <FileText size={18} /> },
    { key: 'subscribers', label: 'Subscribers', icon: <Users size={18} /> },
    { key: 'analytics', label: 'Traffic & Geo', icon: <BarChart3 size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar (Desktop) */}
      <aside
        className="fixed left-0 top-0 bottom-0 z-30 hidden lg:flex flex-col"
        style={{
          width: 240,
          backgroundColor: '#3D2B1F',
          padding: '24px 0',
        }}
      >
        <div className="px-6 mb-10">
          <Link to="/">
            <h2
              className="font-display"
              style={{ fontSize: 20, color: '#FBF7F0' }}
            >
              Olabisi's Space
            </h2>
            <p
              className="font-sans uppercase"
              style={{ fontSize: 9, letterSpacing: '0.15em', color: '#C9A96E' }}
            >
              DASHBOARD
            </p>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setEditingPost(null);
                setIsNewPost(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-all duration-200 text-left"
              style={{
                backgroundColor:
                  activeTab === tab.key && !editingPost && !isNewPost
                    ? 'rgba(201,169,110,0.15)'
                    : 'transparent',
                color:
                  activeTab === tab.key && !editingPost && !isNewPost ? '#C9A96E' : 'rgba(251,247,240,0.7)',
                fontSize: 13,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {tab.icon}
              <span className="font-sans">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 pt-4" style={{ borderTop: '1px solid rgba(251,247,240,0.1)' }}>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-all duration-200"
            style={{
              color: 'rgba(251,247,240,0.5)',
              fontSize: 13,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <LogOut size={18} />
            <span className="font-sans">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6"
        style={{ height: 60, backgroundColor: '#3D2B1F' }}
      >
        <h2 className="font-display" style={{ fontSize: 18, color: '#FBF7F0' }}>
          Dashboard
        </h2>
        <button
          onClick={handleLogout}
          className="font-sans"
          style={{ fontSize: 12, color: '#C9A96E' }}
        >
          Logout
        </button>
      </div>

      {/* Main content viewport */}
      <main
        className="flex-1 w-full lg:ml-[240px]"
        style={{ paddingTop: 80, paddingBottom: 40 }}
      >
        <div className="mx-auto" style={{ maxWidth: 1000, padding: '0 24px' }}>
          {/* Mobile navigation tab scrollbar */}
          <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  setEditingPost(null);
                  setIsNewPost(false);
                }}
                className="font-sans whitespace-nowrap px-4 py-2 rounded-sm transition-all"
                style={{
                  fontSize: 12,
                  backgroundColor:
                    activeTab === tab.key && !editingPost && !isNewPost ? '#3D2B1F' : 'transparent',
                  color: activeTab === tab.key && !editingPost && !isNewPost ? '#FBF7F0' : '#5C4A3A',
                  border: `1px solid ${activeTab === tab.key && !editingPost && !isNewPost ? '#3D2B1F' : 'rgba(139,115,85,0.3)'}`,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Core Content Router */}
          {editingPost || isNewPost ? (
            <EditorPane
              post={editingPost}
              categories={categories}
              onClose={() => {
                setEditingPost(null);
                setIsNewPost(false);
              }}
              onSave={async (data) => {
                let res;
                if (editingPost) {
                  res = await updatePost(editingPost.id, data);
                } else {
                  res = await createPost(data);
                }
                if (res.success) {
                  setEditingPost(null);
                  setIsNewPost(false);
                  setActiveTab('posts');
                } else {
                  alert(res.message);
                }
              }}
              addCustomCategory={addCustomCategory}
            />
          ) : (
            <>
              {activeTab === 'overview' && (
                <OverviewTab
                  postCount={publishedPosts.length}
                  draftCount={posts.length - publishedPosts.length}
                  subscriberCount={activeSubs.length}
                  totalViews={totalViews}
                  onWriteLetter={() => setIsNewPost(true)}
                  onImportCSV={() => setActiveTab('subscribers')}
                />
              )}
              {activeTab === 'posts' && (
                <PostsTab
                  posts={posts}
                  onNewPost={() => setIsNewPost(true)}
                  onEditPost={(p) => setEditingPost(p)}
                  onDeletePost={async (id) => {
                    if (confirm('Are you absolutely sure you want to delete this essay? This is irreversible.')) {
                      await deletePost(id);
                    }
                  }}
                />
              )}
              {activeTab === 'subscribers' && (
                <SubscribersTab
                  subscribers={subscribers}
                  onUploadCsv={uploadSubscribersCsv}
                  campaigns={campaigns}
                  onSendBulkEmail={sendBulkEmail}
                />
              )}
              {activeTab === 'analytics' && (
                <AnalyticsTab
                  analytics={analytics}
                  totalViews={totalViews}
                  subscriberCount={activeSubs.length}
                  postCount={posts.length}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

/* ---------- Editor Panel Pane ---------- */
interface EditorPaneProps {
  post: Post | null;
  categories: string[];
  onClose: () => void;
  onSave: (data: Partial<Post>) => void;
  addCustomCategory: (name: string) => Promise<{ success: boolean; message: string }>;
}

function EditorPane({ post, categories, onClose, onSave, addCustomCategory }: EditorPaneProps) {
  const [title, setTitle] = useState(post?.title || '');
  const [subtitle, setSubtitle] = useState(post?.subtitle || '');
  const [category, setCategory] = useState(post?.category || 'FAITH');
  const [excerpt, setExcerpt] = useState(post?.excerpt || '');
  const [content, setContent] = useState(post?.content || '');
  const [published, setPublished] = useState(post?.published ?? false);
  const [image, setImage] = useState(post?.image || '');
  const [readTime, setReadTime] = useState(post?.readTime || '');
  
  // Custom Category adding state
  const [showCatAdder, setShowCatAdder] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  
  // Image uploading states
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const insertHtml = (tagOpen: string, tagClose: string) => {
    const txtArea = document.getElementById('textarea-content') as HTMLTextAreaElement;
    if (!txtArea) return;
    
    const start = txtArea.selectionStart;
    const end = txtArea.selectionEnd;
    const text = txtArea.value;
    const selected = text.substring(start, end);
    const replacement = tagOpen + selected + tagClose;
    
    setContent(text.substring(0, start) + replacement + text.substring(end));
    // Refocus
    setTimeout(() => {
      txtArea.focus();
      txtArea.setSelectionRange(start + tagOpen.length, start + tagOpen.length + selected.length);
    }, 10);
  };

  const insertSectionBreak = () => {
    insertHtml('<div class="section-break">&#10022;</div>', '');
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processAndSetFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processAndSetFile(e.target.files[0]);
    }
  };

  const handleAddNewCategory = async () => {
    if (!newCatName.trim()) return;
    const res = await addCustomCategory(newCatName.trim());
    if (res.success) {
      setCategory(newCatName.trim().toUpperCase());
      setNewCatName('');
      setShowCatAdder(false);
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="bg-white rounded-sm p-6 sm:p-8" style={{ boxShadow: '0 4px 20px rgba(61,43,31,0.06)' }}>
      {/* Header action bar */}
      <div className="flex items-center justify-between border-b pb-5 mb-6" style={{ borderColor: 'rgba(139,115,85,0.15)' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: 24, color: '#3D2B1F' }}>
            {post ? 'Edit Letter' : 'Write New Letter'}
          </h2>
          <p className="font-sans text-xs mt-1" style={{ color: '#8B7355' }}>
            Draft thoughts, adjust typography styles, and notify subscribers instantly.
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-cream rounded-full transition-colors"
          style={{ color: '#8B7355' }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        {/* Main writing columns */}
        <div className="space-y-5">
          <div>
            <label className="block font-sans uppercase mb-2" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
              Letter Title
            </label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g., The Report Card No One Asked For"
              className="w-full font-display border px-4 py-3 focus:outline-none"
              style={{
                fontSize: 20,
                borderColor: 'rgba(139,115,85,0.25)',
                borderRadius: 2,
                color: '#3D2B1F'
              }}
            />
          </div>

          <div>
            <label className="block font-sans uppercase mb-2" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
              Subtitle / Hook
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={e => setSubtitle(e.target.value)}
              placeholder="e.g., What if the life you are mourning was never meant to be yours?"
              className="w-full font-body italic border px-4 py-2.5 focus:outline-none"
              style={{
                fontSize: 15,
                borderColor: 'rgba(139,115,85,0.25)',
                borderRadius: 2,
                color: '#5C4A3A'
              }}
            />
          </div>

          <div>
            <label className="block font-sans uppercase mb-1" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
              Excerpt / Email Snippet
            </label>
            <p className="font-sans text-xs mb-2" style={{ color: 'rgba(139,115,85,0.7)' }}>
              A brief summary appearing on listings and in notification cards.
            </p>
            <textarea
              value={excerpt}
              onChange={e => setExcerpt(e.target.value)}
              placeholder="I stopped writing because I didn't have anything true to say..."
              rows={2}
              className="w-full font-body border p-4 focus:outline-none"
              style={{
                fontSize: 14,
                borderColor: 'rgba(139,115,85,0.25)',
                borderRadius: 2,
                color: '#5C4A3A'
              }}
            />
          </div>

          {/* Word Processor Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-sans uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
                Letter Content (HTML Allowed)
              </label>
              {/* HTML Snippet Toolbar */}
              <div className="flex gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => insertHtml('<strong>', '</strong>')}
                  className="px-2 py-0.5 border font-sans text-xs bg-cream font-bold hover:bg-[#EEDFCD]"
                  title="Bold highlight"
                  style={{ borderColor: 'rgba(139,115,85,0.2)' }}
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => insertHtml('<em>', '</em>')}
                  className="px-2 py-0.5 border font-body text-xs bg-cream italic hover:bg-[#EEDFCD]"
                  title="Italic block"
                  style={{ borderColor: 'rgba(139,115,85,0.2)' }}
                >
                  I
                </button>
                <button
                  type="button"
                  onClick={() => insertHtml('<blockquote>', '</blockquote>')}
                  className="px-2 py-0.5 border font-sans text-xs bg-cream hover:bg-[#EEDFCD]"
                  title="Blockquote paragraph"
                  style={{ borderColor: 'rgba(139,115,85,0.2)' }}
                >
                  Quote
                </button>
                <button
                  type="button"
                  onClick={insertSectionBreak}
                  className="px-2 py-0.5 border font-sans text-xs bg-cream hover:bg-[#EEDFCD]"
                  title="Elegant Section Divider ✦"
                  style={{ borderColor: 'rgba(139,115,85,0.2)' }}
                >
                  ✦ Break
                </button>
                <button
                  type="button"
                  onClick={() => insertHtml('<p>', '</p>')}
                  className="px-2 py-0.5 border font-mono text-xs bg-cream hover:bg-[#EEDFCD]"
                  title="Paragraph tags"
                  style={{ borderColor: 'rgba(139,115,85,0.2)' }}
                >
                  &lt;p&gt;
                </button>
              </div>
            </div>

            <textarea
              id="textarea-content"
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="<p>Hey there,</p> <p>Surrendering your route brings you closer to what was built for you...</p>"
              rows={14}
              className="w-full font-body border p-5 focus:outline-none font-mono"
              style={{
                fontSize: 14,
                borderColor: 'rgba(139,115,85,0.25)',
                borderRadius: 2,
                lineHeight: 1.6,
                color: '#3D2B1F',
                backgroundColor: '#FAF8F5'
              }}
            />
          </div>
        </div>

        {/* Sidebar Configuration Panel */}
        <div className="space-y-6">
          {/* Post Image Upload */}
          <div className="bg-cream rounded-sm p-4 border" style={{ borderColor: 'rgba(139,115,85,0.15)' }}>
            <label className="block font-sans uppercase mb-2" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
              Blog Post Banner
            </label>

            {/* Thumbnail Preview */}
            {image ? (
              <div className="relative w-full h-32 mb-3 bg-white border overflow-hidden rounded-sm group">
                <img src={image} alt="Banner Preview" className="w-full h-full object-cover" />
                <button
                  onClick={() => setImage('')}
                  className="absolute top-1.5 right-1.5 p-1 bg-red-800 text-white rounded-full opacity-80 hover:opacity-100 transition-opacity"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full h-32 border-2 border-dashed flex flex-col items-center justify-center rounded-sm cursor-pointer transition-colors p-4 text-center ${dragActive ? 'bg-[#EADDC9] border-[#3D2B1F]' : 'border-neutral-300 hover:bg-neutral-50'}`}
              >
                <Upload size={20} className="text-neutral-400 mb-2" />
                <p className="font-sans" style={{ fontSize: 11, color: '#5C4A3A' }}>
                  Drag & drop post image, or <span className="underline font-bold">browse</span>
                </p>
                <p className="font-sans mt-1 text-neutral-400" style={{ fontSize: 9 }}>
                  Recommended: 16:9 widescreen
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            )}

            {/* Manual URL string field */}
            <div className="mt-3">
              <span className="block font-sans text-[9px] text-neutral-400 mb-1 uppercase">OR IMAGE URL STRING</span>
              <input
                type="text"
                value={image.startsWith('data:') ? '' : image}
                onChange={e => setImage(e.target.value)}
                placeholder="e.g., /images/essay-report-card.jpg"
                className="w-full bg-white font-sans text-xs border px-3 py-2 focus:outline-none"
                style={{ borderColor: 'rgba(139,115,85,0.25)', borderRadius: 2 }}
              />
            </div>
          </div>

          {/* Categories select with create option */}
          <div className="bg-cream rounded-sm p-4 border" style={{ borderColor: 'rgba(139,115,85,0.15)' }}>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-sans uppercase" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
                Category
              </label>
              <button
                type="button"
                onClick={() => setShowCatAdder(!showCatAdder)}
                className="font-sans uppercase text-[10px] text-soft-gold underline"
                style={{ color: '#C9A96E' }}
              >
                {showCatAdder ? 'cancel' : '+ create new'}
              </button>
            </div>

            {showCatAdder ? (
              <div className="space-y-2 mt-2">
                <input
                  type="text"
                  value={newCatName}
                  onChange={e => setNewCatName(e.target.value)}
                  placeholder="e.g., Growth"
                  className="w-full bg-white font-sans text-xs border px-3 py-2 focus:outline-none"
                  style={{ borderColor: 'rgba(139,115,85,0.25)', borderRadius: 2 }}
                />
                <button
                  type="button"
                  onClick={handleAddNewCategory}
                  className="w-full font-sans uppercase py-1.5 text-[9px] text-center"
                  style={{ backgroundColor: '#3D2B1F', color: '#FBF7F0', borderRadius: 2 }}
                >
                  ADD FRESH CATEGORY
                </button>
              </div>
            ) : (
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-white font-sans text-xs border px-3 py-2 focus:outline-none cursor-pointer"
                style={{ borderColor: 'rgba(139,115,85,0.25)', borderRadius: 2 }}
              >
                {/* Exclude the 'All' pill from publishing target selection */}
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat.toUpperCase()}>
                    {cat.toUpperCase()}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Configuration Parameters */}
          <div className="bg-cream rounded-sm p-4 border space-y-3" style={{ borderColor: 'rgba(139,115,85,0.15)' }}>
            <div>
              <label className="block font-sans uppercase mb-1" style={{ fontSize: 10, letterSpacing: '0.1em', color: '#8B7355' }}>
                Read Duration override
              </label>
              <input
                type="text"
                value={readTime}
                onChange={e => setReadTime(e.target.value)}
                placeholder="e.g., 6 min read"
                className="w-full bg-white font-sans text-xs border px-3 py-2 focus:outline-none"
                style={{ borderColor: 'rgba(139,115,85,0.25)', borderRadius: 2 }}
              />
              <span className="block font-sans text-[9px] text-neutral-400 mt-1">
                Leaven empty to calculate word counts automatically.
              </span>
            </div>

            <div className="pt-2 border-t" style={{ borderColor: 'rgba(139,115,85,0.1)' }}>
              <label className="flex items-center gap-3 cursor-pointer py-1 select-none">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={e => setPublished(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-[#3D2B1F]"
                />
                <div>
                  <span className="block font-sans uppercase font-bold text-xs" style={{ color: '#3D2B1F' }}>
                    Publish Status
                  </span>
                  <span className="block font-sans text-[9px] text-neutral-400">
                    Draft is only visible inside this Dashboard.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Publish Trigger Actions */}
          <div className="space-y-2">
            <button
              onClick={() => onSave({
                title,
                subtitle,
                content,
                category,
                excerpt,
                image,
                published,
                readTime
              })}
              className="w-full flex items-center justify-center gap-2 font-sans py-3 bg-[#3D2B1F] text-[#FBF7F0] uppercase text-xs hover:bg-[#5C4A3A] transition-colors"
              style={{ borderRadius: 2, letterSpacing: '0.08em' }}
            >
              <Check size={14} />
              SAVE & APPLY CHANGES
            </button>
            {published && !post?.published && (
              <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-sm p-3 text-2xs font-sans leading-normal">
                🔔 <strong>Newsletter Dispatch Alert:</strong> Transitioning this letter to Published status will <strong>automatically alert all active subscribers</strong> via a beautifully framed Resend template alert immediately on save!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Overview Dashboard Tab ---------- */
function OverviewTab({
  postCount,
  draftCount,
  subscriberCount,
  totalViews,
  onWriteLetter,
  onImportCSV
}: {
  postCount: number;
  draftCount: number;
  subscriberCount: number;
  totalViews: number;
  onWriteLetter: () => void;
  onImportCSV: () => void;
}) {
  const stats = [
    { label: 'Published Letters', value: postCount, icon: <FileText size={20} />, color: '#C9A96E' },
    { label: 'Saved Drafts', value: draftCount, icon: <FileSpreadsheet size={20} />, color: '#8B7355' },
    { label: 'Community Readers', value: subscriberCount, icon: <Users size={20} />, color: '#5C4A3A' },
    { label: 'Total Read Impressions', value: totalViews.toLocaleString(), icon: <Eye size={20} />, color: '#3D2B1F' },
  ];

  return (
    <div>
      <h1
        className="font-display mb-2"
        style={{ fontSize: 32, color: '#3D2B1F' }}
      >
        Welcome back, Olabisi
      </h1>
      <p className="font-body mb-8" style={{ fontSize: 16, color: '#8B7355' }}>
        Your personal spaces and reader engagements are syncing beautifully.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => (
          <div
            key={stat.label}
            className="bg-white rounded-sm p-5"
            style={{ boxShadow: '0 2px 12px rgba(61,43,31,0.04)' }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span style={{ color: stat.color }}>{stat.icon}</span>
              <span
                className="font-sans uppercase text-neutral-400"
                style={{ fontSize: 10, letterSpacing: '0.1em' }}
              >
                {stat.label}
              </span>
            </div>
            <p className="font-display" style={{ fontSize: 26, color: '#3D2B1F' }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick launch grid */}
      <div
        className="bg-white rounded-sm p-6"
        style={{ boxShadow: '0 2px 12px rgba(61,43,31,0.04)' }}
      >
        <span
          className="block font-sans uppercase mb-4 text-neutral-400"
          style={{ fontSize: 10, letterSpacing: '0.12em' }}
        >
          EDITORIAL SHORTCUTS
        </span>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onWriteLetter}
            className="flex items-center gap-2 px-5 py-3 rounded-sm font-sans uppercase transition-all duration-300 bg-[#3D2B1F] text-[#FBF7F0] text-xs font-bold"
            style={{ letterSpacing: '0.1em' }}
          >
            <Plus size={14} />
            WRITE A NEW LETTER
          </button>
          <button
            onClick={onImportCSV}
            className="flex items-center gap-2 px-5 py-3 rounded-sm font-sans uppercase transition-all duration-300 border hover:bg-neutral-50 text-xs font-bold"
            style={{
              letterSpacing: '0.1em',
              borderColor: 'rgba(139,115,85,0.3)',
              color: '#5C4A3A',
              backgroundColor: 'transparent',
            }}
          >
            <Users size={14} />
            IMPORT PAST SUBSCRIBERS
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Posts/Letters Tab ---------- */
interface PostsTabProps {
  posts: Post[];
  onNewPost: () => void;
  onEditPost: (post: Post) => void;
  onDeletePost: (id: string) => void;
}

function PostsTab({ posts, onNewPost, onEditPost, onDeletePost }: PostsTabProps) {
  const [search, setSearch] = useState('');

  const filtered = posts.filter(
    p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display" style={{ fontSize: 28, color: '#3D2B1F' }}>
            Letters Archive
          </h1>
          <p className="font-sans text-xs text-neutral-400">
            Write, publish, and delete essays from the dynamic website listings.
          </p>
        </div>
        <button
          onClick={onNewPost}
          className="flex items-center gap-2 px-4 py-2.5 rounded-sm font-sans uppercase bg-[#3D2B1F] text-[#FBF7F0] text-xs"
          style={{ letterSpacing: '0.08em' }}
        >
          <Plus size={14} />
          WRITE LETTER
        </button>
      </div>

      {/* Search Bar query */}
      <div className="relative mb-6">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
        />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Filter dynamic articles or category tags..."
          className="w-full font-sans focus:outline-none bg-white border"
          style={{
            height: 44,
            borderColor: 'rgba(139,115,85,0.2)',
            borderRadius: 2,
            padding: '0 12px 0 40px',
            fontSize: 13,
            color: '#5C4A3A',
          }}
        />
      </div>

      <div className="space-y-4">
        {filtered.map(post => (
          <div
            key={post.id}
            className="bg-white rounded-sm p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{ boxShadow: '0 2px 8px rgba(61,43,31,0.03)' }}
          >
            <div className="flex items-start gap-4 min-w-0">
              <img
                src={post.image}
                alt={post.title}
                className="w-14 h-14 object-cover rounded-sm flex-shrink-0 border"
                style={{ borderColor: 'rgba(139,115,85,0.1)' }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <span
                    className="font-sans uppercase"
                    style={{ fontSize: 9, letterSpacing: '0.1em', color: '#C9A96E' }}
                  >
                    {post.category}
                  </span>
                  <span className="text-neutral-300">&middot;</span>
                  <span
                    className="font-sans"
                    style={{ fontSize: 10, color: '#8B7355' }}
                  >
                    {post.date}
                  </span>
                  <span className="text-neutral-300">&middot;</span>
                  <span
                    className="font-sans"
                    style={{ fontSize: 10, color: 'rgba(139,115,85,0.7)' }}
                  >
                    {post.readTime}
                  </span>
                </div>
                <h3
                  className="font-display font-medium block truncate"
                  style={{ fontSize: 16, color: '#3D2B1F' }}
                >
                  {post.title}
                </h3>
                <p
                  className="font-body text-xs truncate max-w-[480px]"
                  style={{ color: 'rgba(92,74,58,0.6)' }}
                >
                  {post.subtitle || post.excerpt}
                </p>
              </div>
            </div>

            {/* Action Buttons panel row */}
            <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
              <span
                className="font-sans px-2.5 py-1 rounded-sm text-[9px] uppercase font-bold text-center mr-2"
                style={{
                  backgroundColor: post.published ? 'rgba(201,169,110,0.12)' : 'rgba(139,115,85,0.1)',
                  color: post.published ? '#8B7355' : 'rgba(92,74,58,0.6)',
                }}
              >
                {post.published ? 'Published' : 'Draft'}
              </span>
              <button
                onClick={() => onEditPost(post)}
                className="p-2 border hover:bg-neutral-50 rounded-sm text-neutral-600 cursor-pointer"
                title="Edit essay"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => onDeletePost(post.id)}
                className="p-2 border hover:bg-red-50 text-red-700 hover:border-red-200 rounded-sm cursor-pointer"
                title="Delete essay"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Subscribers Tab ---------- */
interface SubscribersTabProps {
  subscribers: useBlogReturn['subscribers'];
  onUploadCsv: (csvContent: string) => Promise<{ success: boolean; message: string }>;
  campaigns: useBlogReturn['campaigns'];
  onSendBulkEmail: (subject: string, content: string) => Promise<{ success: boolean; message: string; campaign?: any }>;
}

type useBlogReturn = ReturnType<typeof useBlog>;

function SubscribersTab({ subscribers, onUploadCsv, campaigns = [], onSendBulkEmail }: SubscribersTabProps) {
  const [subTab, setSubTab] = useState<'list' | 'bulk'>('list');
  const [dragActive, setDragActive] = useState(false);
  const [search, setSearch] = useState('');
  const [csvResult, setCsvResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Bulk Email composer state
  const [bulkSubject, setBulkSubject] = useState('');
  const [bulkContent, setBulkContent] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendResult, setSendResult] = useState<{ success: boolean; message: string } | null>(null);
  const [viewingCampaign, setViewingCampaign] = useState<any | null>(null);

  const activeSubs = subscribers.filter(s => s.status === 'active');

  const filtered = subscribers.filter(s =>
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processCsvFile(e.dataTransfer.files[0]);
    }
  };

  const fileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processCsvFile(e.target.files[0]);
    }
  };

  const processCsvFile = async (file: File) => {
    if (!file.name.endsWith('.csv') && !file.type.includes('csv')) {
      alert('Highly recommended: Choose a standard .csv spreadsheet format.');
    }
    const reader = new FileReader();
    reader.onload = async (event) => {
      const csvContent = event.target?.result as string;
      if (csvContent) {
        const res = await onUploadCsv(csvContent);
        if (res.success) {
          setCsvResult(res.message);
          setTimeout(() => setCsvResult(null), 8000);
        } else {
          alert('CSV import alert: ' + res.message);
        }
      }
    };
    reader.readAsText(file);
  };

  const handleSendBulk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkSubject.trim() || !bulkContent.trim()) {
      alert('Please fill in both the Subject and the Content.');
      return;
    }

    const activeCount = activeSubs.length;
    if (activeCount === 0) {
      alert('You do not have any active subscribers to send emails to.');
      return;
    }

    if (!confirm(`Are you absolutely sure you want to send this custom email to all ${activeCount} active readers?`)) {
      return;
    }

    setIsSending(true);
    setSendResult(null);

    const res = await onSendBulkEmail(bulkSubject, bulkContent);
    setIsSending(false);
    if (res.success) {
      setSendResult({ success: true, message: res.message });
      setBulkSubject('');
      setBulkContent('');
      setTimeout(() => setSendResult(null), 8000);
    } else {
      setSendResult({ success: false, message: res.message });
    }
  };

  return (
    <div>
      {/* Exquisite Top Bar with Inner Sub-navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-3 border-b" style={{ borderColor: 'rgba(139,115,85,0.1)' }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 28, color: '#3D2B1F' }}>
            Newsletter Letters Suite
          </h1>
          <p className="font-sans text-xs text-neutral-400">
            {activeSubs.length} active readers &bull; {subscribers.length - activeSubs.length} unsubscribed
          </p>
        </div>

        {/* Outer sub-navigation tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setSubTab('list')}
            className="flex items-center gap-2 px-4 py-2 font-sans text-[10px] uppercase font-bold tracking-wider transition-all duration-200"
            style={{
              backgroundColor: subTab === 'list' ? '#3D2B1F' : 'transparent',
              color: subTab === 'list' ? '#FBF7F0' : '#8B7355',
              borderRadius: 2,
              border: subTab === 'list' ? '1px solid #3D2B1F' : '1px solid rgba(139,115,85,0.2)',
              cursor: 'pointer'
            }}
          >
            <Users size={12} />
            Subscribers List ({subscribers.length})
          </button>
          <button
            onClick={() => setSubTab('bulk')}
            className="flex items-center gap-2 px-4 py-2 font-sans text-[10px] uppercase font-bold tracking-wider transition-all duration-200"
            style={{
              backgroundColor: subTab === 'bulk' ? '#3D2B1F' : 'transparent',
              color: subTab === 'bulk' ? '#FBF7F0' : '#8B7355',
              borderRadius: 2,
              border: subTab === 'bulk' ? '1px solid #3D2B1F' : '1px solid rgba(139,115,85,0.2)',
              cursor: 'pointer'
            }}
          >
            <Mail size={12} />
            Compose Bulk Letter
          </button>
        </div>
      </div>

      {subTab === 'list' ? (
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.2fr] gap-6 items-start animate-fade-in">
          {/* Main list view card */}
          <div className="space-y-4">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Filter email addresses..."
                className="w-full font-sans focus:outline-none bg-white border"
                style={{
                  height: 40,
                  borderColor: 'rgba(139,115,85,0.2)',
                  borderRadius: 2,
                  padding: '0 12px 0 38px',
                  fontSize: 13,
                  color: '#5C4A3A',
                }}
              />
            </div>

            <div className="bg-white rounded-sm border overflow-hidden" style={{ borderColor: 'rgba(139,115,85,0.1)' }}>
              <table className="w-full">
                <thead>
                  <tr className="bg-cream border-b" style={{ borderColor: 'rgba(139,115,85,0.12)' }}>
                    <th className="font-sans text-left px-5 py-3 text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                      READER EMAIL
                    </th>
                    <th className="font-sans text-left px-5 py-3 text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                      DATE ADDED
                    </th>
                    <th className="font-sans text-left px-5 py-3 text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                      STATUS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-5 py-10 text-center font-sans text-xs text-neutral-400">
                        No matching subscriber records in our DB.
                      </td>
                    </tr>
                  ) : (
                    filtered.map(sub => (
                      <tr
                        key={sub.id}
                        className="border-b hover:bg-neutral-50"
                        style={{ borderColor: 'rgba(139,115,85,0.06)' }}
                      >
                        <td className="px-5 py-3 font-mono text-xs font-semibold" style={{ color: '#3D2B1F' }}>
                          {sub.email}
                        </td>
                        <td className="px-5 py-3 font-sans text-[11px] text-neutral-400">
                          {new Date(sub.subscribedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className="font-sans px-2 py-0.5 rounded-full text-[9px] uppercase font-bold"
                            style={{
                              backgroundColor:
                                sub.status === 'active'
                                  ? 'rgba(201,169,110,0.15)'
                                  : 'rgba(160,80,64,0.1)',
                              color: sub.status === 'active' ? '#8B7355' : '#A05040',
                            }}
                          >
                            {sub.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dynamic CSV drag upload sidebar */}
          <div className="space-y-4">
            <div className="bg-cream rounded-sm p-5 border" style={{ borderColor: 'rgba(139,115,85,0.15)' }}>
              <h3 className="font-display text-[15px] mb-2" style={{ color: '#3D2B1F' }}>
                Import Old Subscribers
              </h3>
              <p className="font-sans mb-4 leading-normal text-2xs" style={{ color: '#8B7355' }}>
                Bulk upload emails of previous readers. We safely filter duplicates and populate subscribers instantly!
              </p>

              {csvResult && (
                <div className="bg-[#EEDFCD] border border-[#D9C3A5] text-[#3D2B1F] p-3 text-2xs rounded-sm mb-4 leading-tight">
                  ✨ {csvResult}
                </div>
              )}

              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-sm p-6 text-center cursor-pointer transition-colors ${dragActive ? 'bg-[#EADDC9] border-[#3D2B1F]' : 'border-neutral-300 bg-white hover:bg-neutral-50'}`}
              >
                <Upload size={24} className="mx-auto text-neutral-400 mb-2" />
                <span className="block font-sans font-bold uppercase text-[9px]" style={{ color: '#3D2B1F', letterSpacing: '0.05em' }}>
                  UPLOAD EMAIL SPREADSHEET
                </span>
                <span className="block font-sans text-[10px] text-neutral-400 mt-1">
                  Drag a .csv here or <span className="underline">browse</span>
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={fileSelected}
                  className="hidden"
                />
              </div>

              <div className="border-t pt-3 mt-4" style={{ borderColor: 'rgba(139,115,85,0.1)' }}>
                <span className="block font-sans uppercase text-[8px] text-neutral-400 tracking-wider mb-2">EXPECTED FORMAT SCHEMA</span>
                <div className="font-mono text-[9px] bg-white border p-3 text-neutral-500 rounded-sm leading-relaxed overflow-x-auto whitespace-pre">
                  email,subscribed_at<br />
                  reader1@mail.com,2025-08-12<br />
                  reader2@mail.com,2026-02-01
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Compose & Bulk Email tab */
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 items-start animate-fade-in">
          {/* Editor and live preview card */}
          <div className="space-y-6">
            <form onSubmit={handleSendBulk} className="bg-white rounded-sm p-6 border space-y-4" style={{ borderColor: 'rgba(139,115,85,0.1)' }}>
              <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'rgba(139,115,85,0.06)' }}>
                <Mail size={16} color="#C9A96E" />
                <h3 className="font-display text-[15px]" style={{ color: '#3D2B1F' }}>Compose Custom Bulk Email</h3>
              </div>

              <div>
                <label className="block font-sans text-[9px] uppercase font-bold tracking-wider mb-1.5" style={{ color: '#8B7355' }}>
                  Email Subject Line
                </label>
                <input
                  type="text"
                  value={bulkSubject}
                  onChange={e => setBulkSubject(e.target.value)}
                  placeholder="e.g., A Quiet Letter on surrendering your plans..."
                  className="w-full font-sans focus:outline-none bg-white border px-3"
                  style={{
                    height: 42,
                    borderColor: 'rgba(139,115,85,0.20)',
                    borderRadius: 2,
                    fontSize: 13,
                    color: '#3D2B1F',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = '#C9A96E';
                    e.target.style.boxShadow = '0 0 0 3px rgba(201,169,110,0.1)';
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(139,115,85,0.20)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label className="block font-sans text-[9px] uppercase font-bold tracking-wider mb-1.5" style={{ color: '#8B7355' }}>
                  Email Body Content (Accepts raw text & paragraph breaks)
                </label>
                <textarea
                  value={bulkContent}
                  onChange={e => setBulkContent(e.target.value)}
                  rows={12}
                  placeholder="Dear reader,&#10;&#10;I hope this letter finds you well. I wanted to share some thoughts on surrender..."
                  className="w-full font-body focus:outline-none bg-white border p-4 leading-relaxed"
                  style={{
                    borderColor: 'rgba(139,115,85,0.20)',
                    borderRadius: 2,
                    fontSize: 14,
                    color: '#3D2B1F',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = '#C9A96E';
                    e.target.style.boxShadow = '0 0 0 3px rgba(201,169,110,0.1)';
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(139,115,85,0.20)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {sendResult && (
                <div
                  className="p-4 rounded-sm text-xs leading-normal"
                  style={{
                    backgroundColor: sendResult.success ? 'rgba(201,169,110,0.12)' : 'rgba(160,80,64,0.08)',
                    color: sendResult.success ? '#5C4A3A' : '#A05040',
                    border: sendResult.success ? '1px solid #D9C3A5' : '1px solid rgba(160,80,64,0.15)'
                  }}
                >
                  ✨ {sendResult.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full font-sans uppercase font-bold tracking-wider text-xs transition-all duration-300 hover:opacity-90 active:scale-[0.99]"
                style={{
                  height: 44,
                  backgroundColor: '#3D2B1F',
                  color: '#FBF7F0',
                  borderRadius: 2,
                  border: 'none',
                  cursor: isSending ? 'not-allowed' : 'pointer',
                  opacity: isSending ? 0.7 : 1
                }}
              >
                {isSending ? 'DISPATCHING TO SUBSCRIBERS...' : `SEND BULK NEWSLETTER (To ${activeSubs.length} active readers)`}
              </button>
            </form>

            {/* Immersive interactive Live Preview panel */}
            <div className="bg-[#FBF7F0] border rounded-sm p-5 overflow-hidden max-w-full" style={{ borderColor: '#D9C3A5' }}>
              <span className="block font-sans text-[8px] uppercase font-bold text-neutral-400 tracking-wider mb-3">RECIPIENTS EMAIL INBOX PREVIEW</span>
              
              <div style={{ fontFamily: 'Georgia, serif', backgroundColor: '#FBF7F0', color: '#3D2B1F', padding: '24px 16px', maxWidth: 550, margin: '0 auto', border: '1px solid rgba(139,115,85,0.2)' }}>
                <div style={{ textAlign: 'center', borderBottom: '1.5px solid #3D2B1F', paddingBottom: 12, marginBottom: 18 }}>
                  <h1 style={{ fontSize: 18, margin: 0, fontWeight: 'normal', letterSpacing: '0.04em' }}>Olabisi's Space</h1>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 8, letterSpacing: '0.12em', color: '#C9A96E', margin: '4px 0 0', textTransform: 'uppercase' }}>Thoughts, Faith, and Letters of Becoming</p>
                </div>

                <div>
                  <h2 style={{ fontSize: 16, margin: '10px 0 12px', fontWeight: 'normal', color: '#3D2B1F', lineHeight: 1.3 }}>
                    {bulkSubject || 'Olabisi\'s Space: Your Custom Bulk Email Subject'}
                  </h2>
                  <div style={{ width: 25, height: 1, backgroundColor: '#C9A96E', marginBottom: 15 }}></div>
                  
                  <div 
                    style={{ fontSize: 13, lineHeight: 1.6, color: '#5C4A3A', minHeight: 120, whiteSpace: 'pre-wrap' }}
                    dangerouslySetInnerHTML={{ __html: bulkContent ? bulkContent.replace(/\n/g, '<br />') : 'Type your text in the composer above. Your newsletter layout will update automatically in real-time!' }}
                  />
                </div>

                <div style={{ marginTop: 24, paddingTop: 12, borderTop: '1px solid rgba(139,115,85,0.12)', textAlign: 'center', fontSize: 9, fontFamily: 'sans-serif', color: '#8B7355' }}>
                  <p style={{ margin: '0 0 5px' }}>You are receiving this because you subscribed to letters from Olabisi's Space.</p>
                  <p style={{ margin: 0 }}><u>Unsubscribe</u> &bull; <u>Visit Website</u></p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Campaign Logs History list */}
          <div className="space-y-4">
            <div className="bg-cream rounded-sm p-5 border" style={{ borderColor: 'rgba(139,115,85,0.15)' }}>
              <h3 className="font-display text-[15px] mb-3" style={{ color: '#3D2B1F' }}>
                Bulk Sent Logs ({campaigns.length})
              </h3>
              
              {campaigns.length === 0 ? (
                <p className="font-sans text-xs text-neutral-400">
                  No previous custom bulk newsletters have been dispatched matching this DB.
                </p>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  {campaigns.map((camp: any) => (
                    <div 
                      key={camp.id} 
                      onClick={() => setViewingCampaign(camp)}
                      className="bg-white border rounded-sm p-4 hover:border-[#C9A96E] cursor-pointer transition-colors"
                      style={{ borderColor: 'rgba(139,115,85,0.1)' }}
                    >
                      <h4 className="font-sans font-semibold text-xs text-neutral-800 line-clamp-1 mb-1">
                        {camp.subject}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] text-neutral-400">
                        <span>{new Date(camp.sentAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                        <span className="font-bold text-[#8B7355]">{camp.recipientCount} readers</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 mt-2">
                        <span 
                          className="text-[8px] uppercase font-mono font-bold px-1.5 py-0.5 rounded-sm"
                          style={{
                            backgroundColor: camp.status === 'sent' ? 'rgba(201,169,110,0.15)' : 'rgba(160,80,64,0.08)',
                            color: camp.status === 'sent' ? '#8B7355' : '#A05040'
                          }}
                        >
                          {camp.status} {camp.isMock && '(MOCKED)'}
                        </span>
                        <span className="text-[9px] text-neutral-400 capitalize hover:underline ml-auto flex items-center gap-0.5">
                          Click to view &rarr;
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Campaign Viewer Modal Overlay */}
      {viewingCampaign && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in" onClick={() => setViewingCampaign(null)}>
          <div 
            className="bg-white rounded-sm w-full max-w-2xl border flex flex-col max-h-[85vh]" 
            style={{ borderColor: '#D9C3A5', boxShadow: '0 4px 24px rgba(61,43,31,0.15)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="p-5 border-b flex justify-between items-center" style={{ borderColor: 'rgba(139,115,85,0.1)' }}>
              <div>
                <span className="text-[9px] uppercase font-sans font-bold tracking-wider text-[#8B7355]">Bulk Campaign Sent Record</span>
                <h3 className="font-display text-lg text-[#3D2B1F]">{viewingCampaign.subject}</h3>
              </div>
              <button 
                onClick={() => setViewingCampaign(null)}
                className="hover:scale-105 transition-transform"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
              >
                <X size={18} color="#8B7355" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 bg-cream/30">
              <div className="flex justify-between text-2xs font-mono text-neutral-400 mb-4 border-b pb-2" style={{ borderColor: 'rgba(139,115,85,0.06)' }}>
                <span>Dispatched: {new Date(viewingCampaign.sentAt).toLocaleString()}</span>
                <span>Recipients: {viewingCampaign.recipientCount} active readers</span>
              </div>
              
              <div className="bg-white p-6 border rounded-sm" style={{ borderColor: 'rgba(139,115,85,0.08)' }}>
                <div 
                  className="font-body text-sm leading-relaxed text-[#3D2B1F] whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: viewingCampaign.content }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Analytics Dashboard Tab ---------- */
function AnalyticsTab({
  analytics,
  totalViews,
  subscriberCount,
  postCount
}: {
  analytics: useBlogReturn['analytics'];
  totalViews: number;
  subscriberCount: number;
  postCount: number;
}) {
  const chartData = (analytics.viewsByMonth && analytics.viewsByMonth.length > 0)
    ? analytics.viewsByMonth
    : [
        { label: 'Jan', views: 0 },
        { label: 'Feb', views: 0 },
        { label: 'Mar', views: 0 },
        { label: 'Apr', views: 0 },
        { label: 'May', views: 0 },
      ];

  const maxViews = Math.max(...chartData.map(d => d.views), 1);

  // Standard country alpha 2 decoder
  const countryNames: Record<string, string> = {
    NG: 'Nigeria 🇳🇬',
    US: 'United States 🇺🇸',
    GB: 'United Kingdom 🇬🇧',
    CA: 'Canada 🇨🇦',
    GH: 'Ghana 🇬🇭',
    DE: 'Germany 🇩🇪',
    ZA: 'South Africa 🇿🇦'
  };

  const topDemographics = (analytics.geoData && analytics.geoData.length > 0)
    ? analytics.geoData
    : [];

  const maxGeoCount = Math.max(...topDemographics.map(g => g.count), 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b pb-4 mb-4" style={{ borderColor: 'rgba(139,115,85,0.12)' }}>
        <BarChart3 className="text-soft-gold" style={{ color: '#C9A96E' }} />
        <div>
          <h1 className="font-display" style={{ fontSize: 28, color: '#3D2B1F' }}>
            Impressions & Geographics
          </h1>
          <p className="font-sans text-xs text-neutral-400">
            Real visitor tracks computed from secure request proxy headers.
          </p>
        </div>
      </div>

      {/* Grid of charts and bento lists */}
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-6">
        {/* Dynamic Impression Chart views */}
        <div
          className="bg-white rounded-sm p-6 flex flex-col justify-between"
          style={{ boxShadow: '0 2px 12px rgba(61,43,31,0.04)' }}
        >
          <div>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={16} color="#8B7355" />
              <h3
                className="font-sans uppercase"
                style={{ fontSize: 10, letterSpacing: '0.12em', color: '#8B7355' }}
              >
                SITE READ IMPRESSIONS BY MONTH
              </h3>
            </div>
            
            <div className="flex items-end gap-3 sm:gap-4 justify-between" style={{ height: 200 }}>
              {chartData.map(d => (
                <div key={d.label} className="flex-1 flex flex-col items-center gap-2 group">
                  {/* Tooltip value */}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity font-mono text-[9px] bg-[#3D2B1F] text-white px-1.5 py-0.5 rounded-sm absolute -translate-y-20">
                    {d.views}
                  </span>
                  
                  <div
                    className="w-full rounded-sm transition-all duration-700 hover:scale-x-105 cursor-pointer"
                    style={{
                      height: `${(d.views / maxViews) * 160}px`,
                      backgroundColor: '#C9A96E',
                      minHeight: 16,
                    }}
                  />
                  <span
                    className="font-sans uppercase"
                    style={{ fontSize: 10, color: '#8B7355' }}
                  >
                    {d.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reader Geographic location metrics */}
        <div
          className="bg-white rounded-sm p-6"
          style={{ boxShadow: '0 2px 12px rgba(61,43,31,0.04)' }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Globe size={16} color="#8B7355" />
            <h3
              className="font-sans uppercase"
              style={{ fontSize: 10, letterSpacing: '0.12em', color: '#8B7355' }}
            >
              TOP VISITORS GEOGRAPHY
            </h3>
          </div>

          <div className="space-y-4">
            {topDemographics.slice(0, 5).map(geo => (
              <div key={geo.country} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-sans font-medium text-neutral-800">
                    {countryNames[geo.country] || geo.country}
                  </span>
                  <span className="font-sans text-neutral-400 font-semibold">
                    {geo.count.toLocaleString()} visits
                  </span>
                </div>
                {/* Visual bar container */}
                <div className="w-full bg-cream h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(geo.count / maxGeoCount) * 100}%`,
                      backgroundColor: '#3D2B1F'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pages statistics tables */}
      <div
        className="bg-white rounded-sm p-6 mt-4"
        style={{ boxShadow: '0 2px 12px rgba(61,43,31,0.04)' }}
      >
        <h3
          className="font-sans uppercase mb-4 text-neutral-500 font-bold"
          style={{ fontSize: 10, letterSpacing: '0.12em' }}
        >
          ESSAYS INDIVIDUAL READ COUNTS
        </h3>
        <div className="space-y-3.5">
          {analytics.topPosts && analytics.topPosts.length > 0 ? (
            analytics.topPosts.map((post, i) => (
              <div
                key={post.title}
                className="flex items-center gap-4 border-b pb-3.5 last:border-b-0 last:pb-0"
                style={{ borderColor: 'rgba(139,115,85,0.06)' }}
              >
                <span
                  className="font-display font-semibold"
                  style={{ fontSize: 16, color: '#C9A96E', minWidth: 20 }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-display truncate font-medium text-[14px]" style={{ color: '#3D2B1F' }}>
                    {post.title}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Eye size={13} className="text-neutral-400" />
                  <span className="font-sans font-semibold text-xs" style={{ color: '#8B7355' }}>
                    {post.views.toLocaleString()} impressions
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="font-sans text-xs text-neutral-400">Loading dynamic impressions table...</p>
          )}
        </div>
      </div>
    </div>
  );
}
