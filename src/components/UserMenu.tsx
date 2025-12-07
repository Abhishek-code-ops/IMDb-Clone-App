import { useState, useRef, useEffect } from 'react';
import { User, LogOut, Crown, Settings, BookmarkCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface UserMenuProps {
  onOpenPro: () => void;
}

export function UserMenu({ onOpenPro }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSignOut = () => {
    signOut();
    setIsOpen(false);
    navigate('/');
  };

  const handleWatchlist = () => {
    setIsOpen(false);
    navigate('/watchlist');
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:text-yellow-400 transition"
      >
        <div className="relative">
          <User size={20} />
          {user?.isPro && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-[#121212]" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-[#1a1a1a] border border-gray-800 rounded-lg shadow-2xl overflow-hidden z-50">
          {/* User Info */}
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-black font-bold text-lg">
                  {user?.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="truncate">{user?.name}</p>
                  {user?.isPro && (
                    <Crown size={14} className="text-yellow-400 flex-shrink-0" />
                  )}
                </div>
                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                {user?.isPro && (
                  <span className="inline-block mt-1 text-xs bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded">
                    Pro Member
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={handleWatchlist}
              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition"
            >
              <BookmarkCheck size={18} />
              <span>My Watchlist</span>
            </button>

            {!user?.isPro && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenPro();
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition text-yellow-400"
              >
                <Crown size={18} />
                <span>Upgrade to Pro</span>
              </button>
            )}

            <button className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition">
              <Settings size={18} />
              <span>Settings</span>
            </button>
          </div>

          {/* Sign Out */}
          <div className="border-t border-gray-800">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition text-red-400"
            >
              <LogOut size={18} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
