// src/Pages/AboutPage.js  /* About Page   By -Muklendra Pratap Rao */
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

const developers = [
  { name: "Mohammad Saqib", role: "Frontend Developer", type: "frontend", image: saqibImg },
  { name: "Muklendra Pratap Rao", role: "Frontend Developer", type: "frontend", image: muklendraImg },
  { name: "Abhinav Chaurasia", role: "Frontend Developer", type: "frontend", image: abhinavImg },
  { name: "Harsh Singh", role: "Frontend Developer", type: "frontend", image: harshImg },
  { name: "Mohammad Sahil", role: "Backend Developer", type: "backend", image: sahilImg },
  { name: "Ayush Pal", role: "Backend Developer", type: "backend", image: ayushPalImg },
  { name: "Ayush Jindal", role: "Backend Developer", type: "backend", image: jindalImg },
  { name: "Aditya Kant Kushwaha", role: "Backend Developer", type: "backend", image: adityaImg },
];

const AboutPage = () => {
  return (
    <div className="about-page">
      <h1 className="about-title">🚀 Meet the Team Behind WTC Portal</h1>
      <p className="about-subtitle">We are passionate developers making Indian Railways smarter & digital.</p>

      <div className="team-grid">
        {developers.map((dev, index) => (
          <div key={index} className={`team-card ${dev.type}`}>
            <img src={dev.image} alt={dev.name} className="team-image" />
            <h3 className="team-name">{dev.name}</h3>
            <p className="team-role">{dev.role}</p>
          </div>
        ))}
      </div>

      {/* ✅ Team name */}
      <div className="team-signature">
        <h3>DevLogics – <span>“Chaos? Nah, just hungry for success.”</span></h3>
      </div>
    </div>
  );
};

export default AboutPage;
