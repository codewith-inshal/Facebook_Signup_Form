import React, { useState } from "react";
import SignupModal from "./projects/Daraz/SignupModal/SignupModal";
import './app.css';
const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="app-container">
      <button className="open-btn" onClick={() => setOpen(true)}>
        Open Sign Up
      </button>

      <SignupModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default App;
