import "./Activities.css";

function Activities() {
  const activities = [
    {
      title: "Weekly Classes",
      description: "Regular Qur'an and Sunnah classes for brothers and sisters."
    },
    {
      title: "Public Lectures",
      description: "Islamic lectures by qualified speakers on various topics."
    },
    {
      title: "Youth Programs",
      description: "Special programs designed to educate and inspire young Muslims."
    },
    {
      title: "Book Distribution",
      description: "Distribution of authentic Islamic books and pamphlets."
    },
    {
      title: "Da'wah Campaigns",
      description: "Inviting people towards Tawheed with wisdom and knowledge."
    },
    {
      title: "Community Service",
      description: "Supporting the community through beneficial initiatives."
    }
  ];

  return (
    <section className="activities section" id="activities">
      <div className="gallery-header">
        <div className="section-title">
          <span>OUR ACTIVITIES</span>
          <h2>What We Do</h2>
        </div>

        <div className="activities-grid">
          {activities.map((activity, index) => (
            <div className="activity-card" key={index}>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Activities;