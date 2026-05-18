import { useState, useEffect } from "react";
import { supabase } from "./utils/supabaseClient";
import AddMovieForm from "./components/AddMovieForm";
import MovieTable from "./components/MovieTable";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchMovies() {
    setLoading(true);

    const { data, error } = await supabase
      .from("movies") // Use "movies" if your table was renamed to lowercase
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching movies:", error.message);
    } else {
      setMovies(data);
    }

    setLoading(false);
  }

  async function addMovie(newMovie) {
    const { error } = await supabase
      .from("movies") // Use "movies" if your table was renamed to lowercase
      .insert([newMovie]);

    if (error) {
      console.error("Error adding movie:", error.message);
      return;
    }

    fetchMovies();
  }

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div>
      <h1>Movie Collection</h1>

      <AddMovieForm onAddMovie={addMovie} />

      <MovieTable movies={movies} loading={loading} />
    </div>
  );
}

export default App;