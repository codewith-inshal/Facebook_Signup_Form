// src/FacebookSignupForm.jsx
import React, { useState } from "react";
import "./facebook.css";
import './signupform.css';


export default function FacebookSignupForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    day: "15",
    month: "Nov",
    year: "2025",
    gender: "",
    contact: "",
    password: ""
  });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <div className="fb-root">
      <h1 className="fb-logo">facebook</h1>

      <div className="fb-card">
        <h2 className="fb-title">Create a new account</h2>
        <p className="fb-sub">It's quick and easy.</p>

        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <input className="input" name="firstName" placeholder="First name" onChange={handleChange} />
            <input className="input" name="surname" placeholder="Surname" onChange={handleChange} />
          </div>

          <div style={{ marginTop: 10 }}>
            <div className="label-small">Date of birth</div>
            <div className="grid-3">
              <select name="day" className="select" onChange={handleChange}>
                {[...Array(31)].map((_, i) => <option key={i+1}>{i+1}</option>)}
              </select>

              <select name="month" className="select" onChange={handleChange}>
                {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(m => <option key={m}>{m}</option>)}
              </select>

              <select name="year" className="select" onChange={handleChange}>
                {Array.from({length:100},(_,i)=>2025-i).map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div className="label-small">Gender</div>
            <div className="gender-row">
              {["Female","Male","Custom"].map(g => (
                <label key={g} className="gender-label">
                  <span>{g}</span>
                  <input type="radio" name="gender" value={g} onChange={handleChange} />
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <input className="input" name="contact" placeholder="Mobile number or email address" onChange={handleChange} />
          </div>

          <div style={{ marginTop: 8 }}>
            <input className="input" type="password" name="password" placeholder="New password" onChange={handleChange} />
          </div>

          <button className="btn" type="submit">Sign Up</button>
        </form>
      </div>

      {submittedData && (
        <div className="output">
          <h3 style={{margin: 0, marginBottom: 8}}>Submitted Data</h3>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
