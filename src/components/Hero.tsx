import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Info, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { mockMovies } from '../data/mockData';
import { useWatchlist } from '../context/WatchlistContext';
import { useAuth } from '../context/AuthContext';
import { SignInModal } from './SignInModal';
import { TrailerModal } from './TrailerModal';

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const heroMovies = mockMovies.slice(0, 5);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { user } = useAuth();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroMovies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroMovies.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroMovies.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroMovies.length) % heroMovies.length);
  };

  const movie = heroMovies[currentSlide];
  const inWatchlist = isInWatchlist(movie.id);

  const handleWatchlistToggle = () => {
    if (!user) {
      setShowSignIn(true);
      return;
    }

    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <>
      <div className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-yellow-400 text-black px-2 py-0.5 text-sm">NEXUS ORIGINAL</span>
              <span className="text-gray-300">NEW EPISODE</span>
            </div>
            
            <h1 className="text-5xl">{movie.title}</h1>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">★</span>
                <span>{movie.rating}</span>
              </div>
              <span>{movie.year}</span>
              <span className="border border-gray-500 px-2">{movie.rated}</span>
              <span>{movie.runtime}</span>
            </div>
            
            <p className="text-gray-300">{movie.description}</p>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowTrailer(true)}
                className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-2.5 rounded hover:bg-yellow-500 transition"
              >
                <Play size={20} fill="black" />
                <span>Watch Trailer</span>
              </button>
              <button
                onClick={handleWatchlistToggle}
                className={`flex items-center gap-2 backdrop-blur px-6 py-2.5 rounded transition ${
                  inWatchlist
                    ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {inWatchlist ? <Check size={20} /> : <Plus size={20} />}
                <span>{inWatchlist ? 'In Watchlist' : 'Watchlist'}</span>
              </button>
              <Link
                to={`/movie/${movie.id}`}
                className="flex items-center gap-2 bg-white/10 backdrop-blur px-6 py-2.5 rounded hover:bg-white/20 transition"
              >
                <Info size={20} />
                <span>More Info</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 rounded-full transition"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 rounded-full transition"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {heroMovies.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition ${
                index === currentSlide ? 'bg-yellow-400' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      <TrailerModal
        isOpen={showTrailer}
        onClose={() => setShowTrailer(false)}
        movie={movie}
      />
    </>
  );
}