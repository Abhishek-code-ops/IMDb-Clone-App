import { useWatchlist } from '../context/WatchlistContext';
import { MovieGrid } from './MovieGrid';
import { Link } from 'react-router-dom';

export function WatchlistPage() {
  const { watchlist } = useWatchlist();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Your Watchlist</h1>
        <p className="text-gray-400">{watchlist.length} titles</p>
      </div>

      {watchlist.length > 0 ? (
        <MovieGrid movies={watchlist} />
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-400">Your watchlist is empty</p>
          <p className="text-gray-500 mt-2 mb-6">Add movies and shows to keep track of what you want to watch</p>
          <Link
            to="/"
            className="inline-block bg-yellow-400 text-black px-6 py-3 rounded hover:bg-yellow-500 transition"
          >
            Browse Movies
          </Link>
        </div>
      )}
    </div>
  );
}