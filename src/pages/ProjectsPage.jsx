import React from "react";
import ProjectCard from "../components/ProjectCard";
import sampleImage from "../assets/calcu.png";

/**
 * 프로젝트 페이지 컴포넌트
 * 사용자의 프로젝트들을 카드 형태로 보여주는 페이지
 */
const ProjectsPage = () => {
  const projects = [
    {
      title: "my project 1",
      description: "Calculator app built with React",
      image: sampleImage,
    },
    {
      title: "my project 2",
      description: "Scrabble game built with Java",
      link: "https://github.com/Parstly/scrabble.git",
    },
    {
      title: "my project 3",
      description: "Dominoes game built with Java",
      link: "https://github.com/Parstly/dominos.git",
    },
  ];

  return (
    <div className="projects-container">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
            link={project.link}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
