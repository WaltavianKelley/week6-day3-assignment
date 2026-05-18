function MovieTable({ movies = [], loading = false }) {
  // Show loading message while data is being fetched
  if (loading) {
    return <p>Loading movies...</p>;
  }

  // Show message if there are no movies
  if (movies.length === 0) {
    return <p>No movies found.</p>;
  }

  // Display movie data
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Genre</th>
          <th>Details</th>
          <th>Year</th>
        </tr>
      </thead>
      <tbody>
        {movies.map((movie) => (
          <tr key={movie.id}>
            <td>{movie.id}</td>
            <td>{movie.title}</td>
            <td>{movie.genera}</td>
            <td>{movie.details}</td>
            <td>{movie.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MovieTable;