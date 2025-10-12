import React from "react";
import "./NavBar.css";
import logo from "../../assets/logo.png";

const NavBar = () => {
  return (
    <nav className="container">
      <img src={logo} alt="Logo" style={{ height: "50px" }} className="logo"/>
      <ul>
        <li>Home</li>
        <li>Program</li>
        <li>About us</li>
        <li>Testimonials</li>
        <li><button className="btn">Contact us</button></li>
      </ul>
    </nav>
  );
};

export default NavBar;
