import "./Activities.css";

import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
  getActivities,
  addActivity,
  updateActivity,
  deleteActivity,
} from "../../services/activity.service";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [featured, setFeatured] = useState(false);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const data = await getActivities();
      setActivities(data);
    } catch (err) {
      toast.error("Failed to load activities");
    }
  };

  const clearForm = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setDate("");
    setTime("");
    setLocation("");
    setFeatured(false);
  };

  const saveActivity = async () => {
    if (!title || !description || !date || !time || !location) {
      toast.error("Fill all fields");
      return;
    }

    const data = {
      title,
      description,
      date,
      time,
      location,
      featured,
    };

    try {
      if (editingId) {
        await updateActivity(editingId, data);
        toast.success("Activity Updated");
      } else {
        await addActivity(data);
        toast.success("Activity Added");
      }

      clearForm();
      loadActivities();
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  const editActivity = (activity) => {
    setEditingId(activity._id);
    setTitle(activity.title);
    setDescription(activity.description);
    setDate(activity.date);
    setTime(activity.time);
    setLocation(activity.location);
    setFeatured(activity.featured);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this activity?")) return;

    try {
      await deleteActivity(id);
      toast.success("Activity Deleted");
      loadActivities();
    } catch (err) {
      toast.error("Delete Failed");
    }
  };

  return (
    <AdminLayout>
      <ToastContainer />

      <div className="activity-page">
        <div className="activity-form">
          <h2>{editingId ? "Edit Activity" : "Add Activity"}</h2>

          <input
            placeholder="Activity Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />

            Featured Activity
          </label>

          <button onClick={saveActivity}>
            {editingId ? "Update Activity" : "Save Activity"}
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

        <div className="activity-list">
          <h2>Activities</h2>

          {activities.map((activity) => (
            <div className="activity-card" key={activity._id}>
              <div>
                <h3>
                  {activity.title}

                  {activity.featured && (
                    <span className="featured">Featured</span>
                  )}
                </h3>

                <p>{activity.description}</p>

                <small>
                  📅 {activity.date} • {activity.time}
                </small>

                <br />

                <small>📍 {activity.location}</small>
              </div>

              <div className="activity-actions">
                <button
                  className="edit-btn"
                  onClick={() => editActivity(activity)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => remove(activity._id)}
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

export default Activities;