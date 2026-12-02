import { useState } from "react";
import { FaGithub, FaFileAlt } from "react-icons/fa";
import ppImage from "../images/pp.jpg";

function Home() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  function go(id) {
    setActive(id);
    setOpen(false);
  }

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-success" href="#home">
            Mahendra Kunwar
          </a>

          {/* hamburger button */}
          <button className="navbar-toggler" onClick={() => setOpen(!open)}>
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={open ? "collapse navbar-collapse show" : "collapse navbar-collapse"}>
            <div className="navbar-nav ms-auto">
              <a href="#home" onClick={() => go("home")} className={active === "home" ? "nav-link nav-green active" : "nav-link nav-green"}>Home</a>
              <a href="#about" onClick={() => go("about")} className={active === "about" ? "nav-link nav-green active" : "nav-link nav-green"}>About</a>
              <a href="#skills" onClick={() => go("skills")} className={active === "skills" ? "nav-link nav-green active" : "nav-link nav-green"}>Skills</a>
              <a href="#projects" onClick={() => go("projects")} className={active === "projects" ? "nav-link nav-green active" : "nav-link nav-green"}>Projects</a>
              <a href="#projects" onClick={() => go("experience")} className={active === "projects" ? "nav-link nav-green active" : "nav-link nav-green"}>Experience</a>
              <a href="https://mahendrastore.onrender.com/inventory/contact/?_t=1796199187549" target="_blank" rel="noopener noreferrer" className="nav-link nav-green">Contact</a>
              <a href="https://mahendrastore.onrender.com/inventory/contact/?_t=https://mahendrastore.onrender.com/inventory/testimonials/?_t=1796199232797" target="_blank" rel="noopener noreferrer" className="nav-link nav-green">Reviews</a>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header
        id="home"
        className="hero d-flex flex-column justify-content-center align-items-center text-center"
      >
        <img
          src={ppImage}
          alt=""
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-contain opacity-25 pe-none"
        />

        <div className="container position-relative" style={{ zIndex: 1 }}>
          <h1 className="display-6 text-uppercase mb-3">
            <strong>Hello, I'm Mahendra Kunwar.</strong> I'm a IT Officer-Assitant and IT support Technician 
          </h1>
          <p className="lead mb-4">
            I am a well experienced in IT support works and had a experience in it.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <a
              href="https://mahendrastore.onrender.com/link_store/?view=36&category=8&_t=1796035633645"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaFileAlt className="me-1" /> VIEW MY CV
            </a>
            <a
              href="https://mahendrastore.onrender.com/link_store/?category=6&_t=1796041101877"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaFileAlt className="me-1" />MY WORKS
            </a>
            <a
              href="https://mahendrastore.onrender.com/inventory/testimonials/?_t=1796111934481"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaFileAlt className="me-1" /> REVIEWS
            </a>
            <a
              href="https://mahendrastore.onrender.com/inventory/contact/?_t=1796111999568"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaFileAlt className="me-1" /> CONTACT ME
            </a>
            <a
              href="https://mahendrastore.onrender.com/link_store/?category=9&_t=1796100011022"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaFileAlt className="me-1" /> REMAINING EXPERIENCE CERTIFICATE
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

export default Home;