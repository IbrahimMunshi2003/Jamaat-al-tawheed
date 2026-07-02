import api from "../api/axios";

export const uploadGalleryImage = (formData) =>
  api.post("/gallery", formData);

export const getGalleryImages = () =>
  api.get("/gallery");

export const deleteGalleryImage = (id) =>
  api.delete(`/gallery/${id}`);