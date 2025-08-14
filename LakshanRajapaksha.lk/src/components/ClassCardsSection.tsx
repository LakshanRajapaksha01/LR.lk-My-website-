import React from "react";
import "./ClassCardsSection.css";

const classes = [
  {
    grade: "Class 10",
    subject: "Mathematics",
    days: "Mon, Wed, Fri",
    time: "4:00 PM - 5:30 PM",
    students: 24,
  },
  {
    grade: "Class 12",
    subject: "Physics",
    days: "Tue, Thu, Sat",
    time: "6:00 PM - 7:30 PM",
    students: 18,
  },
  {
    grade: "Class 11",
    subject: "Chemistry",
    days: "Mon, Wed, Fri",
    time: "2:00 PM - 3:30 PM",
    students: 22,
  },
  {
    grade: "Class 12",
    subject: "Biology",
    days: "Tue, Thu, Sat",
    time: "10:00 AM - 11:30 AM",
    students: 16,
  },
];

const ClassCardsSection: React.FC = () => (
  <section className="class-section">
    <h2 className="class-title">Current Month Classes</h2>
    <p className="class-subtitle">
      Join our ongoing classes and start your learning journey
    </p>
    <div className="class-cards">
      {classes.map((cls, idx) => (
        <div className="class-card" key={idx}>
          <div className="class-card-header">
            <span className="class-grade">{cls.grade}</span>
            <span className="class-students">👥 {cls.students}</span>
          </div>
          <h3 className="class-subject">{cls.subject}</h3>
          <div className="class-info">
            <div>📅 {cls.days}</div>
            <div>⏰ {cls.time}</div>
          </div>
          <button className="join-btn">Join Class</button>
        </div>
      ))}
    </div>
  </section>
);

export default ClassCardsSection;
