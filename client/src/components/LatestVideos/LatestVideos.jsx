import "./LatestVideos.css";

function LatestVideos() {
  return (
    <section className="latest-videos section" id="videos">
      <div className="latest-videos-shell">

        <div className="section-title">
          <span>YOUTUBE</span>
          <h2>Latest Lectures</h2>
        </div>

        <div className="latest-video-grid">

          <iframe
            src="https://www.youtube.com/embed/DSeQ4qv1YF4"
            title="YouTube"
            allowFullScreen
          ></iframe>

        </div>

      </div>
    </section>
  );
}

export default LatestVideos;