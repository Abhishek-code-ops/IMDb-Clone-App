import { Link } from 'react-router-dom';
import { Star, Play } from 'lucide-react';
import { Movie } from '../data/mockData';

interface TopPicksProps {
  movies: Movie[];
}

export function TopPicks({ movies }: TopPicksProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-yellow-400">Top Picks For You</h2>
        <button className="text-yellow-400 hover:underline">See all</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {movies.slice(0, 3).map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="group relative overflow-hidden rounded-lg bg-[#1a1a1a] hover:bg-[#222] transition"
          >
            <div className="relative">
              <img
                src={movie.backdrop}
                alt={movie.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <div className="bg-yellow-400/90 rounded-full p-4">
                  <Play size={24} className="text-black" fill="black" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <span>{movie.rating}</span>
                </div>
                <span className="text-gray-400">·</span>
                <span className="text-sm text-gray-400">{movie.year}</span>
              </div>
              <h3 className="mb-2 group-hover:text-yellow-400 transition">{movie.title}</h3>
              <p className="text-sm text-gray-400 line-clamp-2">{movie.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
