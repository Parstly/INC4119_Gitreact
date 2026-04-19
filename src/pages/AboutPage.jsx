import React from "react";
import ProfileCard from "../components/ProfileCard";
import SkillsList from "../components/SkillsList";

const AboutPage = () => {
  const skills = ["HTML/CSS", "JavaScript", "React", "Node.js", "Java", "Python", "C", "Pentesting", "Ethical Hacking", "Linux"];

  return (
    <div className="about-container">
      <h2>Self Introduction</h2>
      <ProfileCard />
      <SkillsList skills={skills} />
    </div>
  );
};

export default AboutPage; 