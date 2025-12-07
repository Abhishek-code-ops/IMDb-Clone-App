import { Hero } from './Hero';
import { MovieGrid } from './MovieGrid';
import { TopPicks } from './TopPicks';
import { ComingSoon } from './ComingSoon';
import { BornToday } from './BornToday';
import { TopNews } from './TopNews';
import { mockMovies, mockComingSoon, mockCelebrities, mockNews } from '../data/mockData';

export function HomePage() {
  return (
    <main className="bg-[#0a0a0a]">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Featured Today */}
        <section>
          <h2 className="text-yellow-400 mb-4">Featured Today</h2>
          <MovieGrid movies={mockMovies.slice(0, 6)} />
        </section>

        {/* Top Picks */}
        <TopPicks movies={mockMovies.slice(6, 12)} />

        {/* Coming Soon */}
        <ComingSoon movies={mockComingSoon} />

        {/* In Theaters */}
        <section>
          <h2 className="text-yellow-400 mb-4">In Theaters</h2>
          <MovieGrid movies={mockMovies.slice(12, 18)} />
        </section>

        {/* Born Today */}
        <BornToday celebrities={mockCelebrities} />

        {/* Top News */}
        <TopNews news={mockNews} />

        {/* Top Rated */}
        <section>
          <h2 className="text-yellow-400 mb-4">Top Rated Movies</h2>
          <MovieGrid movies={mockMovies.slice(18, 24)} />
        </section>
      </div>
    </main>
  );
}
