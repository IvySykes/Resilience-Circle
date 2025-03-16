import React, { useState } from "react";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    let error = "";
    if (name === "username") {
      if (!value) {
        error = "Username is required";
      } else if (value.length < 5) {
        error = "Username must be at least 5 characters long";
      }
    }
    if (name === "email") {
      if (!value) {
        error = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Invalid email format";
      }
    }
    if (name === "password") {
      if (!value) {
        error = "Password is required";
      } else if (!/(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?=.{8,})/.test(value)) {
        error = "Password must be at least 8 characters, contain one uppercase letter, and one special character";
      }
    }
    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validate(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    Object.keys(formData).forEach((key) => validate(key, formData[key]));
    if (!Object.values(errors).some((err) => err)) {
      alert("Form submitted successfully");
    }
  };

  const inputStyle = {
    width: "100%",
    height: "48px",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "none",
    boxShadow: "0px 2px 12px rgba(61, 173, 255, 0.24)",
    background: "radial-gradient(33.1% 66.21% at 24.74% 33.1%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 100%)",
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "325px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
      {/* Username Field */}
      <div style={{ alignSelf: "stretch", position: "relative" }}>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
          style={{
            ...inputStyle,
            border: errors.username ? "2px solid red" : "none",
          }}
          onFocus={(e) => (e.target.style.outline = "2px solid #3DADFF")}
          onBlur={(e) => (e.target.style.outline = "none")}
        />
        {errors.username && <p style={{ color: "red", fontSize: "12px" }}>{errors.username}</p>}
      </div>

      {/* Email Field */}
      <div style={{ alignSelf: "stretch", position: "relative" }}>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          style={{
            ...inputStyle,
            border: errors.email ? "2px solid red" : "none",
          }}
          onFocus={(e) => (e.target.style.outline = "2px solid #3DADFF")}
          onBlur={(e) => (e.target.style.outline = "none")}
        />
        {errors.email && <p style={{ color: "red", fontSize: "12px" }}>{errors.email}</p>}
      </div>

      {/* Password Field */}
      <div style={{ alignSelf: "stretch", position: "relative" }}>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          style={{
            ...inputStyle,
            border: errors.password ? "2px solid red" : "none",
          }}
          onFocus={(e) => (e.target.style.outline = "2px solid #3DADFF")}
          onBlur={(e) => (e.target.style.outline = "none")}
        />
        {errors.password && <p style={{ color: "red", fontSize: "12px" }}>{errors.password}</p>}
      </div>

      {/* Submit Button */}
      {/* <button type="submit" style={{
        padding: "12px 24px",
        borderRadius: "12px",
        background: "blue",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}>Sign Up</button> */}
    </form>
  );
};

export default SignupForm;
