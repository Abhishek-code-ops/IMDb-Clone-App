import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, Bookmark, Crown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SignInModal } from './SignInModal';
import { ProModal } from './ProModal';
import { UserMenu } from './UserMenu';
import { MenuModal } from './MenuModal';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showPro, setShowPro] = useState(false);
  const [showMainMenu, setShowMainMenu] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      <header className="bg-[#121212] border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-yellow-400 text-black px-2 py-1 rounded">
                <span className="font-bold">NEXUS</span>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setShowMainMenu(true)}
                className="flex items-center gap-1 hover:text-yellow-400 transition"
              >
                <Menu size={18} />
                <span>Menu</span>
              </button>
              <Link to="/" className="hover:text-yellow-400 transition">
                Movies
              </Link>
              <Link to="/" className="hover:text-yellow-400 transition">
                TV Shows
              </Link>
              <Link to="/" className="hover:text-yellow-400 transition">
                Celebrities
              </Link>
              <Link to="/" className="hover:text-yellow-400 transition">
                Watch
              </Link>
            </nav>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Nexus"
                  className="w-full bg-white text-black pl-10 pr-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
            </form>

            {/* User Actions */}
            <div className="flex items-center gap-4">
              <Link to="/watchlist" className="hover:text-yellow-400 transition">
                <Bookmark size={20} />
              </Link>
              
              {user ? (
                <>
                  <UserMenu onOpenPro={() => setShowPro(true)} />
                  {!user.isPro && (
                    <button
                      onClick={() => setShowPro(true)}
                      className="flex items-center gap-1 bg-yellow-400 text-black px-4 py-1.5 rounded hover:bg-yellow-500 transition"
                    >
                      <Crown size={16} />
                      <span>Pro</span>
                    </button>
                  )}
                  {user.isPro && (
                    <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-1.5 rounded">
                      <Crown size={16} />
                      <span>Pro</span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <button
                    onClick={() => setShowSignIn(true)}
                    className="hover:text-yellow-400 transition"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setShowPro(true)}
                    className="flex items-center gap-1 bg-yellow-400 text-black px-4 py-1.5 rounded hover:bg-yellow-500 transition"
                  >
                    <Crown size={16} />
                    <span>Pro</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Modals */}
      <MenuModal isOpen={showMainMenu} onClose={() => setShowMainMenu(false)} />
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      <ProModal isOpen={showPro} onClose={() => setShowPro(false)} />
    </>
  );
}