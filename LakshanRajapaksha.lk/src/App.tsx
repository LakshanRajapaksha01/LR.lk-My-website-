import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Header from "./components/Header";
import ClassCardsSection from "./components/ClassCardsSection";
import ProcessSection from "./components/ProcessSection";
import "./style.css";

const App: React.FC = () => {
  return (
    <Router>
      <div>
        <NavigationBar />
        <Header />
        <ClassCardsSection />
        <ProcessSection />
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/about" element={<div>About Page</div>} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
