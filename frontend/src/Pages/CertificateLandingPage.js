// src/pages/CertificateLandingPage.js     /* Certificate Landing Page   By -Muklendra Pratap Rao */
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CertificateLandingPage.css";
import "../Pages/TestTemplate";
import "../Pages/CertificateCompletionPage";

const certificates = [
  // {
  //   name: "Test Template",
  //   icon: "🛠️",
  //   route: "/generate/timeperiod",
  //   description: "Generate Test Template",
  // },
  // {
  //   name: "Performa",
  //   icon: "📝",
  //   route: "/generate/testtemplate",
  //   description: "Generate Performa ",
  // },
  {
    name: "Completion Certificate",
    icon: "🎓",
    route: "/generate/completion",
    description: "Generate training completion certificate",
  },
  // {
  //   name: "Training Period",
  //   icon: "🏅",
  //   route: "/generate/appreciation",
  //   description: "Generate Training Period Certificate",
  // },
  // {
  //   name: "Sessional Performance",
  //   icon: "🏅",
  //   route: "/generate/appreciation",
  //   description: "Generate Sessional Performance Certificate",
  // },

];

const CertificateLandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="cert-landing-container">
      <h1 className="cert-title">🎫 Certificate Generator Portal</h1>
      <p className="cert-subtitle">Choose the certificate you want to generate</p>

      <div className="cert-grid">
        {certificates.map((cert, idx) => (
          <div
            key={idx}
            className="cert-card"
            onClick={() => navigate(cert.route)}
          >
            <div className="cert-icon">{cert.icon}</div>
            <h3 className="cert-name">{cert.name}</h3>
            <p className="cert-desc">{cert.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CertificateLandingPage;
