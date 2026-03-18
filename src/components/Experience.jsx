import { useState } from "react";

const experiences = [
  {
    tab: "Bhanavve Matrix Internship",
    sub: "2025",
    role: "Full Stack & Blockchain Developer",
    company: "Brainwave Matrix Solution",
    period: "2025 — Present",
    bullets: [
      "Built a fully functional blockchain-based voting DApp using React, Node.js, and Ethereum smart contracts",
      "Implemented decentralized identity verification and secure voting logic using Solidity",
      "Designed interactive dashboards for users and administrators using modern React UI architecture",
      "Integrated MetaMask authentication for blockchain transactions and wallet connectivity",
      "Focused on transparency, security, and real-time vote verification",
    ],
    tags: ["React", "Solidity", "Web3", "Node.js", "Blockchain", "Hardhat"],
  },

  {
    tab: "Smarted Tech (Paid Internship)",
    sub: "2025",
    role: "Full Stack Developer (AI Integration)",
    company: "Smarted Technologies",
    period: "2025 Internship",
    bullets: [
      "Developed an AI-powered tourist recommendation Mobile application",
      "Integrated Google APIs and Gemini AI to generate personalized travel suggestions",
      "Built voice-guided tours using speech synthesis and browser APIs",
      "Implemented location-based triggers and audio playback for travel guidance",
      "Worked on responsive UI and optimized frontend performance",
    ],
    tags: ["React Native", "AI APIs", "Google Maps", "Speech API", "MySql", "Expo"],
  },

  {
    tab: "AI Systems",
    sub: "Hackathon-2025, Runner-up",
    role: "AI / Machine Learning Developer",
    company: "Academic & Personal Projects",
    period: "2023 — Present",
    bullets: [
      "Developed an AI Disaster Management System using ML models to classify disaster events from images",
      "Integrated Twilio APIs to automatically send SOS alerts and share user location",
      "Built a phishing detection system using dataset-based ML classification and domain analysis",
      "Achieved high accuracy with a lightweight browser-integrated detection model",
    ],
    tags: ["Python", "Machine Learning", "Flask", "Twilio", "SCIKIT Learn", "Gemini API"],
  },

  {
   tab: "Personal Builds",
  sub: "AI Tools",
  role: "Full Stack Developer",
  company: "Independent Projects",
  period: "2024 — Present",
  bullets: [
    "Developed an AI Resume Analyzer that evaluates resumes against job descriptions using NLP techniques",
    "Built a full-stack system that parses resumes, extracts key skills, and generates compatibility scores",
    "Implemented backend APIs for resume processing and AI-based evaluation using Python and Flask",
    "Designed a responsive frontend dashboard using React for uploading resumes and viewing detailed analysis",
    "Focused on improving candidate-job matching accuracy and providing actionable feedback to users",
  ],
  tags: ["Python", "Flask", "NLP", "React", "AI", "GSAP"],
  },
];
export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="experience">
      <div className="section-tag">Journey</div>
      <h2 className="section-title reveal">
        My <span>Experience</span>
      </h2>

      <div className="experience-layout">
        <div className="exp-tabs">
          {experiences.map((e, i) => (
            <button
              key={i}
              className={`exp-tab${active === i ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              <div className="exp-tab-label">{e.tab}</div>
              <div className="exp-tab-sub">{e.sub}</div>
            </button>
          ))}
        </div>

        <div className="exp-panel active">
          <div className="exp-role reveal">{exp.role}</div>
          <div className="exp-company reveal">{exp.company}</div>
          <div className="exp-period reveal">{exp.period}</div>

          <ul className="exp-bullets">
            {exp.bullets.map((b, i) => (
              <li key={i} className="reveal">{b}</li>
            ))}
          </ul>

          <div className="exp-tags">
            {exp.tags.map((t, i) => (
              <span key={i} className="exp-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}