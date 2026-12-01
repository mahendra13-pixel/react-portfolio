import ppImage from "../images/pp.jpg";
import { FaFileAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="row align-items-center g-4">
          <div className="col-md-8">
            <p className="fs-5">
              I am Mahendra Kunwar, a B.Sc. CSIT graduate and an IT Assistant Officer
              who has worked at Grande International Hospital, Kathmandu. I am
              experienced in day-to-day IT work, including MS Office 365 support,
              computer hardware, software and printer support, operating system
              installation, LAN connectivity, networking (access points, switches,
              routers and Wi-Fi configuration), network cabling and troubleshooting,
              hospital information systems, and IT inventory and asset management.
            </p>
            <p className="fs-5">
              I enjoy building clean, simple, and responsive websites and web
              applications. Feel free to reach out to me by email below.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&to=mtimekookie@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              GMAIL
            </a>
            <a href="tel:+9779742386629" className="btn btn-hero d-md-none">
              <FaPhoneAlt className="me-1" /> Call
            </a>

            {/* WhatsApp: same number, all devices */}
            <a
              href="https://wa.me/9779742386629"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaWhatsapp className="me-1" /> WhatsApp
            </a>
            <a
              href="https://mahendrastore.onrender.com/ai/developer/?_t=1796112250177"
              target="_blank"
              rel="noreferrer"
              className="btn btn-hero"
            >
              <FaWhatsapp className="me-1" /> MORE-INFO
            </a>

          </div>

          <div className="col-md-4 text-center">
            <img
              src={ppImage}
              alt="Mahendra Kunwar"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
