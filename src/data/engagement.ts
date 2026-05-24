export interface Comment {
  id: string;
  postId: string;
  name: string;
  text: string;
  date: string;
}

export interface PostLikes {
  postId: string;
  count: number;
  likedBy: string[]; // store anonymous session IDs
}

const COMMENTS_KEY = 'olabisi_comments';
const LIKES_KEY = 'olabisi_likes';
const SESSION_ID_KEY = 'olabisi_session_id';

function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_ID_KEY, id);
  }
  return id;
}

function getStoredComments(): Comment[] {
  try {
    const data = localStorage.getItem(COMMENTS_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return [];
}

function storeComments(comments: Comment[]) {
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
}

function getStoredLikes(): Record<string, PostLikes> {
  try {
    const data = localStorage.getItem(LIKES_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return {};
}

function storeLikes(likes: Record<string, PostLikes>) {
  localStorage.setItem(LIKES_KEY, JSON.stringify(likes));
}

// Comments
export function getCommentsForPost(postId: string): Comment[] {
  return getStoredComments()
    .filter(c => c.postId === postId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function addComment(postId: string, name: string, text: string): Comment {
  const comments = getStoredComments();
  const newComment: Comment = {
    id: crypto.randomUUID(),
    postId,
    name: name.trim() || 'Anonymous',
    text: text.trim(),
    date: new Date().toISOString(),
  };
  comments.push(newComment);
  storeComments(comments);
  return newComment;
}

// Likes
export function getLikeCount(postId: string): number {
  const likes = getStoredLikes();
  return likes[postId]?.count || 0;
}

export function hasUserLiked(postId: string): boolean {
  const sessionId = getSessionId();
  const likes = getStoredLikes();
  return likes[postId]?.likedBy?.includes(sessionId) || false;
}

export function toggleLike(postId: string): { liked: boolean; count: number } {
  const sessionId = getSessionId();
  const likes = getStoredLikes();

  if (!likes[postId]) {
    likes[postId] = { postId, count: 0, likedBy: [] };
  }

  const postLikes = likes[postId];
  const alreadyLiked = postLikes.likedBy.includes(sessionId);

  if (alreadyLiked) {
    postLikes.likedBy = postLikes.likedBy.filter(id => id !== sessionId);
    postLikes.count = Math.max(0, postLikes.count - 1);
  } else {
    postLikes.likedBy.push(sessionId);
    postLikes.count += 1;
  }

  storeLikes(likes);
  return { liked: !alreadyLiked, count: postLikes.count };
}
