import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Plus, Share2, Play, ThumbsUp, ChevronRight, Check } from 'lucide-react';
import { mockMovies, mockReviews } from '../data/mockData';
import { useWatchlist } from '../context/WatchlistContext';
import { useAuth } from '../context/AuthContext';
import { TrailerModal } from './TrailerModal';
import { RatingModal } from './RatingModal';
import { SignInModal } from './SignInModal';

export function MovieDetail() {
  const { id } = useParams();
  const movie = mockMovies.find((m) => m.id === id) || mockMovies[0];
  const { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { user } = useAuth();
  const [showTrailer, setShowTrailer] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [userRating, setUserRating] = useState<number | null>(null);

  const relatedMovies = mockMovies.filter((m) => m.id !== movie.id).slice(0, 6);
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

  const handleRateClick = () => {
    if (!user) {
      setShowSignIn(true);
      return;
    }
    setShowRating(true);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: movie.title,
          text: movie.description,
          url: url,
        });
      } catch (err) {
        // Fallback to clipboard
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
      }
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[500px]">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 flex items-end pb-12">
          <div className="flex gap-6 w-full">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-48 rounded-lg shadow-2xl"
            />
            <div className="flex-1 space-y-4">
              <h1 className="text-4xl">{movie.title}</h1>
              
              <div className="flex items-center gap-4 text-sm">
                <span>{movie.year}</span>
                <span className="border border-gray-500 px-2">{movie.rated}</span>
                <span>{movie.runtime}</span>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="flex items-center gap-2 text-2xl mb-1">
                    <Star className="text-yellow-400" fill="currentColor" />
                    <span>{movie.rating}</span>
                  </div>
                  <p className="text-xs text-gray-400">Nexus Rating</p>
                </div>
                
                <button
                  onClick={handleRateClick}
                  className="text-center hover:text-yellow-400 transition"
                >
                  <div className="text-xl mb-1">
                    {userRating ? (
                      <div className="flex items-center gap-1">
                        <Star size={24} className="text-yellow-400" fill="currentColor" />
                        <span className="text-sm">{userRating}</span>
                      </div>
                    ) : (
                      <Star size={24} />
                    )}
                  </div>
                  <p className="text-xs">{userRating ? 'Your Rating' : 'Rate'}</p>
                </button>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowTrailer(true)}
                  className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-2.5 rounded hover:bg-yellow-500 transition"
                >
                  <Play size={20} fill="black" />
                  <span>Watch Trailer</span>
                </button>
                <button
                  onClick={handleWatchlistToggle}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded transition ${
                    inWatchlist
                      ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {inWatchlist ? <Check size={20} /> : <Plus size={20} />}
                  <span>{inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="bg-white/10 hover:bg-white/20 p-2.5 rounded transition"
                >
                  <Share2 size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Description & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl mb-3">Storyline</h2>
              <p className="text-gray-300 leading-relaxed">{movie.description}</p>
            </div>

            <div>
              <h3 className="mb-2">Director</h3>
              <p className="text-yellow-400 hover:underline cursor-pointer">{movie.director}</p>
            </div>

            <div>
              <h3 className="mb-2">Stars</h3>
              <div className="flex flex-wrap gap-2">
                {movie.stars.map((star, index) => (
                  <span key={index} className="text-yellow-400 hover:underline cursor-pointer">
                    {star}
                    {index < movie.stars.length - 1 && ', '}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre, index) => (
                  <span
                    key={index}
                    className="bg-white/10 px-3 py-1 rounded-full text-sm hover:bg-white/20 cursor-pointer transition"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#1a1a1a] p-4 rounded-lg">
              <h3 className="mb-3">Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Release date</span>
                  <span>{movie.releaseDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Country</span>
                  <span>USA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Language</span>
                  <span>English</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Budget</span>
                  <span>$150M</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">User Reviews</h2>
            <button
              onClick={() => user ? null : setShowSignIn(true)}
              className="text-yellow-400 hover:underline"
            >
              Write a review
            </button>
          </div>
          <div className="space-y-4">
            {mockReviews.slice(0, 3).map((review) => (
              <div key={review.id} className="bg-[#1a1a1a] p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400" fill="currentColor" />
                      <span>{review.rating}/10</span>
                    </div>
                    <span className="text-gray-400">·</span>
                    <span>{review.author}</span>
                  </div>
                  <span className="text-sm text-gray-400">{review.date}</span>
                </div>
                <h4 className="mb-2">{review.title}</h4>
                <p className="text-gray-300 text-sm">{review.content}</p>
                <div className="flex items-center gap-4 mt-3">
                  <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition">
                    <ThumbsUp size={14} />
                    <span>Helpful ({review.helpful})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* More Like This */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">More Like This</h2>
            <button className="text-yellow-400 hover:underline flex items-center gap-1">
              <span>See all</span>
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {relatedMovies.map((movie) => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="group"
              >
                <div className="relative overflow-hidden rounded-lg mb-2">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded text-sm flex items-center gap-1">
                    <Star size={12} className="text-yellow-400" fill="currentColor" />
                    <span>{movie.rating}</span>
                  </div>
                </div>
                <h3 className="text-sm line-clamp-1 group-hover:text-yellow-400 transition">
                  {movie.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <TrailerModal
        isOpen={showTrailer}
        onClose={() => setShowTrailer(false)}
        movie={movie}
      />
      <RatingModal
        isOpen={showRating}
        onClose={() => setShowRating(false)}
        movieTitle={movie.title}
        onRate={(rating) => setUserRating(rating)}
      />
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </div>
  );
}