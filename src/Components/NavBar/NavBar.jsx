import React from "react";
import "./NavBar.css";
import logo from "../../assets/logo.png";
import menu_icon from '../../assets/menu-icon.png'
import { useState, useEffect, useRef } from "react";
import { Link, Element } from "react-scroll";

const NavBar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);
  const toggleMobileMenu = ()=>{
    mobileMenu?setMobileMenu(false):setMobileMenu(true);
  }
  return (
    <nav className={sticky == true ? "container dark-nav" : "container"}>
      <img src={logo} alt="Logo" style={{ height: "50px" }} className="logo" />
      <ul className={mobileMenu?"":"hide-mobile-menu"}>
        <li>
          <Link to="hero" smooth={true} duration={200} offset={0}>
            Home
          </Link>
          </li>
        <li>
          <Link to="program" smooth={true} duration={200} offset={-260}>
            Program
          </Link>
          </li>
        <li>
          <Link to="about" smooth={true} duration={200} offset={-150}>
            About us
          </Link>
          </li>
          <Link to="campus" smooth={true} duration={200} offset={-260}>
            Campus
          </Link>
        <li>
          <Link to="testimonials" smooth={true} duration={200} offset={-260}>
            Testimonials
          </Link>
        </li>
        <li>
          <button className="btn">
          <Link to="contact" smooth={true} duration={260} offset={-260}>
            Contact us
          </Link>
          </button>
        </li>
      </ul>
      <img src={menu_icon} alt="" className="menu-icon" onClick={toggleMobileMenu}/>
    </nav>
  );
};

export default NavBar;
