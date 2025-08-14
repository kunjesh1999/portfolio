// import React, { useEffect } from "react";
// import './App.css';

// // import { useEffect } from 'react';
// function Header() {

//   return (
//     <div className="header">
//       <a href="#home" className="logo">
//         <span>JATIN SUTARIYA</span>
//       </a>
//       <i className="bx bx-menu" id="menu-icon"></i>
//       <nav className="navbar">
//         <a href="#Home">Home</a>
//         <a href="#Education">Education</a>
//         <a href="#Experience">Experience</a>
//         <a href="#About">About</a>
//         <a href="#Contact">Contact</a>
//       </nav>
//     </div>
//   );
// }

// export default Header;


import React, { useEffect, useRef, useState } from "react";
import "./App.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef(null);

  const sections = ["Home", "Education", "Experience", "About", "Contact"];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const offset = section.offsetTop - 150;
          const height = section.offsetHeight;
          if (scrollY >= offset && scrollY < offset + height) {
            setActiveSection(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="header">
      <a href="#Home" className="logo">
        <span>Falguni Patel</span>
      </a>

      <i
        className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`}
        id="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      ></i>

      <nav
        className={`navbar ${menuOpen ? "active" : ""}`}
        ref={navRef}
      >
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? "active" : ""}
          >
            {id}
          </a>
        ))}
      </nav>
    </div>
  );
}

export default Header;

