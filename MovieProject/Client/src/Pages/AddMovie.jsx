import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BASEURL = import.meta.env.VITE_BASEURL;

const AddMovie = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    director: "",
    releaseYear: "",
    description: "",
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const movieData = new FormData();
      Object.keys(formData).forEach((key) => {
        movieData.append(key, formData[key]);
      });
      if (file) movieData.append("image", file);

      await axios.post(`${BASEURL}/movie/create`, movieData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Movie created successfully!");
      navigate("/movies");
    } catch (err) {
      alert("Error creating movie!");
      console.error(err);
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <h2 className="mb-4 text-center">🎬 Add Movie</h2>
      <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-light" style={{ maxWidth: "600px", margin: "auto" }}>
        {["title", "genre", "director", "releaseYear"].map((field) => (
          <div className="mb-3" key={field}>
            <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input type="text" className="form-control" name={field} value={formData[field]} onChange={handleChange} required />
          </div>
        ))}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" rows="4" name="description" value={formData.description} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Upload Image</label>
          <input type="file" className="form-control" onChange={(e) => setFile(e.target.files[0])} accept="image/*" />
        </div>
        <button type="submit" className="btn btn-primary w-100">Submit</button>
      </form>
    </div>
  );
};

export default AddMovie;
