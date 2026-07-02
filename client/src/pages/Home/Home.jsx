import MainLayout from "../../layouts/MainLayout";

import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Gallery from "../../components/Gallery/Gallery";
import Activities from "../../components/Activities/Activities";
import Videos from "../../components/LatestVideos/LatestVideos";
import Announcement from "../../components/Announcements/Announcement";
import Contact from "../../components/Contact/Contact";

function Home() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Gallery />
      <Activities />
      <Videos />
      <Announcement />
      <Contact />
    </MainLayout>
  );
}

export default Home;