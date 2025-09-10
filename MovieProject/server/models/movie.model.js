const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    genre: { 
      type: String, 
      required: true 
    },
    director: { 
      type: String,
       required: true 
      },
    releaseYear: { 
      type: Number,
       required: true 
      },
    description: { 
      type: String,
       required: true 
      },
    image: { 
      type: String 
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true, // ✅ to enforce ownership
    },
  },
  { timestamps: true, versionKey: false }
);

const movieModel = mongoose.model("movie", movieSchema);
module.exports = movieModel;
