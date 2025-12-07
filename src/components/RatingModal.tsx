import { X, Star } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  movieTitle: string;
  onRate: (rating: number) => void;
}

export function RatingModal({ isOpen, onClose, movieTitle, onRate }: RatingModalProps) {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const { user } = useAuth();

  if (!isOpen) return null;

  const handleRate = () => {
    if (selectedRating > 0) {
      onRate(selectedRating);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#1a1a1a] rounded-lg shadow-2xl border border-gray-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl mb-2">Rate This Movie</h2>
            <p className="text-gray-400">{movieTitle}</p>
          </div>

          {user ? (
            <>
              <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
                  <button
                    key={rating}
                    onMouseEnter={() => setHoveredRating(rating)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setSelectedRating(rating)}
                    className="group relative"
                  >
                    <Star
                      size={32}
                      className={`transition ${
                        rating <= (hoveredRating || selectedRating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                    <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition">
                      {rating}
                    </span>
                  </button>
                ))}
              </div>

              <div className="text-center mb-6 h-8">
                {selectedRating > 0 && (
                  <p className="text-xl">
                    Your Rating: <span className="text-yellow-400">{selectedRating}/10</span>
                  </p>
                )}
              </div>

              <button
                onClick={handleRate}
                disabled={selectedRating === 0}
                className="w-full bg-yellow-400 text-black py-3 rounded hover:bg-yellow-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Rating
              </button>
            </>
          ) : (
            <div className="text-center">
              <p className="text-gray-400 mb-4">Sign in to rate this movie</p>
              <button
                onClick={onClose}
                className="bg-yellow-400 text-black px-6 py-2 rounded hover:bg-yellow-500 transition"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
