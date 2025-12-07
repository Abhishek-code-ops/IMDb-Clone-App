import { X, Check, Crown, Zap, Star, Film } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProModal({ isOpen, onClose }: ProModalProps) {
  const { user, upgradeToPro } = useAuth();

  if (!isOpen) return null;

  const handleUpgrade = () => {
    upgradeToPro();
    onClose();
  };

  const features = [
    {
      icon: Star,
      title: 'Ad-Free Experience',
      description: 'Browse without interruptions or advertisements',
    },
    {
      icon: Film,
      title: 'Advanced Filters',
      description: 'Powerful search and filtering tools for finding content',
    },
    {
      icon: Zap,
      title: 'Early Access',
      description: 'Get early access to new features and content',
    },
    {
      icon: Crown,
      title: 'Exclusive Badges',
      description: 'Show off your Pro status with special badges',
    },
  ];

  if (user?.isPro) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
        <div className="relative w-full max-w-md bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg shadow-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-black hover:text-gray-800 transition"
          >
            <X size={24} />
          </button>

          <div className="p-8 text-center text-black">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-black rounded-full mb-4">
              <Crown size={40} className="text-yellow-400" />
            </div>
            <h2 className="text-3xl mb-2">You're a Pro Member!</h2>
            <p className="text-lg mb-6">
              Thank you for supporting Nexus with your Pro membership.
            </p>
            
            <div className="bg-black/10 rounded-lg p-4 mb-6">
              <p className="text-sm">Member since</p>
              <p className="text-xl">{user.memberSince}</p>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-black text-yellow-400 py-3 rounded hover:bg-gray-900 transition"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl bg-[#1a1a1a] rounded-lg shadow-2xl border border-gray-800 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-2 rounded-full mb-4">
              <Crown size={20} />
              <span className="font-bold">NEXUS PRO</span>
            </div>
            <h2 className="text-3xl mb-2">Upgrade to Nexus Pro</h2>
            <p className="text-gray-400">
              Unlock premium features and enhance your movie experience
            </p>
          </div>

          {/* Pricing */}
          <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30 rounded-lg p-6 mb-8">
            <div className="text-center">
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-4xl">$9.99</span>
                <span className="text-gray-400">/month</span>
              </div>
              <p className="text-sm text-gray-400">Cancel anytime</p>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex gap-3 bg-[#0a0a0a] p-4 rounded-lg border border-gray-800"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-yellow-400/10 rounded-full flex items-center justify-center">
                      <Icon size={20} className="text-yellow-400" />
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Benefits List */}
          <div className="bg-[#0a0a0a] rounded-lg p-6 mb-8">
            <h3 className="mb-4">Everything in Pro includes:</h3>
            <ul className="space-y-3">
              {[
                'Unlimited watchlist items',
                'Priority customer support',
                'Download reviews for offline reading',
                'Custom lists and collections',
                'Advanced rating insights',
                'Personalized recommendations',
              ].map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check size={20} className="text-yellow-400 flex-shrink-0" />
                  <span className="text-gray-300">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            {user ? (
              <button
                onClick={handleUpgrade}
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-4 rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition flex items-center justify-center gap-2"
              >
                <Crown size={20} />
                <span>Upgrade to Pro Now</span>
              </button>
            ) : (
              <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-4 text-center">
                <p className="text-yellow-400 mb-2">Sign in to upgrade to Pro</p>
                <p className="text-sm text-gray-400">
                  You need to be signed in to purchase a Pro membership
                </p>
              </div>
            )}
            <button
              onClick={onClose}
              className="w-full bg-white/5 text-white py-3 rounded-lg hover:bg-white/10 transition"
            >
              Maybe Later
            </button>
          </div>

          {/* Fine Print */}
          <p className="text-xs text-gray-500 text-center mt-6">
            By upgrading, you agree to our Terms of Service and Privacy Policy. Subscription
            automatically renews unless cancelled.
          </p>
        </div>
      </div>
    </div>
  );
}
