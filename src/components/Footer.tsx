import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#121212] border-t border-gray-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-center gap-6 mb-6">
          <a href="#" className="hover:text-yellow-400 transition">
            <Facebook size={24} />
          </a>
          <a href="#" className="hover:text-yellow-400 transition">
            <Twitter size={24} />
          </a>
          <a href="#" className="hover:text-yellow-400 transition">
            <Instagram size={24} />
          </a>
          <a href="#" className="hover:text-yellow-400 transition">
            <Youtube size={24} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div>
            <h3 className="mb-3">Get the App</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">iOS App</a></li>
              <li><a href="#" className="hover:text-white transition">Android App</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Movies</a></li>
              <li><a href="#" className="hover:text-white transition">TV Shows</a></li>
              <li><a href="#" className="hover:text-white transition">Celebrities</a></li>
              <li><a href="#" className="hover:text-white transition">Awards</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-3">Help</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contribute</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Jobs</a></li>
              <li><a href="#" className="hover:text-white transition">Press</a></li>
              <li><a href="#" className="hover:text-white transition">Advertise</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2025 Nexus.com, Inc. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-3">
            <a href="#" className="hover:text-white transition">Terms of Use</a>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
