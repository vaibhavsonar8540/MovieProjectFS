const express = require("express");
const movieController = require("../controller/movie.controller");
const chechIsAuth = require("../middleware/Auth");
const upload = require("../db/multer");


const router = express.Router();

router.get("/test", movieController.test);


router.post("/create", chechIsAuth, upload.single("image"), movieController.create);

router.get("/fetchAllMovies", movieController.allMovies);
router.put("/updateMovie/:movieId",  upload.single("image"), movieController.updateMovie);
router.delete("/deleteMovie/:movieId",  movieController.deleteMovie);

module.exports = router;
