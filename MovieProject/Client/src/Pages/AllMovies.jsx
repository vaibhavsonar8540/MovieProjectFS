import React, { useState, useEffect } from "react";
import MovieCard from "../Component/MovieCard";
import axios from "axios";

const BASEURL = import.meta.env.VITE_BASEURL;

const AllMovies = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [movies, setMovies] = useState([]);

  const getDataFromServer = async () => {
    try {
      const res = await axios.get(`${BASEURL}/movie/fetchAllMovies`, {
        withCredentials: true,
      });
      setMovies(res.data.movies);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    if (currentUser?._id) {
      getDataFromServer();
    }
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">All Movies</h1>
      <div className="row g-4">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie._id} className="col-lg-4 col-md-6 col-sm-12">
              <MovieCard
                movieId={movie._id}
                title={movie.title}
                genre={movie.genre}
                director={movie.director}
                releaseYear={movie.releaseYear}
                description={movie.description}
                image={movie.image}
                createdBy={movie.createdBy}
                onDelete={getDataFromServer}
              />
            </div>
          ))
        ) : (
          <p className="text-center">No movies found.</p>
        )}
      </div>
    </div>
  );
};

export default AllMovies;
