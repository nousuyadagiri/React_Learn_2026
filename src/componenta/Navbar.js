import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const NavStyles = ({ isActive }) => {
    return {
      textDecoration: isActive ? "none" : "underline",
      color: isActive ? "blue" : "black",
      fontWeight: isActive ? "Bold" : "Medium",
    };
  };

  return (
    <div className="App">
      <nav>
        <NavLink style={NavStyles} to={"/"}>
          Home
        </NavLink>
        <NavLink style={NavStyles} to={"/about"}>
          About
        </NavLink>
        <NavLink style={NavStyles} to={"/contact"}>
          Contact
        </NavLink>
        <NavLink style={NavStyles} to={"/projects"}>
          Projects
        </NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
