import { Link } from 'react-router-dom';
import { Calendar, Plus } from 'lucide-react';
import { Movie } from '../data/mockData';

interface ComingSoonProps {
  movies: Movie[];
}

export function ComingSoon({ movies }: ComingSoonProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-yellow-400">Coming Soon to Theaters</h2>
        <button className="text-yellow-400 hover:underline">See all</button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {movies.map((movie) => (
          <div key={movie.id} className="flex-shrink-0 w-72 bg-[#1a1a1a] rounded-lg overflow-hidden">
            <Link to={`/movie/${movie.id}`}>
              <img
                src={movie.backdrop}
                alt={movie.title}
                className="w-full h-40 object-cover hover:opacity-80 transition"
              />
            </Link>
            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <Calendar size={14} />
                <span>{movie.releaseDate}</span>
              </div>
              <Link to={`/movie/${movie.id}`} className="hover:text-yellow-400 transition">
                <h3 className="mb-2">{movie.title}</h3>
              </Link>
              <p className="text-sm text-gray-400 line-clamp-2 mb-3">{movie.description}</p>
              <button className="w-full bg-white/10 hover:bg-white/20 py-2 rounded flex items-center justify-center gap-2 transition">
                <Plus size={16} />
                <span>Add to Watchlist</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
