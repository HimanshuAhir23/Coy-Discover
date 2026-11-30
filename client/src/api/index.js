const API_BASE = '/api';

export async function fetchFeed() {
  const res = await fetch(`${API_BASE}/feed`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Failed to load profiles' }));
    throw new Error(err.message || 'Failed to load profiles');
  }
  return res.json();
}

export async function sendSwipe(profileId, action) {
  const res = await fetch(`${API_BASE}/swipe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profileId, action }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Failed to record swipe' }));
    throw new Error(err.message || 'Failed to record swipe');
  }
  return res.json();
}

export async function fetchMatches() {
  const res = await fetch(`${API_BASE}/matches`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Failed to load matches' }));
    throw new Error(err.message || 'Failed to load matches');
  }
  return res.json();
}
