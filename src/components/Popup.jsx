import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";

import grandeCert from "../images/certificates/grande-hospital.jpg";
import csitCert from "../images/certificates/bsc-csit.jpg";
import samayaCert from "../images/certificates/samaya-sutra.jpg";
import sipalayaCert from "../images/certificates/sipalaya-django.jpg";
import digitalCert from "../images/certificates/digital-pathshala.jpg";
import reactBeginnersCert from "../images/certificates/react-beginners.png";
import reactComponentsCert from "../images/certificates/react-components.png";
import reactProjectsCert from "../images/certificates/react-projects.png";

const certificates = [
  {
    image: grandeCert,
    title: "IT Officer - Assistant",
    description:
      "Grande International Hospital (IT Department) — April 4, 2026 to October 25, 2026.",
  },
  {
    image: csitCert,
    title: "B.Sc. CSIT Graduate",
    description:
      "Far Western University, Faculty of Science & Technology (2021 – 2025).",
  },
  {
    image: samayaCert,
    title: "IT Related Work (Precontractual)",
    description: "Samaya Sutra Media — October 28 to November 28, 2026.",
  },
  {
    image: sipalayaCert,
    title: "Python with Django Certificate",
    description:
      "Sipalaya Info Tech Pvt. Ltd. — 3-month course (Dec 28, 2025 to Apr 02, 2026). Cert. No: 1485.",
  },
  {
    image: digitalCert,
    title: "Python with Django Internship",
    description:
      "Digital Pathshala, Itahari — Completed internship from April 2, 2025 to July 2, 2025.",
  },
  {
    image: reactBeginnersCert,
    title: "ReactJS for Beginners",
    description:
      "Simplilearn SkillUP Certificate — Completed on November 28, 2026 (Code: 11092488).",
  },
  {
    image: reactComponentsCert,
    title: "Getting Started with ReactJS Components",
    description:
      "Simplilearn SkillUP Certificate — Completed on November 28, 2026 (Code: 11092699).",
  },
  {
    image: reactProjectsCert,
    title: "ReactJS Projects For Beginners",
    description:
      "Simplilearn SkillUP Certificate — Completed on November 28, 2026 (Code: 11092887).",
  },
];

// Appears every 10 seconds and hides after 5 seconds.
const EVERY_MS = 10000;
const VISIBLE_MS = 5000;
// Large viewer closes by itself after 1 minute.
const BIG_MS = 60000;

function Popup() {
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [big, setBig] = useState(null); // the certificate shown in the large viewer

  useEffect(() => {
    let hideTimer;
    const showTimer = setInterval(() => {
      setIndex((i) => (i + 1) % certificates.length);
      setVisible(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setVisible(false), VISIBLE_MS);
    }, EVERY_MS);

    return () => {
      clearInterval(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Auto-close the large viewer after 1 minute
  useEffect(() => {
    if (!big) return;
    const t = setTimeout(() => setBig(null), BIG_MS);
    return () => clearTimeout(t);
  }, [big]);

  const cert = index >= 0 ? certificates[index] : null;

  return (
    <>
      {/* SMALL POPUP (same as before) */}
      {cert && (
        <aside className={`popup ${visible ? "show" : ""}`}>
          <button
            className="popup-close"
            onClick={() => setVisible(false)}
            aria-label="Close certificate popup"
          >
            <FaTimes />
          </button>

          <img
            src={cert.image}
            alt={cert.title}
            className="popup-img popup-img-click"
            title="Click to view larger"
            onClick={() => setBig(cert)}
          />

          <div>
            <strong className="d-block mb-1">{cert.title}</strong>
            <p className="mb-1 small text-muted">{cert.description}</p>
          </div>

          {/* key restarts the 5 second countdown bar for each certificate */}
          <span key={index} className="popup-bar" />
        </aside>
      )}

      {/* LARGE VIEWER */}
      {big && (
        <div className="big-backdrop" onClick={() => setBig(null)}>
          <div className="big-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="big-close"
              onClick={() => setBig(null)}
              aria-label="Close large view"
            >
              <FaTimes />
            </button>

            <img src={big.image} alt={big.title} className="big-img" />

            <div className="p-3 text-center">
              <strong className="d-block">{big.title}</strong>
              <small className="text-muted">{big.description}</small>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Popup;