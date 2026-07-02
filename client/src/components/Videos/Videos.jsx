import "./Videos.css";

import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
  addVideo,
  getVideos,
  deleteVideo,
} from "../../services/video.service";

function Videos() {
  const [videos, setVideos] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    videoId: "",
    speaker: "",
    category: "Lecture",
    featured: false,
  });

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const res = await getVideos();
      setVideos(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const submit = async () => {
    if (!form.title || !form.videoId) {
      toast.error("Title and Video ID are required");
      return;
    }

    try {
      await addVideo(form);

      toast.success("Video Added");

      setForm({
        title: "",
        description: "",
        videoId: "",
        speaker: "",
        category: "Lecture",
        featured: false,
      });

      loadVideos();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this video?")) return;

    await deleteVideo(id);

    toast.success("Deleted");

    loadVideos();
  };

  return (
    <AdminLayout>

      <ToastContainer />

      <div className="admin-video-page">

        <div className="admin-video-form">

          <h2>Videos Manager</h2>

          <input
            placeholder="Video Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            placeholder="YouTube Video ID"
            value={form.videoId}
            onChange={(e) =>
              setForm({ ...form, videoId: e.target.value })
            }
          />

          <input
            placeholder="Speaker"
            value={form.speaker}
            onChange={(e) =>
              setForm({ ...form, speaker: e.target.value })
            }
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <label>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) =>
                setForm({
                  ...form,
                  featured: e.target.checked,
                })
              }
            />

            Featured
          </label>

          <button onClick={submit}>
            Save Video
          </button>

        </div>

        <div className="admin-video-grid">

          {videos.map((video) => (

            <div
              className="admin-video-card"
              key={video._id}
            >

              <img
                src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                alt={video.title}
              />

              <div className="admin-video-content">

                <h3>{video.title}</h3>

                <p>{video.speaker}</p>

                <span>{video.category}</span>

                {video.featured && (
                  <div className="admin-featured">
                    Featured
                  </div>
                )}

                <button
                  className="admin-watch-btn"
                  onClick={() =>
                    window.open(
                      `https://youtu.be/${video.videoId}`,
                      "_blank"
                    )
                  }
                >
                  Watch
                </button>

                <button
                  className="admin-delete-btn"
                  onClick={() => remove(video._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </AdminLayout>
  );
}

export default Videos;