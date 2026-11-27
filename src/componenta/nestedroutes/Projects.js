import React from "react";
import { Link, useNavigate, Outlet } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Projects</h1>
      <nav>
        <Link to={"/projects/newprojects"}>NewProjects</Link>
        <Link to={"/projects/oldprojects"}>OldProjects</Link>
      </nav>
      <Outlet />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
};

export default Projects;
