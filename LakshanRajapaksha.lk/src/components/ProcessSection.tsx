import React from "react";
import "./ProcessSection.css";

const processSteps = [
  {
    icon: "📝",
    title: "Live Classes",
    description: "Participate in real-time classes with expert instructors",
    buttonText: "Join Class",
    buttonColor: "blue",
  },
  {
    icon: "📚",
    title: "Interactive Learning",
    description: "Engage with dynamic lessons and real-time feedback",
    buttonText: "Begin Learning",
    buttonColor: "green",
  },
  {
    icon: "📊",
    title: "Progress Tracking",
    description: "Monitor advancement with detailed analytics and reports",
    buttonText: "View Progress",
    buttonColor: "purple",
  },
];

const ProcessSection: React.FC = () => (
  <section className="process-section">
    <h2 className="process-title">Our Services</h2>
    <div className="process-cards">
      {processSteps.map((step, idx) => (
        <div className="process-card" key={idx}>
          <div className={`process-icon ${step.buttonColor}`}>{step.icon}</div>
          <h3 className="process-card-title">{step.title}</h3>
          <p className="process-description">{step.description}</p>
          <button className={`process-btn ${step.buttonColor}`}>
            {step.buttonText}
          </button>
        </div>
      ))}
    </div>
  </section>
);

export default ProcessSection;
