import { useSearchParams } from 'react-router-dom';
import { MovieGrid } from './MovieGrid';
import { mockMovies } from '../data/mockData';

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const filteredMovies = mockMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase()) ||
    movie.description.toLowerCase().includes(query.toLowerCase()) ||
    movie.genres.some((genre) => genre.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl mb-2">
          Search results for &quot;{query}&quot;
        </h1>
        <p className="text-gray-400">{filteredMovies.length} results found</p>
      </div>

      {filteredMovies.length > 0 ? (
        <MovieGrid movies={filteredMovies} />
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-400">No results found</p>
          <p className="text-gray-500 mt-2">Try searching with different keywords</p>
        </div>
      )}
    </div>
  );
}
