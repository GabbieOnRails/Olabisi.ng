export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'active' | 'unsubscribed';
}

const STORAGE_KEY = 'olabisi_subscribers';

function getStoredSubscribers(): Subscriber[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return [];
}

function storeSubscribers(subs: Subscriber[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
}

export function addSubscriber(email: string): { success: boolean; message: string } {
  const subscribers = getStoredSubscribers();
  
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: 'Please enter a valid email address.' };
  }
  
  const exists = subscribers.find(
    s => s.email.toLowerCase() === email.toLowerCase() && s.status === 'active'
  );
  
  if (exists) {
    return { success: false, message: 'This email is already subscribed.' };
  }
  
  const unsubscribed = subscribers.find(
    s => s.email.toLowerCase() === email.toLowerCase() && s.status === 'unsubscribed'
  );
  
  if (unsubscribed) {
    unsubscribed.status = 'active';
    storeSubscribers(subscribers);
    return { success: true, message: 'Welcome back! You are re-subscribed.' };
  }
  
  subscribers.push({
    id: crypto.randomUUID(),
    email,
    subscribedAt: new Date().toISOString(),
    status: 'active',
  });
  
  storeSubscribers(subscribers);
  return { success: true, message: 'You are subscribed. Welcome to the space.' };
}

export function getSubscriberCount(): number {
  return getStoredSubscribers().filter(s => s.status === 'active').length;
}

export function getAllSubscribers(): Subscriber[] {
  return getStoredSubscribers();
}

export function unsubscribe(email: string): boolean {
  const subscribers = getStoredSubscribers();
  const sub = subscribers.find(s => s.email.toLowerCase() === email.toLowerCase());
  if (sub) {
    sub.status = 'unsubscribed';
    storeSubscribers(subscribers);
    return true;
  }
  return false;
}
