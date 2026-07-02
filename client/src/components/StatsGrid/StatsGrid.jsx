import DashboardCard from "../DashboardCard/DashboardCard";

function StatsGrid() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px",
      }}
    >
      <DashboardCard title="Gallery" value="0 Images" />
      <DashboardCard title="Videos" value="0 Videos" />
      <DashboardCard title="Activities" value="0 Activities" />
      <DashboardCard title="Messages" value="0 Messages" />
    </div>
  );
}

export default StatsGrid;