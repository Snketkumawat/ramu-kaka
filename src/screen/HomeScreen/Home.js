import React from "react";
import HeroSection from "../../components/Home/Hero.jsx";
import HeroServices from "../../components/Home/HeroServices.jsx";
import GetInTouch from "../../components/Home/GetInTouch.jsx";
import AlternateSection from "../../components/Home/AlternateSection.jsx";
import { alternateSection } from "../../utils/contVarible.js";
import QuickServices from "../../components/Home/QuickServices";
import OurHappyCustomer from "../../components/OurHappyCustomer/OurHappyCustomer.js";

const HomeScreen = () => {
  return (
    <>
      <HeroSection />
      <HeroServices />
      <QuickServices />

      {alternateSection.map((section, index) => (
        <AlternateSection
          key={index}
          title={section.title}
          description={section.description}
          ctas={section.ctas}
          image={section.image}
          reverse={section.reverse}
        />
      ))}

      <OurHappyCustomer />
      <GetInTouch />
    </>
  );
};

export default React.memo(HomeScreen);
