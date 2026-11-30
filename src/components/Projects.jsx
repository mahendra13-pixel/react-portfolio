function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <small className="text-success fw-bold">Django</small>
                <h4 className="card-title fw-bold mt-1">
                  Peaceful Boys Hostel Website
                </h4>
                <p className="card-text flex-grow-1">
                  Official website for Peaceful Boys Hostel in Jyotinagar,
                  Tokha, Kathmandu, showing hostel information, facilities, and
                  contact details.
                </p>
                <div className="mb-3 d-flex flex-wrap gap-2">
                  <span className="badge text-bg-light border">Django</span>
                  <span className="badge text-bg-light border">Python</span>
                  <span className="badge text-bg-light border">Bootstrap</span>
                </div>
                <div className="d-flex gap-2">
                  <a
                    href="https://peaceful-boys-hostel.onrender.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success btn-sm"
                  >
                    Live Demo
                  </a>
                  <a
                    href="https://github.com/mahendra13-pixel"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-dark btn-sm"
                  >
                    Code
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <small className="text-primary fw-bold">React</small>
                <h4 className="card-title fw-bold mt-1">Personal Portfolio</h4>
                <p className="card-text flex-grow-1">
                  A clean, static, and responsive portfolio website built with
                  React, Vite, and Bootstrap.
                </p>
                <div className="mb-3 d-flex flex-wrap gap-2">
                  <span className="badge text-bg-light border">React</span>
                  <span className="badge text-bg-light border">Vite</span>
                  <span className="badge text-bg-light border">Bootstrap</span>
                </div>
                <div>
                  <a
                    href="https://github.com/mahendra13-pixel"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-dark btn-sm"
                  >
                    Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <a
            href="https://github.com/mahendra13-pixel"
            target="_blank"
            rel="noreferrer"
            className="btn btn-hero"
          >
            Explore More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
