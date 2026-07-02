import "./Announcement.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";

function Announcement() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      const res = await api.get("/announcements");

      const published = res.data.filter(
        (item) => item.published === true
      );

      setAnnouncements(published);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="announcement section" id="announcement">
      <div className="gallery-header">

        <div className="section-title">
          <span>LATEST ANNOUNCEMENTS</span>
          <h2>Announcements</h2>
        </div>

        {announcements.length === 0 ? (
          <p style={{ textAlign: "center" }}>
            No announcements available.
          </p>
        ) : (
          announcements.map((item) => {
            const date = new Date(item.createdAt);

            return (
              <div
                className="announcement-card"
                key={item._id}
              >
                <div className="announcement-date">
                  <span>{date.getDate()}</span>
                  <small>
                    {date
                      .toLocaleString("en-US", {
                        month: "short",
                      })
                      .toUpperCase()}
                  </small>
                </div>

                <div className="announcement-content">
                  <h3>
                    {item.title}

                    {item.featured && (
                      <span
                        style={{
                          color: "#D4AF37",
                          marginLeft: "10px",
                        }}
                      >
                        ⭐
                      </span>
                    )}
                  </h3>

                  <p>{item.content}</p>

                  <p className="announcement-location">
                    Priority: {item.priority}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

export default Announcement;