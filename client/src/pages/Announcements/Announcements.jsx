import "./Announcements.css";

import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
  getAnnouncements,
  addAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../../services/announcement.service";

function Announcements() {
  const [announcements, setAnnouncements] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [priority, setPriority] = useState("Low");

  const [featured, setFeatured] = useState(false);

  const [published, setPublished] = useState(true);

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    const data = await getAnnouncements();
    setAnnouncements(data);
  };

  const clearForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setPriority("Low");
    setFeatured(false);
    setPublished(true);
  };

  const saveAnnouncement = async () => {
    if (!title || !content) {
      toast.error("Fill all fields");
      return;
    }

    const data = {
      title,
      content,
      priority,
      featured,
      published,
    };

    if (editingId) {
      await updateAnnouncement(editingId, data);
      toast.success("Announcement Updated");
    } else {
      await addAnnouncement(data);
      toast.success("Announcement Added");
    }

    clearForm();
    loadAnnouncements();
  };

  const editAnnouncement = (item) => {
    setEditingId(item._id);

    setTitle(item.title);
    setContent(item.content);

    setPriority(item.priority);

    setFeatured(item.featured);

    setPublished(item.published);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete announcement?")) return;

    await deleteAnnouncement(id);

    toast.success("Deleted");

    loadAnnouncements();
  };

  return (
    <AdminLayout>
      <ToastContainer />

      <div className="announcement-page">
        <div className="announcement-form">
          <h2>
            {editingId ? "Edit Announcement" : "Add Announcement"}
          </h2>

          <input
            placeholder="Announcement Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Announcement"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <label>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Featured
          </label>

          <label>
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
            />
            Published
          </label>

          <button onClick={saveAnnouncement}>
            {editingId ? "Update Announcement" : "Save Announcement"}
          </button>

          {editingId && (
            <button
              className="cancel-btn"
              onClick={clearForm}
            >
              Cancel
            </button>
          )}
        </div>

        <div className="announcement-list">
          <h2>Announcements</h2>

          {announcements.map((item) => (
            <div
              className="announcement-card"
              key={item._id}
            >
              <div>
                <h3>
                  {item.title}

                  <span
                    className={`priority ${item.priority.toLowerCase()}`}
                  >
                    {item.priority}
                  </span>
                </h3>

                <p>{item.content}</p>

                <small>
                  {item.featured && "⭐ Featured "}
                  {item.published
                    ? "✅ Published"
                    : "❌ Draft"}
                </small>
              </div>

              <div className="announcement-actions">
                <button
                  className="edit-btn"
                  onClick={() => editAnnouncement(item)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => remove(item._id)}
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

export default Announcements;