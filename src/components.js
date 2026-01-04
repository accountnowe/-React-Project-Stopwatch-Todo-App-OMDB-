import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

// SearchBar Component
export function SearchBar({ onSearch, loading }) {
  // Component logic
}

// MovieCard Component  
export function MovieCard({ movie, onToggleFavorite, isFavorite }) {
  // Component logic with Link to="/movie/${imdbID}"
}

// MovieList Component
export function MovieList({ movies, onToggleFavorite, isFavorite }) {
  // Component logic
}

// MovieDetail Component
export function MovieDetail({ apiKey, onToggleFavorite, isFavorite }) {
  // Component logic with useParams() for dynamic routing
}

// Pagination Component
export function Pagination({ currentPage, totalResults, onPageChange }) {
  // Component logic
}