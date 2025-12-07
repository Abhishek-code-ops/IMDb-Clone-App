export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  rated: string;
  runtime: string;
  description: string;
  poster: string;
  backdrop: string;
  genres: string[];
  director: string;
  stars: string[];
  releaseDate: string;
}

export interface Celebrity {
  id: string;
  name: string;
  age: number;
  image: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
}

export interface Review {
  id: string;
  movieId: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  helpful: number;
}

export const mockMovies: Movie[] = [
  {
    id: '1',
    title: 'Shadow Protocol',
    year: 2024,
    rating: 8.5,
    rated: 'PG-13',
    runtime: '2h 28m',
    description: 'A former CIA operative must come out of hiding to prevent a global cyber-terrorist attack that threatens to destabilize world governments.',
    poster: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Action', 'Thriller', 'Mystery'],
    director: 'Christopher Martinez',
    stars: ['Ryan Cooper', 'Emma Stone', 'Michael B. Jordan'],
    releaseDate: 'March 15, 2024'
  },
  {
    id: '2',
    title: 'Quantum Realm',
    year: 2024,
    rating: 9.1,
    rated: 'PG-13',
    runtime: '2h 45m',
    description: 'In a future where humans can enter quantum dimensions, a scientist discovers a parallel universe that holds the key to saving Earth from extinction.',
    poster: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    director: 'Denis Villeneuve',
    stars: ['Timothée Chalamet', 'Zendaya', 'Oscar Isaac'],
    releaseDate: 'May 22, 2024'
  },
  {
    id: '3',
    title: 'The Haunting of Blackwood Manor',
    year: 2024,
    rating: 7.8,
    rated: 'R',
    runtime: '1h 56m',
    description: 'A family moves into an old Victorian mansion, only to discover dark secrets and supernatural forces that threaten their sanity.',
    poster: 'https://images.unsplash.com/photo-1552819401-700b5e342b9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBkYXJrJTIwYXRtb3NwaGVyZXxlbnwxfHx8fDE3NjUwODY0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1552819401-700b5e342b9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBkYXJrJTIwYXRtb3NwaGVyZXxlbnwxfHx8fDE3NjUwODY0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Horror', 'Thriller', 'Mystery'],
    director: 'James Wan',
    stars: ['Vera Farmiga', 'Patrick Wilson', 'Madison Wolfe'],
    releaseDate: 'October 31, 2024'
  },
  {
    id: '4',
    title: 'Love Across Time',
    year: 2024,
    rating: 8.2,
    rated: 'PG-13',
    runtime: '2h 10m',
    description: 'A time-traveling love story about two souls destined to meet across different eras, defying the boundaries of time and space.',
    poster: 'https://images.unsplash.com/photo-1591969851586-adbbd4accf81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZXxlbnwxfHx8fDE3NjUwOTYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1591969851586-adbbd4accf81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZXxlbnwxfHx8fDE3NjUwOTYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Romance', 'Drama', 'Fantasy'],
    director: 'Greta Gerwig',
    stars: ['Florence Pugh', 'Tom Hardy', 'Saoirse Ronan'],
    releaseDate: 'February 14, 2024'
  },
  {
    id: '5',
    title: 'Expedition Everest',
    year: 2024,
    rating: 8.7,
    rated: 'PG',
    runtime: '2h 15m',
    description: 'An incredible journey following a team of mountaineers as they attempt to conquer the world\'s highest peak while uncovering ancient mysteries.',
    poster: 'https://images.unsplash.com/photo-1692685820422-61b43dff3fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1MDY1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1692685820422-61b43dff3fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1MDY1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Adventure', 'Documentary', 'Drama'],
    director: 'Jimmy Chin',
    stars: ['Jake Gyllenhaal', 'Emily Blunt', 'Tom Cruise'],
    releaseDate: 'June 7, 2024'
  },
  {
    id: '6',
    title: 'The Silent Witness',
    year: 2024,
    rating: 8.9,
    rated: 'R',
    runtime: '2h 20m',
    description: 'A detective investigates a series of murders where the only witness is a deaf woman who holds the key to solving the case.',
    poster: 'https://images.unsplash.com/photo-1523712900580-a5cc2e0112ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG15c3RlcmlvdXN8ZW58MXx8fHwxNzY1MDk2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1523712900580-a5cc2e0112ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG15c3RlcmlvdXN8ZW58MXx8fHwxNzY1MDk2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Thriller', 'Crime', 'Mystery'],
    director: 'David Fincher',
    stars: ['Jessica Chastain', 'Idris Elba', 'Rosamund Pike'],
    releaseDate: 'September 12, 2024'
  },
  {
    id: '7',
    title: 'Laugh Out Loud',
    year: 2024,
    rating: 7.5,
    rated: 'PG-13',
    runtime: '1h 45m',
    description: 'A struggling comedian gets one last shot at stardom when a viral video launches him into the spotlight, but fame comes with unexpected challenges.',
    poster: 'https://images.unsplash.com/photo-1760582912320-79fcbc9f309b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBlbnRlcnRhaW5tZW50fGVufDF8fHx8MTc2NDk4NTY3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1760582912320-79fcbc9f309b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBlbnRlcnRhaW5tZW50fGVufDF8fHx8MTc2NDk4NTY3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Comedy', 'Drama'],
    director: 'Judd Apatow',
    stars: ['Kevin Hart', 'Amy Schumer', 'Chris Rock'],
    releaseDate: 'April 1, 2024'
  },
  {
    id: '8',
    title: 'The Last Performance',
    year: 2024,
    rating: 9.3,
    rated: 'R',
    runtime: '2h 35m',
    description: 'An aging actor gives the performance of a lifetime in what could be his final role, exploring themes of legacy, art, and mortality.',
    poster: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Drama', 'Biography'],
    director: 'Martin Scorsese',
    stars: ['Anthony Hopkins', 'Cate Blanchett', 'Gary Oldman'],
    releaseDate: 'December 25, 2024'
  },
  {
    id: '9',
    title: 'Realm of Dragons',
    year: 2024,
    rating: 8.8,
    rated: 'PG-13',
    runtime: '2h 50m',
    description: 'A young hero embarks on an epic quest to unite magical kingdoms and prevent an ancient evil from returning to power.',
    poster: 'https://images.unsplash.com/photo-1686474057987-9b32824344f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnaWNhbHxlbnwxfHx8fDE3NjQ5ODU2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1686474057987-9b32824344f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnaWNhbHxlbnwxfHx8fDE3NjQ5ODU2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Fantasy', 'Action', 'Adventure'],
    director: 'Peter Jackson',
    stars: ['Tom Holland', 'Anya Taylor-Joy', 'Keanu Reeves'],
    releaseDate: 'July 19, 2024'
  },
  {
    id: '10',
    title: 'Titan Rising',
    year: 2024,
    rating: 9.0,
    rated: 'PG-13',
    runtime: '2h 42m',
    description: 'The origin story of Earth\'s mightiest hero, chronicling his journey from ordinary citizen to legendary superhero.',
    poster: 'https://images.unsplash.com/photo-1759490952026-ad6dbab1f239?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcmhlcm8lMjBlcGljfGVufDF8fHx8MTc2NTA5NjA0OHww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1759490952026-ad6dbab1f239?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcmhlcm8lMjBlcGljfGVufDF8fHx8MTc2NTA5NjA0OHww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    director: 'Russo Brothers',
    stars: ['Chris Hemsworth', 'Scarlett Johansson', 'Robert Downey Jr.'],
    releaseDate: 'May 3, 2024'
  },
  {
    id: '11',
    title: 'City of Shadows',
    year: 2024,
    rating: 8.1,
    rated: 'R',
    runtime: '2h 5m',
    description: 'A noir thriller set in a rain-soaked metropolis where a private investigator uncovers a conspiracy that goes all the way to the top.',
    poster: 'https://images.unsplash.com/photo-1523712900580-a5cc2e0112ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG15c3RlcmlvdXN8ZW58MXx8fHwxNzY1MDk2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1523712900580-a5cc2e0112ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG15c3RlcmlvdXN8ZW58MXx8fHwxNzY1MDk2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Thriller', 'Crime', 'Mystery'],
    director: 'Ridley Scott',
    stars: ['Jake Gyllenhaal', 'Amy Adams', 'Michael Shannon'],
    releaseDate: 'August 23, 2024'
  },
  {
    id: '12',
    title: 'Neon Nights',
    year: 2024,
    rating: 7.9,
    rated: 'R',
    runtime: '1h 58m',
    description: 'In a cyberpunk future, a hacker must navigate the dangerous underworld of virtual reality to save her kidnapped sister.',
    poster: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    director: 'Lana Wachowski',
    stars: ['Margot Robbie', 'John Boyega', 'Tessa Thompson'],
    releaseDate: 'November 8, 2024'
  },
  {
    id: '13',
    title: 'Desert Storm',
    year: 2024,
    rating: 8.4,
    rated: 'R',
    runtime: '2h 30m',
    description: 'A military unit on a classified mission in the Middle East must survive against overwhelming odds when their operation goes wrong.',
    poster: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Action', 'War', 'Drama'],
    director: 'Kathryn Bigelow',
    stars: ['Chris Pine', 'Oscar Isaac', 'Jeremy Renner'],
    releaseDate: 'January 26, 2024'
  },
  {
    id: '14',
    title: 'The Music Within',
    year: 2024,
    rating: 8.6,
    rated: 'PG',
    runtime: '2h 18m',
    description: 'A biographical drama about a legendary composer who overcame deafness to create some of the world\'s most beautiful music.',
    poster: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Drama', 'Biography', 'Music'],
    director: 'Damien Chazelle',
    stars: ['Eddie Redmayne', 'Alicia Vikander', 'Ralph Fiennes'],
    releaseDate: 'October 4, 2024'
  },
  {
    id: '15',
    title: 'Cosmic Voyage',
    year: 2024,
    rating: 9.2,
    rated: 'PG',
    runtime: '2h 55m',
    description: 'An interstellar journey following humanity\'s first mission to explore a newly discovered habitable planet beyond our solar system.',
    poster: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    director: 'Christopher Nolan',
    stars: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    releaseDate: 'March 29, 2024'
  },
  {
    id: '16',
    title: 'Summer of 85',
    year: 2024,
    rating: 7.7,
    rated: 'PG-13',
    runtime: '1h 52m',
    description: 'A nostalgic coming-of-age story about first love, friendship, and the unforgettable summer that changed everything.',
    poster: 'https://images.unsplash.com/photo-1591969851586-adbbd4accf81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZXxlbnwxfHx8fDE3NjUwOTYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1591969851586-adbbd4accf81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZXxlbnwxfHx8fDE3NjUwOTYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Romance', 'Drama', 'Coming-of-Age'],
    director: 'François Ozon',
    stars: ['Finn Wolfhard', 'Millie Bobby Brown', 'Noah Schnapp'],
    releaseDate: 'June 21, 2024'
  },
  {
    id: '17',
    title: 'The Artifact',
    year: 2024,
    rating: 8.3,
    rated: 'PG-13',
    runtime: '2h 22m',
    description: 'An archaeologist discovers an ancient artifact that holds the power to reshape history, but dark forces want it for themselves.',
    poster: 'https://images.unsplash.com/photo-1692685820422-61b43dff3fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1MDY1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1692685820422-61b43dff3fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1MDY1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Adventure', 'Action', 'Mystery'],
    director: 'Steven Spielberg',
    stars: ['Chris Pratt', 'Daisy Ridley', 'Harrison Ford'],
    releaseDate: 'July 5, 2024'
  },
  {
    id: '18',
    title: 'Midnight Express',
    year: 2024,
    rating: 8.0,
    rated: 'R',
    runtime: '2h 8m',
    description: 'A gripping thriller about a journalist who boards a mysterious train where passengers start disappearing one by one.',
    poster: 'https://images.unsplash.com/photo-1523712900580-a5cc2e0112ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG15c3RlcmlvdXN8ZW58MXx8fHwxNzY1MDk2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1523712900580-a5cc2e0112ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG15c3RlcmlvdXN8ZW58MXx8fHwxNzY1MDk2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Thriller', 'Mystery', 'Suspense'],
    director: 'Bong Joon-ho',
    stars: ['Song Kang-ho', 'Tilda Swinton', 'Chris Evans'],
    releaseDate: 'September 27, 2024'
  },
  {
    id: '19',
    title: 'Code Red',
    year: 2024,
    rating: 8.7,
    rated: 'R',
    runtime: '2h 25m',
    description: 'When a rogue AI threatens global security, a team of elite hackers must race against time to prevent digital Armageddon.',
    poster: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Action', 'Thriller', 'Sci-Fi'],
    director: 'Michael Bay',
    stars: ['Tom Hardy', 'Charlize Theron', 'Mahershala Ali'],
    releaseDate: 'August 16, 2024'
  },
  {
    id: '20',
    title: 'The Grand Hotel',
    year: 2024,
    rating: 7.6,
    rated: 'PG-13',
    runtime: '1h 48m',
    description: 'A whimsical comedy following the eccentric staff and guests of a luxurious hotel over one unforgettable weekend.',
    poster: 'https://images.unsplash.com/photo-1760582912320-79fcbc9f309b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBlbnRlcnRhaW5tZW50fGVufDF8fHx8MTc2NDk4NTY3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1760582912320-79fcbc9f309b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBlbnRlcnRhaW5tZW50fGVufDF8fHx8MTc2NDk4NTY3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Comedy', 'Romance', 'Drama'],
    director: 'Wes Anderson',
    stars: ['Bill Murray', 'Tilda Swinton', 'Owen Wilson'],
    releaseDate: 'May 10, 2024'
  },
  {
    id: '21',
    title: 'Into the Abyss',
    year: 2024,
    rating: 8.5,
    rated: 'R',
    runtime: '2h 12m',
    description: 'A deep-sea exploration team encounters mysterious creatures and ancient secrets in the darkest depths of the ocean.',
    poster: 'https://images.unsplash.com/photo-1552819401-700b5e342b9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBkYXJrJTIwYXRtb3NwaGVyZXxlbnwxfHx8fDE3NjUwODY0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1552819401-700b5e342b9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBkYXJrJTIwYXRtb3NwaGVyZXxlbnwxfHx8fDE3NjUwODY0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Horror', 'Thriller', 'Sci-Fi'],
    director: 'Guillermo del Toro',
    stars: ['Jason Momoa', 'Lupita Nyong\'o', 'Benedict Cumberbatch'],
    releaseDate: 'October 18, 2024'
  },
  {
    id: '22',
    title: 'The Warrior\'s Path',
    year: 2024,
    rating: 9.1,
    rated: 'R',
    runtime: '2h 38m',
    description: 'An epic samurai tale of honor, betrayal, and redemption set in feudal Japan during a time of great upheaval.',
    poster: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Action', 'Drama', 'Historical'],
    director: 'Akira Kurosawa',
    stars: ['Hiroyuki Sanada', 'Ken Watanabe', 'Rinko Kikuchi'],
    releaseDate: 'April 19, 2024'
  },
  {
    id: '23',
    title: 'Starlight Symphony',
    year: 2024,
    rating: 8.9,
    rated: 'PG',
    runtime: '2h 5m',
    description: 'An animated musical adventure about a young girl who discovers she can bring her drawings to life with music.',
    poster: 'https://images.unsplash.com/photo-1686474057987-9b32824344f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnaWNhbHxlbnwxfHx8fDE3NjQ5ODU2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1686474057987-9b32824344f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnaWNhbHxlbnwxfHx8fDE3NjQ5ODU2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['Animation', 'Fantasy', 'Family'],
    director: 'Hayao Miyazaki',
    stars: ['Voiced by Emma Watson', 'Voiced by Tom Hanks', 'Voiced by Lupita Nyong\'o'],
    releaseDate: 'November 22, 2024'
  },
  {
    id: '24',
    title: 'Echoes of War',
    year: 2024,
    rating: 8.8,
    rated: 'R',
    runtime: '2h 45m',
    description: 'A powerful war drama following soldiers through multiple conflicts, exploring the lasting impact of combat on the human psyche.',
    poster: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    backdrop: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genres: ['War', 'Drama', 'History'],
    director: 'Sam Mendes',
    stars: ['Tom Hardy', 'Mark Rylance', 'Kenneth Branagh'],
    releaseDate: 'November 11, 2024'
  }
];

export const mockComingSoon: Movie[] = mockMovies.slice(0, 6);

export const mockCelebrities: Celebrity[] = [
  {
    id: '1',
    name: 'Emma Stone',
    age: 36,
    image: 'https://images.unsplash.com/photo-1684306474841-e4f1aaf391d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RyZXNzJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY1MDA5MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '2',
    name: 'Tom Hardy',
    age: 47,
    image: 'https://images.unsplash.com/photo-1530983822321-fcac2d3c0f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTAxNTIzN3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '3',
    name: 'Zendaya',
    age: 28,
    image: 'https://images.unsplash.com/photo-1684306474841-e4f1aaf391d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RyZXNzJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY1MDA5MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '4',
    name: 'Chris Hemsworth',
    age: 41,
    image: 'https://images.unsplash.com/photo-1530983822321-fcac2d3c0f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTAxNTIzN3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '5',
    name: 'Florence Pugh',
    age: 29,
    image: 'https://images.unsplash.com/photo-1684306474841-e4f1aaf391d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RyZXNzJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY1MDA5MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '6',
    name: 'Michael B. Jordan',
    age: 37,
    image: 'https://images.unsplash.com/photo-1530983822321-fcac2d3c0f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTAxNTIzN3ww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Shadow Protocol Breaks Box Office Records Opening Weekend',
    category: 'Box Office',
    date: 'December 6, 2025',
    image: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHNjZW5lfGVufDF8fHx8MTc2NTA0MDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '2',
    title: 'Quantum Realm Director Discusses Sequel Plans in Exclusive Interview',
    category: 'Interviews',
    date: 'December 5, 2025',
    image: 'https://images.unsplash.com/photo-1644772310791-deb96e24ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2NTAyNjIzNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '3',
    title: 'The Last Performance Leads Oscar Predictions with 12 Nominations',
    category: 'Awards',
    date: 'December 4, 2025',
    image: 'https://images.unsplash.com/photo-1667463119298-8fc23c133d50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NjUwOTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '4',
    title: 'Realm of Dragons Sets New Standard for Fantasy Films',
    category: 'Reviews',
    date: 'December 3, 2025',
    image: 'https://images.unsplash.com/photo-1686474057987-9b32824344f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnaWNhbHxlbnwxfHx8fDE3NjQ5ODU2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    movieId: '1',
    author: 'MovieBuff2024',
    rating: 9,
    title: 'An absolute masterpiece of modern action cinema',
    content: 'Shadow Protocol delivers on every level. The action sequences are breathtaking, the story is compelling, and the performances are top-notch. This is what action movies should aspire to be.',
    date: 'December 1, 2025',
    helpful: 245
  },
  {
    id: '2',
    movieId: '1',
    author: 'CinemaLover',
    rating: 8,
    title: 'Gripping from start to finish',
    content: 'Great pacing, excellent cinematography, and Ryan Cooper delivers one of his best performances. A few predictable moments, but overall a fantastic thriller.',
    date: 'November 28, 2025',
    helpful: 156
  },
  {
    id: '3',
    movieId: '1',
    author: 'FilmCritic99',
    rating: 10,
    title: 'Best action film of the year',
    content: 'Christopher Martinez has outdone himself. The choreography, the tension, the emotional depth - everything works perfectly. A must-watch for action fans.',
    date: 'November 25, 2025',
    helpful: 389
  }
];
