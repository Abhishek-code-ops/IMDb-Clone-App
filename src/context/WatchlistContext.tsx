import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Movie } from '../data/mockData';

interface WatchlistContextType {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: string) => void;
  isInWatchlist: (movieId: string) => boolean;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    // Load watchlist from localStorage on mount
    const storedWatchlist = localStorage.getItem('nexus_watchlist');
    if (storedWatchlist) {
      setWatchlist(JSON.parse(storedWatchlist));
    }
  }, []);

  const addToWatchlist = (movie: Movie) => {
    const newWatchlist = [...watchlist, movie];
    setWatchlist(newWatchlist);
    localStorage.setItem('nexus_watchlist', JSON.stringify(newWatchlist));
  };

  const removeFromWatchlist = (movieId: string) => {
    const newWatchlist = watchlist.filter((m) => m.id !== movieId);
    setWatchlist(newWatchlist);
    localStorage.setItem('nexus_watchlist', JSON.stringify(newWatchlist));
  };

  const isInWatchlist = (movieId: string) => {
    return watchlist.some((m) => m.id === movieId);
  };

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
}
