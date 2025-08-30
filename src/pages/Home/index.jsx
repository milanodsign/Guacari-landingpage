import React from "react";
import Hero from "../../components/Hero";
import WhatWeDoForYou from "../../components/WhatWeDoForYou";
import BannerMiddle from "../../components/BannerMiddle";
import SliderMiddle from "../../components/SliderMiddle";
import AboutUs from "../../components/AboutUs";
import ProcessSteps from "../../components/ProcessSteps";
import InnovationFocus from "../../components/InnovationFocus";
import EducationalResources from "../../components/EducationalResources";
import CommunityNewsletter from "../../components/CommunityNewsletter";
import Partnerships from "../../components/Partnerships";
import EventCountdown from "../../components/EventCountdown";
import NewsSection from "../../components/NewsSection";
import VideoSection from "../../components/VideoSection";

const Home = () => {
  return (
    <>
      <Hero />
      <WhatWeDoForYou />
      <BannerMiddle />
      <SliderMiddle />
      <AboutUs />
      <ProcessSteps />
      <InnovationFocus />
      <EducationalResources />
      <CommunityNewsletter />
      <Partnerships />
      <EventCountdown />
      <NewsSection />
      <VideoSection />
    </>
  );
};

export default Home;
