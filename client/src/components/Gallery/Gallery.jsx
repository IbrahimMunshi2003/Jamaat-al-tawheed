import "./Gallery.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";

function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await api.get("/gallery");
      console.log("Gallery Data:", res.data);
      setImages(res.data);
    } catch (error) {
      console.error("Gallery Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="gallery-section">
        <div className="gallery-header">
          <h2>Gallery</h2>
          <p>Loading images...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-header">
        <h2>Gallery</h2>
        <p>Moments from our Dawah Activities</p>

        <div className="gallery-scroll">
          {images.length === 0 ? (
            <p>No images uploaded yet.</p>
          ) : (
            images.map((img) => (
              <div className="gallery-card" key={img._id}>
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  loading="lazy"
                  onLoad={() =>
                    console.log("Loaded:", img.imageUrl)
                  }
                  onError={(e) => {
                    console.log("Image Failed:", img.imageUrl);
                    e.target.src =
                      "https://placehold.co/600x400?text=Image+Not+Found";
                  }}
                />

                <div className="gallery-overlay">
                  <h3>{img.title}</h3>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Gallery;