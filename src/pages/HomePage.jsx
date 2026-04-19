import React from "react";
import FeatureCard from "../components/FeatureCard";

const HomePage = () => {
  const features = [
    {
      title: "Introduction",
      description: "This is my introduction.",
    },
    {
      title: "Projects",
      description: "Here are some projects I've worked on.",
    },
    {
      title: "Contact",
      description: "Here's how you can get in touch with me.",
    },
    {
      title: "Your Desired Feature",
      description: "Let me know what you'd like to see next!",
    },
  ];

  return (
    <div className="home-container">
      <h2>Welcome!</h2>
      <p>This website is a personal portfolio built with React.</p>
      <div className="features">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
