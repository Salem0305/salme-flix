import React from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";

type Movie = {
  imdbID: string;
  Title: string;
  Poster: string;
  Year: string;
};

type MovieDetails = {
  Title: string;
  Poster: string;
  Year: string;
  Genre: string;
  Plot: string;
  Director: string;
  Actors: string;
};

function Navbar({
  search,
  setSearch,
}: {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        SALME FLIX
      </Link>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
    </nav>
  );
}

function Home({
  search,
  setSearch,
}: {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [movies, setMovies] = React.useState<Movie[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!search.trim()) {
      setMovies([]);
      return;
    }

    setLoading(true);

    fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=trilogy`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.Search || []);
        setLoading(false);
      })
      .catch(() => {
        setMovies([]);
        setLoading(false);
      });
  }, [search]);

  return (
    <div className="page">
      <Navbar search={search} setSearch={setSearch} />

      <h2 className="section-title">Trending Now</h2>

      {loading ? (
        <p className="message">Loading movies...</p>
      ) : movies.length === 0 ? (
        <p className="message">No movies found.</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} className="movie-card">
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.Title}
                className="movie-poster"
              />
              <p className="movie-title">{movie.Title}</p>
              <p className="movie-year">{movie.Year}</p>
            </Link>
          ))}
        </div>
      )}

      <p className="footer-text">Built by Salme Gebreyohanns using React</p>
    </div>
  );
}

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = React.useState<MovieDetails | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!id) return;

    setLoading(true);

    fetch(`https://www.omdbapi.com/?i=${id}&apikey=trilogy`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch(() => {
        setMovie(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="details-page">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
        <p className="message">Loading movie details...</p>
      </div>
    );
  }

  if (!movie || !movie.Title) {
    return (
      <div className="details-page">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
        <p className="message">Movie details not found.</p>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <div className="details-card">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
          className="details-poster"
        />

        <div className="details-info">
          <h1>{movie.Title}</h1>
          <p>
            <strong>Year:</strong> {movie.Year}
          </p>
          <p>
            <strong>Genre:</strong> {movie.Genre}
          </p>
          <p>
            <strong>Director:</strong> {movie.Director}
          </p>
          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>
          <p>
            <strong>Plot:</strong> {movie.Plot}
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [search, setSearch] = React.useState("batman");

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Home search={search} setSearch={setSearch} />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
      </Routes>
    </div>
  );
}

export default App;