import { useState } from "react";

function AddMovieForm({ onAddMovie }) {
  const [formData, setFormData] = useState({
    title: "",
    genera: "",   // Matches your Supabase column name
    year: "",
    details: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await onAddMovie({
      ...formData,
      year: Number(formData.year),
    });

    // Clear the form
    setFormData({
      title: "",
      genera: "",
      year: "",
      details: "",
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="genera"
        placeholder="Genre"
        value={formData.genera}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="year"
        placeholder="Year"
        value={formData.year}
        onChange={handleChange}
        required
      />

      <textarea
        name="details"
        placeholder="Details"
        value={formData.details}
        onChange={handleChange}
      />

      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;