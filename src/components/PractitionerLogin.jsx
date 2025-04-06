import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { practitioner } from "../practitionerData";
import Button from "./Button";

const PractitionerLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    const matchedPractitioner = practitioner.find(
      (p) => p.email === email && p.password === password
    );

    if (matchedPractitioner) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          ...matchedPractitioner,
          type: "practitioner",
        })
      );
      navigate("/HomepagePractitioner");
    } else {
      setError("Invalid email or password");
    }
  };
  const inputStyle = {
    width: "100%",
    height: "48px",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "none",
    background:
      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(211, 189, 255, 0.32) 0%, rgba(211, 189, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
    boxShadow:
      "1px 0px 8px 0px rgba(255, 255, 255, 0.12) inset, -1px 0px 8px 0px rgba(255, 255, 255, 0.12) inset, 0px 2px 12px 0px rgba(151, 71, 255, 0.24)",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        gap: "24px",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          //   margin: "auto",
          width: 373,
          border: "0.8px solid #9747FF",
          padding: "14px 14px 32px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "24px",
          borderRadius: "24px",
          background:
            "radial-gradient(88.03% 23.51% at 50.13% 1.17%, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.00) 100%), #D3BDFF",
        }}
      >
        <p
          style={{
            color: "var(--Black, rgba(0, 0, 0, 0.80))",
            fontFamily: "DM Sans",
            fontSize: "24px",
            fontStyle: "normal",
            fontWeight: "600",
            lineHeight: "36px",
            marginBottom: "16px",
          }}
        >
          Login
        </p>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            ...inputStyle,
          }}
          onFocus={(e) => (e.target.style.outline = "2px solid #9747FF")}
          onBlur={(e) => (e.target.style.outline = "none")}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ ...inputStyle }}
          onFocus={(e) => (e.target.style.outline = "2px solid #9747FF")}
          onBlur={(e) => (e.target.style.outline = "none")}
        />
        {error && (
          <p style={{ color: "red", fontFamily: "DM Sans", fontSize: "16px" }}>
            {error}
          </p>
        )}
      </div>
      <Button onClick={handleLogin} path="/HomepagePractitioner" />
    </div>
  );
};

export default PractitionerLogin;
{
  /* <button onClick={handleLogin}>Login</button>; */
}
