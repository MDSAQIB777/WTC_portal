                         /**About Page made by Muklendra Pratap Rao */
/**Updated by Ayush Pal */
import React from "react";
import "../styles/AboutPage.css";
import saqibImg from "../assets/saqib.jpg";
import muklendraImg from "../assets/muklendra.jpg";
import abhinavImg from "../assets/abhinav.jpg";
import harshImg from "../assets/harsh.jpg";
import sahilImg from "../assets/sahil.jpg";
import ayushPalImg from "../assets/ayush_pal.jpg";
import jindalImg from "../assets/jindal.jpg";
import adityaImg from "../assets/aditya.jpg";
import Alok from "../assets/Alok.jpeg";
import director from "../assets/director.jpeg";
import Mnan from "../assets/Mnan.jpeg";

const developers = [
  { name: "Mohammad Sahil", role: "Backend Developer", type: "backend", image: sahilImg },
  { name: "Ayush Pal", role: "Backend Developer", type: "backend", image: ayushPalImg },
  { name: "Ayush Jindal", role: "Backend Developer", type: "backend", image: jindalImg },
  { name: "Aditya Kant Kushwaha", role: "Backend Developer", type: "backend", image: adityaImg },
  { name: "Mohammad Saqib", role: "Frontend Developer", type: "frontend", image: saqibImg },
  { name: "Muklendra Pratap Rao", role: "Frontend Developer", type: "frontend", image: muklendraImg },
  { name: "Abhinav Chaurasia", role: "Frontend Developer", type: "frontend", image: abhinavImg },
  { name: "Harsh Singh", role: "Frontend Developer", type: "frontend", image: harshImg }
];

const AboutPage = () => {
  return (
    <div className="about-page">
      <h1 className="about-title">🚀 Meet the Team Behind WTC Portal</h1>
      <p className="about-subtitle">We are passionate developers making Indian Railways smarter & digital.</p>

      {/* Leadership Section */}
      <div className="leadership-section">
        <h2 className="leadership-heading">🎯 Leadership & Mentorship</h2>

        {/* Top: Director */}
        <div className="leader-row center">
          <div className="leader-card director">
            <img src={director} alt="Director" className="leader-img" />
            <h3 className="leader-name">A. N. Siddiqui</h3>
            <p className="leader-role">Director</p>
          </div>
        </div>

        {/* Bottom: Advisors */}
        <div className="leader-row">
          <div className="leader-card">
            <img src={Alok} alt="Alok Dixit" className="leader-img" />
            <h3 className="leader-name">Alok Dixit</h3>
            <p className="leader-role">Advisor</p>
          </div>
          <div className="leader-card">
            <img src={Mnan} alt="Manan" className="leader-img" />
            <h3 className="leader-name">Manavendra Singh</h3>
            <p className="leader-role">Advisor</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section">
        <h2 className="leadership-heading">🤝 Team Members From Lucknow University🤝 </h2>
        <div className="team-grid">
          {developers.slice(0, 4).map((dev, index) => (
            <div key={index} className={`team-card ${dev.type}`}>
              <img src={dev.image} alt={dev.name} className="team-image" />
              <h3 className="team-name">{dev.name}</h3>
              <p className="team-role">{dev.role}</p>
            </div>
          ))}
        </div>

        <div className="team-grid">
          {developers.slice(4).map((dev, index) => (
            <div key={index + 4} className={`team-card ${dev.type}`}>
              <img src={dev.image} alt={dev.name} className="team-image" />
              <h3 className="team-name">{dev.name}</h3>
              <p className="team-role">{dev.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Signature */}
      <div className="team-signature">
        <h3>DevLogics – <span>“Chaos? Nah, just hungry for success.”</span></h3>
      </div>
    </div>
  );
};

export default AboutPage;
