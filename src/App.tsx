import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WatchlistProvider } from './context/WatchlistContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MovieDetail } from './components/MovieDetail';
import { SearchResults } from './components/SearchResults';
import { WatchlistPage } from './components/WatchlistPage';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <Router>
          <div className="min-h-screen bg-black text-white">
            <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </WatchlistProvider>
    </AuthProvider>
  );
}