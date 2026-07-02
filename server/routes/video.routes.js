import express from "express";

import {
  addVideo,
  getVideos,
  deleteVideo,
} from "../controllers/video.controller.js";

const router = express.Router();

router.post("/", addVideo);

router.get("/", getVideos);

router.delete("/:id", deleteVideo);

export default router;