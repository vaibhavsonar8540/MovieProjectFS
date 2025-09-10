const movieModel = require("../models/movie.model");


module.exports.test = (req, res) => {
  res.send("movie route is working");
};


module.exports.create = async (req, res) => {
  const { title, genre, director, releaseYear, description } = req.body;

  if (!title || !genre || !director || !releaseYear || !description) {
    return res.status(400).send({ message: "All fields are required" });
  }

  try {
    const isExistMovie = await movieModel.findOne({ title });
    if (isExistMovie) {
      return res
        .status(400)
        .send({ message: "Movie is already posted or created" });
    }

    const movie = await movieModel.create({
      ...req.body,
      createdBy: req.user._id, // ✅ owner ID
      image: req.file ? req.file.filename : null, // ✅ store image
    });

    res.status(201).send({ message: "Movie posted successfully", movie });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};


module.exports.allMovies = async (req, res) => {
  try {
    const getAllMovies = await movieModel.find({}).populate("createdBy", "name email");
    res.status(200).send({ message: "Movies fetched successfully", movies: getAllMovies });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports.updateMovie = async (req, res) => {
  const { movieId } = req.params;

  try {
    const movie = await movieModel.findById(movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    if (movie.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this movie" });
    }

    if (req.file) req.body.image = req.file.filename;

    const updatedMovie = await movieModel.findByIdAndUpdate(
      movieId,
      { $set: { ...req.body } },
      { new: true }
    );
    res.status(200).json({ message: "Movie updated successfully", updatedMovie });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete movie only if user owns it
module.exports.deleteMovie = async (req, res) => {
  const { movieId } = req.params;

  try {
    const movie = await movieModel.findById(movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    if (movie.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this movie" });
    }

    const deletedMovie = await movieModel.findByIdAndDelete(movieId);
    res.status(200).send({ message: "Movie deleted successfully", deletedMovie });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
