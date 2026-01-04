import React, { useState, useEffect } from 'react'; 
import { Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import "./b.css"; 

const API_KEY = 'fd3a9f77';
const API_URL = 'https://www.omdbapi.com/';

function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <div className="omdb-searchbar">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          disabled={loading}
          className="search-input"
        />
        <button type="submit" disabled={loading || !query.trim()} className="search-btn">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>
  );
}

function MovieCard({ movie, onToggleFavorite, isFavorite }) {
  const { Title, Year, Poster, imdbID } = movie;
  const posterUrl = Poster !== 'N/A' ? Poster : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className="movie-card">
      <Link to={`movie/${imdbID}`} className="movie-link">
        <img src={posterUrl} alt={Title} className="movie-poster" />
        <h3 className="movie-title">{Title}</h3>
        <p className="movie-year">{Year}</p>
      </Link>
      <button onClick={() => onToggleFavorite(movie)} className="fav-btn">
        {isFavorite(imdbID) ? '❤️ Remove' : '🤍 Add'}
      </button>
    </div>
  );
}

function MovieList({ movies, onToggleFavorite, isFavorite }) {
  if (!movies || movies.length === 0) {
    return <p className="no-results">No movies found.</p>;
  }

  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} onToggleFavorite={onToggleFavorite} isFavorite={isFavorite} />
      ))}
    </div>
  );
}

function MovieDetail({ onToggleFavorite, isFavorite }) {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
        const data = await res.json();
        if (data.Response === 'True') setMovie(data);
        else setMovie(null);
      } catch {
        setMovie(null);
      } finally {
        setLoading(false);
      }
    }
    fetchMovie();
  }, [imdbID]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!movie) return <div className="error">Movie not found</div>;

  return (
    <div className="movie-detail">
      <div className="detail-wrapper">
        <div className="detail-left">
          <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Image'}
            alt={movie.Title}
            className="detail-poster"
          />
        </div>
        <div className="detail-info">
          <h1>{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>IMDb Rating:</strong> {movie.imdbRating}/10</p>
          <button onClick={() => onToggleFavorite(movie)} className="fav-btn">
            {isFavorite(movie.imdbID) ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Omdb() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('omdb_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const location = useLocation();

  useEffect(() => {
    localStorage.setItem('omdb_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const searchMovies = async (query) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`);
      const data = await response.json();
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch {
      setMovies([]);
      setError('Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.imdbID === movie.imdbID);
      if (exists) return prev.filter((fav) => fav.imdbID !== movie.imdbID);
      else return [...prev, movie];
    });
  };

  const isFavorite = (movieId) => favorites.some((fav) => fav.imdbID === movieId);

  return (
    <div className="omdb-container">
      <header className="omdb-header">
        <Link to="/omdb" className="brand">🎬 OMDB Explorer</Link>
        <nav className="omdb-nav">
          <Link to="/omdb" className="nav-link">Search</Link>
          <Link to="/omdb/favorites" className="nav-link">Favorites ({favorites.length})</Link>
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <SearchBar onSearch={searchMovies} loading={loading} />
              {error && <div className="error">{error}</div>}
              <MovieList movies={movies} onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />
            </main>
          }
        />
        <Route path="movie/:imdbID" element={<MovieDetail onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />} />
        <Route
          path="favorites"
          element={
            <div className="favorites-page">
              <Link to="/omdb" className="back-btn">← Back to Search</Link>
              <h2>Your Favorites</h2>
              <MovieList movies={favorites} onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />
            </div>
          }
        />
        <Route path="*" element={<div className="error">Page not found (current: {location.pathname})</div>} />
      </Routes>
    </div>
  );
}
