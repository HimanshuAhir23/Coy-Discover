import { useState, useEffect, useCallback } from 'react';
import { fetchFeed, sendSwipe } from '../api';

export default function useFeed() {
  const [profiles, setProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [matchResult, setMatchResult] = useState(null);
  const [swiping, setSwiping] = useState(false);

  const loadFeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchFeed();
      setProfiles(data.profiles || []);
      setCurrentIndex(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const handleSwipe = useCallback(async (action) => {
    if (swiping || currentIndex >= profiles.length) return null;

    const profile = profiles[currentIndex];
    setSwiping(true);

    try {
      const result = await sendSwipe(profile.id, action);

      if (result.match && result.matchedProfile) {
        setMatchResult(result.matchedProfile);
      }

      setCurrentIndex((prev) => prev + 1);
      return result;
    } catch (err) {
      // If duplicate (409), just move to next
      if (err.message.includes('already swiped')) {
        setCurrentIndex((prev) => prev + 1);
        return null;
      }
      setError(err.message);
      return null;
    } finally {
      setSwiping(false);
    }
  }, [swiping, currentIndex, profiles]);

  const dismissMatch = useCallback(() => {
    setMatchResult(null);
  }, []);

  const currentProfile = profiles[currentIndex] || null;
  const remaining = Math.max(0, profiles.length - currentIndex);
  const isEmpty = !loading && currentIndex >= profiles.length;

  return {
    currentProfile,
    remaining,
    loading,
    error,
    isEmpty,
    swiping,
    matchResult,
    handleSwipe,
    dismissMatch,
    reload: loadFeed,
  };
}
