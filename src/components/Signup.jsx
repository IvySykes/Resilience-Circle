import React, { useState } from "react";
import Button from "./Button";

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
        error =
          "Password must be at least 8 characters, contain one uppercase letter, and one special character";
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Validate field on change
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: validate(name, value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission

    let newErrors = {}; // Temporary error object to store validation results

    // Validate all fields and store errors
    Object.keys(formData).forEach((key) => {
      let error = "";
      if (key === "username") {
        if (!formData[key]) {
          error = "Username is required";
        } else if (formData[key].length < 5) {
          error = "Username must be at least 5 characters long";
        }
      }
      if (key === "email") {
        if (!formData[key]) {
          error = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[key])) {
          error = "Invalid email format";
        }
      }
      if (key === "password") {
        if (!formData[key]) {
          error = "Password is required";
        } else if (
          !/(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?=.{8,})/.test(formData[key])
        ) {
          error =
            "Password must be at least 8 characters, contain one uppercase letter, and one special character";
        }
      }
      if (error) {
        newErrors[key] = error;
      }
    });

    // Update errors state
    setErrors(newErrors);

    // If there are any errors, stop submission
    if (Object.keys(newErrors).length > 0) {
      return; // Exit function, preventing submission
    }

    // Save the email to localStorage
    localStorage.setItem("userEmail", formData.email);

    // Proceed with submission
    alert("Form submitted successfully");

    fetch(`${import.meta.env.VITE_API_BASE_URL}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error("Error:", error));
  };

  const inputStyle = {
    width: "100%",
    height: "48px",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "none",
    boxShadow: "0px 2px 12px rgba(61, 173, 255, 0.24)",
    background:
      "radial-gradient(33.1% 66.21% at 24.74% 33.1%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 100%)",
  };

  return (
    <form
      style={{
        width: "325px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        alignItems: "center",
        position: "relative",
      }}
      onSubmit={handleSubmit} // Attach handleSubmit to form
    >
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
        {errors.username && (
          <p style={{ color: "red", fontSize: "12px" }}>{errors.username}</p>
        )}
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
        {errors.email && (
          <p style={{ color: "red", fontSize: "12px" }}>{errors.email}</p>
        )}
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
        {errors.password && (
          <p style={{ color: "red", fontSize: "12px" }}>{errors.password}</p>
        )}
      </div>

      <Button
        path="/step-2"
        onClick={(e) => {
          e.preventDefault(); // Stop navigation
          handleSubmit(e); // Run validation first

          // Allow navigation only if no errors exist
          if (Object.keys(errors).length === 0) {
            window.location.href = "/step-2"; // Manually navigate after validation
          }
        }}
        style={{ position: "absolute", bottom: "-100px" }}
      />
    </form>
  );
};

export default SignupForm;
