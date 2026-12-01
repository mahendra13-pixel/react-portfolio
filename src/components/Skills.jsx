function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container text-center">
        <h2 className="section-title">Skills</h2>

        <div className="row g-3 justify-content-center">
          <div className="col-md-5">
            <div className="card h-100 p-3">
              <h5 className="fw-bold mb-3">IT SUPPORT</h5>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <span className="badge text-bg-success fs-6">IT Support</span>
                <span className="badge text-bg-success fs-6">Troubleshooting</span>
                <span className="badge text-bg-success fs-6">Hardware &amp; Software</span>
                <span className="badge text-bg-success fs-6">Printer Support</span>
                <span className="badge text-bg-success fs-6">OS Installation</span>
                <span className="badge text-bg-success fs-6">Computer Setup</span>
                <span className="badge text-bg-success fs-6">MS Office 365</span>
                <span className="badge text-bg-dark fs-6">Networking</span>
                <span className="badge text-bg-dark fs-6">LAN</span>
                <span className="badge text-bg-dark fs-6">Access Points</span>
                <span className="badge text-bg-dark fs-6">Switch</span>
                <span className="badge text-bg-dark fs-6">Router</span>
                <span className="badge text-bg-dark fs-6">Wi-Fi Setup</span>
                <span className="badge text-bg-dark fs-6">Network Cabling</span>
                <span className="badge text-bg-secondary fs-6">Hospital Information Systems</span>
                <span className="badge text-bg-secondary fs-6">Inventory &amp; Asset Management</span>
                <span className="badge text-bg-secondary fs-6">Linux (Familiar)</span>
              </div>
            </div>
          </div>

          <div className="col-md-5">
            <div className="card h-100 p-3">
              <h5 className="fw-bold mb-3">Backend &amp; Tools</h5>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <span className="badge text-bg-success fs-6">Python</span>
                <span className="badge text-bg-success fs-6">Django</span>
                <span className="badge text-bg-dark fs-6">PostgreSQL</span>
                <span className="badge text-bg-dark fs-6">Git</span>
                <span className="badge text-bg-dark fs-6">GitHub</span>
                <span className="badge text-bg-dark fs-6">React</span>
                <span className="badge text-bg-dark fs-6">Bootstrap</span>
                <span className="badge text-bg-dark fs-6">HTML5</span>
                <span className="badge text-bg-dark fs-6">CSS</span>           
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
