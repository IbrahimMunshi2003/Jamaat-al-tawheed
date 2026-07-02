import "./Gallery.css";

import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
  uploadGalleryImage,
  getGalleryImages,
  deleteGalleryImage,
} from "../../services/gallery.service";

function Gallery() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const res = await getGalleryImages();
      setGallery(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load gallery");
    }
  };

  const upload = async () => {
    if (!image) {
      toast.error("Please select an image");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", image);

    try {
      await uploadGalleryImage(formData);

      toast.success("Image Uploaded Successfully");

      setTitle("");
      setDescription("");
      setImage(null);

      document.getElementById("gallery-image").value = "";

      loadGallery();
    } catch (err) {
      console.log(err);
      toast.error("Upload Failed");
    }
  };

  const removeImage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmDelete) return;

    try {
      await deleteGalleryImage(id);

      toast.success("Image Deleted");

      loadGallery();
    } catch (err) {
      console.log(err);
      toast.error("Delete Failed");
    }
  };

  return (
    <AdminLayout>
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="gallery-page">
        <div className="upload-form">
          <h2>Gallery Manager</h2>

          <input
            type="text"
            placeholder="Image Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Image Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            id="gallery-image"
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <button onClick={upload}>Upload Image</button>
        </div>

        <div className="gallery-list">
          {gallery.length === 0 ? (
            <div className="empty-gallery">
              <h3>No Images Uploaded Yet</h3>
            </div>
          ) : (
            gallery.map((item) => (
              <div className="gallery-item" key={item._id}>
                <img src={item.imageUrl} alt={item.title} />

                <div className="gallery-content">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <button onClick={() => removeImage(item._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default Gallery;