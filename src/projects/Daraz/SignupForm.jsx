// File: InstagramSignupForm.jsx
import React, { useState } from 'react';
import './SignupForm.css';

export default function SignupForm() {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    dob: '',
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));

    // remove error as user edits
    setErrors(prev => ({ ...prev, [name]: undefined }));
  }

  function validate() {
    const err = {};
    if (!form.fullName.trim()) err.fullName = 'Full name is required.';
    if (!form.username.trim()) err.username = 'Username is required.';
    if (!form.email.trim()) err.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email.';
    if (!form.password) err.password = 'Password is required.';
    else if (form.password.length < 6) err.password = 'Password must be at least 6 characters.';
    if (form.confirmPassword !== form.password) err.confirmPassword = 'Passwords do not match.';
    if (!form.agree) err.agree = 'You must agree to the terms.';
    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length === 0) {
      // pretend to submit
      setSubmitted(true);
      console.log('Form submitted', form);
    }
  }

  return (
    <div className="signup-container">
      <form className="signup-card" onSubmit={handleSubmit} noValidate>
        <h2 className="brand">Instagram</h2>
        <p className="subtitle">Sign up to see photos and videos from your friends.</p>

        <div className="social-row">
          <button type="button" className="facebook-btn">Continue with Facebook</button>
        </div>

        <div className="divider"><span>OR</span></div>

        {submitted ? (
          <div className="success">Thanks for signing up — check the console for the submitted data.</div>
        ) : (
          <>
            <label className="field">
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full name"
                aria-label="Full name"
                className={errors.fullName ? 'input error' : 'input'}
              />
              {errors.fullName && <small className="err">{errors.fullName}</small>}
            </label>

            <label className="field">
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Username"
                aria-label="Username"
                className={errors.username ? 'input error' : 'input'}
              />
              {errors.username && <small className="err">{errors.username}</small>}
            </label>

            <label className="field">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                aria-label="Email"
                className={errors.email ? 'input error' : 'input'}
              />
              {errors.email && <small className="err">{errors.email}</small>}
            </label>

            <div className="two-up">
              <label className="field">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  aria-label="Password"
                  className={errors.password ? 'input error' : 'input'}
                />
                {errors.password && <small className="err">{errors.password}</small>}
              </label>
            </div>
            {errors.agree && <small className="err">{errors.agree}</small>}

            <div className="actions">
              
              <button type="submit" className="primary">Sign up</button>
            </div>

            <p className="small">By signing up, you agree to our Terms & Privacy Policy.</p>
          </>
        )}

        <div className="login-redirect">
          Have an account? <button type="button" className="linkish">Log in</button>
        </div>
      </form>


    </div>
  );
}
