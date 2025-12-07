import { Link } from 'react-router-dom';
import { Star, Plus, Check } from 'lucide-react';
import { Movie } from '../data/mockData';
import { useWatchlist } from '../context/WatchlistContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { SignInModal } from './SignInModal';

interface MovieGridProps {
  movies: Movie[];
}

export function MovieGrid({ movies }: MovieGridProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { user } = useAuth();
  const [showSignIn, setShowSignIn] = useState(false);

  const handleWatchlistToggle = (e: React.MouseEvent, movie: Movie) => {
    e.preventDefault();
    
    if (!user) {
      setShowSignIn(true);
      return;
    }

    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {movies.map((movie) => {
          const inWatchlist = isInWatchlist(movie.id);
          
          return (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <button
                      onClick={(e) => handleWatchlistToggle(e, movie)}
                      className={`w-full py-2 rounded flex items-center justify-center gap-2 transition ${
                        inWatchlist
                          ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                          : 'bg-yellow-400 text-black hover:bg-yellow-500'
                      }`}
                    >
                      {inWatchlist ? <Check size={16} /> : <Plus size={16} />}
                      <span>{inWatchlist ? 'In Watchlist' : 'Watchlist'}</span>
                    </button>
                  </div>
                </div>
                <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded text-sm flex items-center gap-1">
                  <Star size={12} className="text-yellow-400" fill="currentColor" />
                  <span>{movie.rating}</span>
                </div>
              </div>
              <div className="mt-2">
                <h3 className="text-sm line-clamp-1 group-hover:text-yellow-400 transition">
                  {movie.title}
                </h3>
                <p className="text-xs text-gray-400">{movie.year}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
}