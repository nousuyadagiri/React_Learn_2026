import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./componenta/Home";
import About from "./componenta/About";
import Contact from "./componenta/Contact";
import Projects from "./componenta/nestedroutes/Projects";
import OldProjects from "./componenta/nestedroutes/OldProjects";
import NewProjects from "./componenta/nestedroutes/NewProjects";
import NotFound from "./componenta/NotFound";

const Routing = () => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />}>
          <Route index element={<NewProjects />} />
          <Route path="oldprojects" element={<OldProjects />} />
          <Route path="newprojects" element={<NewProjects />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default Routing;
