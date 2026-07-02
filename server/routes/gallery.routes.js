import express from "express";

import upload from "../middleware/upload.middleware.js";

import {
  uploadImage,
  getImages,
  deleteImage,
} from "../controllers/gallery.controller.js";

const router = express.Router();

router.get("/", getImages);

router.post("/", upload.single("image"), uploadImage);

router.delete("/:id", deleteImage);

export default router;