import React, { useState } from "react";
import PhotoSelection from "./PhotoSelection";
import "./textarea.css";
const PractiProfile = () => {
  const [bio, setBio] = useState("");
  return (
    <div>
      <div
        style={{
          display: "flex",
          width: "373px",
          paddingBottom: "32px",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
          borderRadius: "32px",
          border: "0.8px solid var(--Dark-Violet, #9747FF)",
          background:
            "radial-gradient(88.03% 23.51% at 50.13% 1.17%, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.00) 100%), #D3BDFF",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            paddingLeft: 32,
            paddingRight: 32,
            paddingTop: 16,
            paddingBottom: 16,
            justifyContent: "flex-start",
            alignItems: "center",
            gap: 10,
            display: "inline-flex",
          }}
        >
          <div
            style={{
              color: "rgba(0, 0, 0, 0.80)",
              fontSize: 20,
              fontFamily: "DM Sans",
              fontWeight: "500",
              wordWrap: "break-word",
            }}
          >
            Add your profile photo
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "32px",
          }}
        >
          <PhotoSelection />
          <textarea
            rows="4"
            cols="50" // Optional, better to control width with CSS
            placeholder="Tell us something about yourself"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            style={{
              display: "flex",
              width: "320px", // Makes it responsive
              height: "150px", // Equivalent to 4 rows
              padding: "12px 16px",
              borderRadius: "16px",
              background:
                "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(211, 189, 255, 0.32) 0%, rgba(211, 189, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
              boxShadow:
                "1px 0px 8px 0px rgba(255, 255, 255, 0.12) inset, -1px 0px 8px 0px rgba(255, 255, 255, 0.12) inset, 0px 2px 12px 0px rgba(151, 71, 255, 0.24)",
              resize: "none", // Allows user to resize vertically
              overflowY: "auto" /* Ensures vertical scrolling */,
              scrollbarWidth: "14px" /* Firefox */,
              scrollbarColor: "#9747FF rgba(211, 189, 255, 0.32)" /* Firefox */,
            }}
            onFocus={(e) => (e.target.style.outline = "2px solid #9747FF")}
            onBlur={(e) => (e.target.style.outline = "none")}
          />
        </div>
      </div>
    </div>
  );
};

export default PractiProfile;
