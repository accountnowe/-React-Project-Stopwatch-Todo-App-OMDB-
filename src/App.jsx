// ///FIRST PROJECT

// import React, { useEffect, useState } from 'react'
// import CounterText from './CounterText' 
// import One from './components/one'
// import Two from './components/two'
// import Three from './components/three'

// const App = () => {
//   const [counter, setCounter] = useState(10)
//   const [AnotherCounter, setAnotherCounter] = useState(10)
//   const [currentShow, setCurrentShow] = useState(0)
//   useEffect(() => {
// console.log("useEffect is running")
//   }, [counter])

//   useEffect(() =>{
//     console.log("go ")
//   }
 
//   )
//   useEffect (() => {console.log("good")``
//   },[AnotherCounter]
// )

//   const minusClick = () => {
//     setCounter(counter - 1)
//     setCounter(counter - 1)
//   setAnotherCounter(prev => prev - 1)
//     setAnotherCounter(prev => prev - 1)
//   }

//  const plusClick = () => {
//     setCounter(counter + 1)
//     setCounter(counter + 1)
//     setAnotherCounter(prev => prev + 1)
//     setAnotherCounter(prev => prev + 1)
//   }
  

  
// const showOne = () => setCurrentShow(1)const showTwo = () => setCurrentShow(2)const showThree = () => setCurrentShow(3)

//   return (
//     <>
// <h1>this is my number counter {counter}</h1>
//       <h1>this is good AnotherCounter {AnotherCounter}</h1>

    

//       <button id="one" onClick={minusClick}>MINUS</button>
//       <button onClick={plusClick}>PLUS</button>

//       <CounterText counter={counter} />
//       <CounterText counter={counter} />
//       <CounterText counter={counter} />

//       <button onClick={plusClick}>PLUS</button>
//     <button onClick={minusClick}>MINUS</button>

//       <One />
//       <Two />
//       <Three />

//       <button onClick={showOne}>Show One</button>
//       <button onClick={showTwo}>Show Two</button>
//       <button onClick={showThree}>Show Three</button>

//       {currentShow === 1 && <One />}
//       {currentShow === 2 && <Two />}
//       {currentShow === 3 && <Three />}

      
//     </>
//   )
// }
// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Home from './components/Home';
// import About from './components/About';


// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           {/* Home route - default route */}
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           {/* <Route path="/contact" element={<Contact />} /> */}
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
// import './App.css';

// const API_KEY = 'fd3a9f77';
// const API_URL = 'https://www.omdbapi.com/'; 


// function SearchBar({ onSearch, loading }) {
//   const [query, setQuery] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (query.trim()) onSearch(query.trim());
//   };

//   return (
//     <div className="search-bar">
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Search movies..."
//           disabled={loading}
//         />
//         <button type="submit" disabled={loading || !query.trim()}>
//           {loading ? 'Searching...' : 'Search'}
//         </button>
//       </form>
//     </div>
//   );
// }


// function MovieCard({ movie, onToggleFavorite, isFavorite }) {
//   const { Title, Year, Poster, imdbID } = movie;
//   const posterUrl = Poster !== 'N/A' ? Poster : 'https://via.placeholder.com/300x450?text=No+Image';

//   return (
//     <div className="movie-card">
//       <Link to={`/movie/${imdbID}`}>
//         <img src={posterUrl} alt={Title} />
//         <h3>{Title}</h3>
//         <p>{Year}</p>
//       </Link>
//       <button onClick={() => onToggleFavorite(movie)}>
//         {isFavorite(imdbID) ? '❤️' : '🤍'}
//       </button>
//     </div>
//   );
// }


// function MovieList({ movies, onToggleFavorite, isFavorite }) {
//   if (!movies.length) return <p style={{ textAlign: 'center' }}>No movies found.</p>;

//   return (
//     <div className="movies-grid">
//       {movies.map((movie) => (
//         <MovieCard
//           key={movie.imdbID}
//           movie={movie}
//           onToggleFavorite={onToggleFavorite}
//           isFavorite={isFavorite}
//         />
//       ))}
//     </div>
//   );
// }


// function MovieDetail({ onToggleFavorite, isFavorite }) {
//   const { imdbID } = useParams();
//   const navigate = useNavigate();
//   const [movie, setMovie] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setLoading(true);
//     fetch(`${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.Response === 'True') setMovie(data);
//         else setMovie(null);
//       })
//       .catch(() => setMovie(null))
//       .finally(() => setLoading(false));
//   }, [imdbID]);

//   if (loading) return <div style={{ textAlign: 'center' }}>Loading...</div>;
//   if (!movie) return <div style={{ textAlign: 'center' }}>Movie not found</div>;

//   return (
//     <div className="movie-detail">
//       <button onClick={() => navigate('/')}>← Back</button>
//       <div className="detail-content">
//         <img
//           src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Image'}
//           alt={movie.Title}
//         />
//         <div className="detail-info">
//           <h1>{movie.Title}</h1>
//           <p><strong>Year:</strong> {movie.Year}</p>
//           <p><strong>Genre:</strong> {movie.Genre}</p>
//           <p><strong>Director:</strong> {movie.Director}</p>
//           <p><strong>Plot:</strong> {movie.Plot}</p>
//           <p><strong>IMDb Rating:</strong> {movie.imdbRating}/10</p>
//           <button onClick={() => onToggleFavorite(movie)}>
//             {isFavorite(movie.imdbID) ? 'Remove from Favorites' : 'Add to Favorites'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// function App() {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [favorites, setFavorites] = useState(() => {
//     const saved = localStorage.getItem('favorites');
//     return saved ? JSON.parse(saved) : [];
//   });

//   useEffect(() => {
//     localStorage.setItem('favorites', JSON.stringify(favorites));
//   }, [favorites]);


//   const searchMovies = async (query) => {
//     setLoading(true);
//     setError('');

//     try {
//       const response = await fetch(`${API_URL}?apikey=${API_KEY}&s=${query}&type=movie`);
//       const data = await response.json();

//       if (data.Response === 'True') {
//         setMovies(data.Search);
//       } else {
//         setMovies([]);
//         setError(data.Error || 'No movies found');
//       }
//     } catch (err) {
//       setMovies([]);
//       setError('Failed to fetch movies');
//     } finally {
//       setLoading(false);
//     }
//   };

  
//   const toggleFavorite = (movie) => {
//     setFavorites((prev) => {
//       const exists = prev.find((fav) => fav.imdbID === movie.imdbID);
//       if (exists) return prev.filter((fav) => fav.imdbID !== movie.imdbID);
//       else return [...prev, movie];
//     });
//   };

//   const isFavorite = (movieId) => favorites.some((fav) => fav.imdbID === movieId);

//   return (
//     <Router>
//       <div className="App">
//         <header>
//           <Link to="/"><h1>🎬 Movie Search</h1></Link>
//           <Link to="/favorites">Favorites ({favorites.length})</Link>
//         </header>

//         <Routes>
//           <Route
//             path="/"
//             element={
//               <main>
//                 <SearchBar onSearch={searchMovies} loading={loading} />
//                 {error && <div className="error">{error}</div>}
//                 <MovieList movies={movies} onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />
//               </main>
//             }
//           />

//           <Route
//             path="/movie/:imdbID"
//             element={<MovieDetail onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />}
//           />

//           <Route
//             path="/favorites"
//             element={
//               <div style={{ padding: '20px' }}>
//                 <Link to="/">← Back to Search</Link>
//                 <h2 style={{ margin: '20px 0' }}>Your Favorites</h2>
//                 <MovieList movies={favorites} onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />
//               </div>
//             }
//           />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Stopwatch from "./StopWatchApp/Stopwatch";
import TodoApp from "./TodoApp";
import Omdb from "./Omdb";   // <-- import Omdb
import "./a.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>⏱ React Stopwatch & ✅ Todo App & 🎬 OMDB</h1>
          <nav className="nav-bar">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/stopwatch" className="nav-link">Stopwatch</Link>
            <Link to="/todo" className="nav-link">Todo App</Link>
            <Link to="/omdb" className="nav-link">OMDB</Link> {/* <-- link to OMDB */}
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<h2 className="welcome-text">Welcome 🎉 Choose an app</h2>} />
            <Route path="/stopwatch" element={<Stopwatch />} />
            <Route path="/todo" element={<TodoApp />} />
            <Route path="/omdb/*" element={<Omdb />} /> {/* <-- OMDB mounted here */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;





