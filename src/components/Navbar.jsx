import React from "react";
import { NavLink } from "react-router-dom";
import "./component.css";
import logo from "./logo.png";

const Navbar = () => {
  return (
    <div className="navbar">
      <img className="logo" src={logo} alt="" />
      <nav style={{display:"flex", gap:"100px"}}>
        <ul className="navi">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/gallery"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/experience"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Experience
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Contact
            </NavLink>
          </li>
        </ul>
      
      
        <NavLink
          to="/admin"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          <i className="fa-solid fa-user" style={{color:"white"}}></i>
        </NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
