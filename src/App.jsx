import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [data, setData] = useState({ mail: "", pass: "" });

  const dataHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const subHandler = (e) => {
    e.preventDefault();
    alert("Submited...");
    setData({ mail: "", pass: "" });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-heading">Login</h1>
        <p className="login-text">Enter your details to continue</p>

        <form onSubmit={(e) => subHandler(e)}>
          <div className="form-field">
            <label className="form-label">Email</label>
            <input
              type="text"
              name="mail"
              value={data.mail}
              onChange={(e) => dataHandler(e)}
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="pass"
              value={data.pass}
              onChange={(e) => dataHandler(e)}
              className="form-input"
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
