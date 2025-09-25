import React from "react";
import { Link } from "react-router-dom";
import profileImg from "./assets/profile.jpg";

function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <img src={profileImg} alt="Mejury" className="nav-img" />
          <h1 className="nav-title">Mejury Zvarevashe</h1>
        </div>
        <div className="navbar-right">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h2>Crafting Digital Experiences</h2>
        <p>Passionate about creating web applications that make a difference.</p>
      </header>
    </div>
  );
}

export default Home;