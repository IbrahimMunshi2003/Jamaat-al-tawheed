import Gallery from "../models/Gallery.js";
import imagekit from "../Config/imagekit.js";

// =============================
// Upload Image
// =============================

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image selected",
      });
    }

    const fileName = `${Date.now()}-${req.file.originalname}`;
    const fileData = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result = await imagekit.upload({
  file: `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
  fileName: Date.now() + "-" + req.file.originalname,
  folder: "/gallery",
  useUniqueFileName: true,
});

    const image = await Gallery.create({
      title: req.body.title,
      description: req.body.description,
      imageUrl: result.url,
      imageId: result.fileId,
    });

    res.status(201).json({
      success: true,
      image,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =============================
// Get All Images
// =============================

export const getImages = async (req, res) => {

  try {

    const images = await Gallery.find().sort({ createdAt: -1 });

    res.json(images);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// =============================
// Delete Image
// =============================

export const deleteImage = async (req, res) => {

  try {

    const image = await Gallery.findById(req.params.id);

    if (!image) {

      return res.status(404).json({
        message: "Image not found",
      });

    }

    await imagekit.deleteFile(image.imageId);

    await image.deleteOne();

    res.json({
      success: true,
      message: "Image deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};