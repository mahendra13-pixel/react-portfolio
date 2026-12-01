import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";

import grandeCert from "../images/certificates/grande-hospital.jpg";
import csitCert from "../images/certificates/bsc-csit.jpg";
import samayaCert from "../images/certificates/samaya-sutra.jpg";
import grandeeCert from "../images/certificates/grandee.jpg";
import samaya2Cert from "../images/certificates/samaya.jpg";
import bscCert from "../images/certificates/bsc.jpg";
import cCert from "../images/certificates/c.jpg";
import eCert from "../images/certificates/e.jpg";
import nCert from "../images/certificates/n.jpg";
import sipalayaCert from "../images/certificates/sipalaya-django.jpg";
import digitalCert from "../images/certificates/digital-pathshala.jpg";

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
      image: grandeeCert,
      title: "IT OFFICER-ASSISTANT",
      description: "Grande International Hospital (IT Department) — April 4, 2026 to October 25, 2026.",
    },
    {
    image: samaya2Cert,
    title: "IT Related Work (Precontractual)",
    description: "Samaya Sutra Media — October 28 to November 28, 2026.",
  },
  {
    image: bscCert,
    title: "B.Sc. CSIT Graduate",
    description:
      "Far Western University, Faculty of Science & Technology (2021 – 2025).",
  },
  {
  image: cCert,
  title: "Introduction to Computer Fundamentals",
  description:
    "Simplilearn SkillUP — Online course completed on November 30, 2026. Cert. Code: 11104098.",
},
  {
    image: eCert,
    title: "Introduction to MS Excel",
    description:
      "Simplilearn SkillUP (Powered by Microsoft) — Online course completed on December 1, 2026. Cert. Code: 11104700.",
  },
  {
    image: nCert,
    title: "Introduction to Computer Networking",
    description:
      "Simplilearn SkillUP — Online course completed on November 30, 2026. Cert. Code: 11102325.",
  },
  {
      image: grandeeCert,
      title: "IT OFFICER-ASSISTANT",
      description: "Grande International Hospital (IT Department) — April 4, 2026 to October 25, 2026.",
    },
    {
    image: eCert,
    title: "B.Sc. CSIT Graduate",
    description:
      "Far Western University, Faculty of Science & Technology (2021 – 2025).",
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