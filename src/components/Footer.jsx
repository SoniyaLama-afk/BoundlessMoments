import React from "react";
import "./component.css";
import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer-1">
          <h3>Boundless Moments Photography</h3>
          <br />
          <p>
            We are a team of passionate photographers capturing weddings,
            portraits and life's most meaningful moments.
          </p>
        </div>
        <div className="footer-2">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
            <li>
              <Link to="/experience">Experience</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/admin">Admin</Link>
            </li>
          </ul>
        </div>
        <div className="footer-3">
          <div>
            <a
              href="https://www.facebook.com/"
              style={{ color: "#FFBD59" }}
              target="_blank"
              rel="noopener"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="https://www.instagram.com/"
              style={{ color: "#FFBD59" }}
              target="_blank"
              rel="noopener"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.pinterest.com/"
              style={{ color: "#FFBD59" }}
              target="_blank"
              rel="noopener"
            >
              <i className="fab fa-pinterest"></i>
            </a>
            <a
              href="https://www.tiktok.com/"
              style={{ color: "#FFBD59" }}
              target="_blank"
              rel="noopener"
            >
              <i className="fa-brands fa-tiktok"></i>
            </a>
          </div>
          <p>Kathmandu, Nepal</p>
          <p>boundlessmoments80@gmail.com</p>
          <p>Phone: +977-9800000000</p>
          <p> @ 2025 Boundless Moments Photography. </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
