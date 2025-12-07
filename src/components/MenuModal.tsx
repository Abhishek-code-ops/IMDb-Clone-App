import { X, Film, Tv, Star, TrendingUp, Clock, Award, Compass, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuModal({ isOpen, onClose }: MenuModalProps) {
  if (!isOpen) return null;

  const menuSections = [
    {
      title: 'Browse',
      items: [
        { icon: Film, label: 'Movies', path: '/', badge: 'Hot' },
        { icon: Tv, label: 'TV Shows', path: '/' },
        { icon: Star, label: 'Celebrities', path: '/' },
        { icon: Award, label: 'Awards & Events', path: '/' },
      ],
    },
    {
      title: 'Discover',
      items: [
        { icon: TrendingUp, label: 'Trending', path: '/' },
        { icon: Clock, label: 'Coming Soon', path: '/' },
        { icon: Calendar, label: 'In Theaters', path: '/' },
        { icon: Compass, label: 'Explore by Genre', path: '/' },
      ],
    },
    {
      title: 'Community',
      items: [
        { icon: Users, label: 'Top Contributors', path: '/' },
        { icon: Star, label: 'User Reviews', path: '/' },
      ],
    },
  ];

  const genres = [
    'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
    'Documentary', 'Drama', 'Family', 'Fantasy', 'Film Noir', 'History',
    'Horror', 'Music', 'Musical', 'Mystery', 'Romance', 'Sci-Fi',
    'Sport', 'Thriller', 'War', 'Western',
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="relative w-full max-w-md bg-[#1a1a1a] shadow-2xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#121212] border-b border-gray-800 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 text-black px-2 py-1 rounded">
              <span className="font-bold">NEXUS</span>
            </div>
            <span className="text-gray-400">Menu</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu Content */}
        <div className="p-6 space-y-8">
          {menuSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-yellow-400 mb-3">{section.title}</h3>
              <div className="space-y-1">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={itemIndex}
                      to={item.path}
                      onClick={onClose}
                      className="flex items-center gap-3 px-3 py-2.5 rounded hover:bg-white/5 transition group"
                    >
                      <Icon size={20} className="text-gray-400 group-hover:text-yellow-400 transition" />
                      <span className="flex-1 group-hover:text-yellow-400 transition">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Genres */}
          <div>
            <h3 className="text-yellow-400 mb-3">Browse by Genre</h3>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre, index) => (
                <Link
                  key={index}
                  to="/"
                  onClick={onClose}
                  className="px-3 py-1.5 bg-white/5 rounded-full text-sm hover:bg-yellow-400 hover:text-black transition"
                >
                  {genre}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-yellow-400 mb-3">More</h3>
            <div className="space-y-1">
              {['Help Center', 'Press Room', 'Advertising', 'Jobs', 'API', 'Conditions of Use', 'Privacy Policy'].map(
                (link, index) => (
                  <a
                    key={index}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                    }}
                    className="block px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded transition"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
