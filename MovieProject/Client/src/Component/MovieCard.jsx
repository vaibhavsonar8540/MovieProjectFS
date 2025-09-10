import { useNavigate } from "react-router-dom";
import axios from "axios";

const BASEURL = import.meta.env.VITE_BASEURL;
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const MovieCard = ({
  movieId,
  title,
  genre,
  director,
  releaseYear,
  description,
  image,
  createdBy,
  onDelete,
}) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await axios.delete(`${BASEURL}/movie/deleteMovie/${movieId}`, {
        withCredentials: true,
      });
      alert("Movie deleted successfully!");
      onDelete?.();
    } catch (error) {
      console.error("Failed to delete movie:", error);
      alert("Failed to delete movie.");
    }
  };

  const handleUpdate = () => {
    navigate(`/update/${movieId}`, {
      state: { title, genre, director, releaseYear, description, image },
    });
  };

  return (
    <div className="card shadow-sm border-0 h-100 movie-card">
      {image && (
        <img
          src={`${BASEURL}/uploads/${image}`}
          className="card-img-top"
          alt={title}
          style={{ height: "220px", objectFit: "cover" }}
        />
      )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-primary">{title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {genre} | {releaseYear}
        </h6>
        <p className="card-text mb-1">
          <strong>Director:</strong> {director}
        </p>
        <p className="card-text small flex-grow-1">{description}</p>

        {currentUser?._id === createdBy?._id && (
          <div className="d-flex justify-content-between mt-2">
            <button
              onClick={handleDelete}
              className="btn btn-danger btn-sm w-50 me-1"
            >
              Delete
            </button>
            <button
              onClick={handleUpdate}
              className="btn btn-success btn-sm w-50 ms-1"
            >
              Update
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
