const express = require("express");
const {
  getAllVideos,
  createNewVideo,
} = require("../controller/videoController");

const videoRoute = express.Router();

videoRoute.get("/getAllVideos", getAllVideos);
videoRoute.post("/newVideo", createNewVideo);

module.exports = videoRoute;
