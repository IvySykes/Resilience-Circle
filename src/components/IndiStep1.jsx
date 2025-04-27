import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Signup from "./Signup";
import myIcon1 from "../images/Google.svg";
import myIcon2 from "../images/Facebook.svg";
import myIcon3 from "../images/Apple.svg";
import { Link } from "react-router-dom";
import { auth, provider, signInWithPopup } from "../firebase"; // 👈 import your Firebase things
const IndiStep1 = () => {
  const [user, setUser] = useState(null); // 👈 store logged in user info
  const navigate = useNavigate(); // 👈 for navigation after login
  // const handleGoogleLogin = async () => {
  //   try {
  //     const result = await signInWithPopup(auth, provider);
  //     const loggedInUser = result.user;
  //     console.log("User ID:", loggedInUser.uid);
  //     console.log("User Name:", loggedInUser.displayName);
  //     console.log("User Email:", loggedInUser.email);
  //     setUser(loggedInUser);
  //     navigate("/step-2");
  //     // 🔥 Later: send user.uid or other info to your database if you want
  //   } catch (error) {
  //     console.error("Google login error:", error.message);
  //   }
  // };
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedInUser = result.user;
      console.log("User ID:", loggedInUser.uid);
      console.log("User Name:", loggedInUser.displayName);
      console.log("User Email:", loggedInUser.email);

      // Here we ensure the user details are consistent and updated
      const userData = {
        email: loggedInUser.email, // Extracting email
        username: loggedInUser.displayName || "", // If no name, default to empty string
        password: "yuKN10*!", // Password is not needed for Google login, but you can set it to empty or a default value
      };
      localStorage.setItem("userEmail", userData.email);

      // Set the user state for later use
      setUser(loggedInUser);

      // Make API call to backend with user data (email and name)
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData), // Send email and name
        }
      );

      const data = await response.json();
      console.log("Response from server:", data);

      // Navigate after successful submission to next step
      navigate("/step-2");
    } catch (error) {
      console.error("Google login error:", error.message);
    }
  };
  return (
    <div>
      <div
        style={{
          width: 373,
          border: "0.8px solid #3DADFF",
          padding: "14px 14px 32px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "40px",
          borderRadius: "32px",
          background:
            "radial-gradient(88.03% 23.51% at 50.13% 1.17%, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.00) 100%), #A8DAFF",
        }}
      >
        <div
          style={{
            width: 345,
            height: 54,
            display: "flex", // Changed from 'inline-flex' to 'flex'
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Individual Button */}
          <Link to="/">
            <div
              style={{
                padding: "12px 32px",
                background: "rgba(61, 173, 255, 0.48)",
                borderRadius: 16,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  color: "rgba(0, 0, 0, 0.80)",
                  fontSize: 20,
                  fontFamily: "DM Sans",
                  fontWeight: 500,
                  lineHeight: "30px",
                  wordWrap: "break-word",
                }}
              >
                Individual
              </span>
            </div>
          </Link>
          {/* Practitioner Button */}
          <Link to="/Practitioner">
            <div
              style={{
                padding: "12px 28px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  color: "#757575",
                  fontSize: 20,
                  fontFamily: "DM Sans",
                  fontWeight: 500,
                  lineHeight: "30px",
                  wordWrap: "break-word",
                }}
              >
                Practitioner
              </span>
            </div>
          </Link>
        </div>
        <div
          style={{
            width: 325,
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: 40,
            display: "inline-flex",
          }}
        >
          <div
            style={{
              width: 325,
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: 28,
              display: "inline-flex",
            }}
          >
            <div
              style={{
                width: 325,
                height: 94,
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 28,
                display: "flex",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <div
                  onClick={handleGoogleLogin}
                  style={{
                    display: "flex",
                    padding: 12,
                    width: 325,
                    cursor: "pointer",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: 8,
                    borderRadius: 12,
                    border: "1px solid var(--Dark-Blue, #3DADFF)",
                    background:
                      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(168, 218, 255, 0.32) 0%, rgba(168, 218, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
                  }}
                >
                  <p
                    style={{
                      color: "var(--Black, rgba(0, 0, 0, 0.80))",
                      /* 16px-Medium */
                      fontFamily: "DM Sans",
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "500",
                      lineHeight: "24px",
                    }}
                  >
                    Sign In using Google
                  </p>
                  <img src={myIcon1} style={{ width: 24, height: 24 }}></img>
                </div>
                {/* <div
                  style={{
                    display: "flex",
                    padding: 11,
                    cursor: "pointer",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 8,
                    borderRadius: 12,
                    border: "1px solid var(--Dark-Blue, #3DADFF)",
                    background:
                      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(168, 218, 255, 0.32) 0%, rgba(168, 218, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
                  }}
                >
                  <img src={myIcon2} style={{ width: 24, height: 24 }}></img>
                </div>
                <div
                  style={{
                    display: "flex",
                    padding: 11,
                    cursor: "pointer",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 8,
                    borderRadius: 12,
                    border: "1px solid var(--Dark-Blue, #3DADFF)",
                    background:
                      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(168, 218, 255, 0.32) 0%, rgba(168, 218, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
                  }}
                >
                  <img src={myIcon3} style={{ width: 24, height: 24 }}></img>
                </div> */}
              </div>
              <div style={{ width: 230, height: 20, position: "relative" }}>
                <div
                  style={{
                    width: 230,
                    height: 0,
                    left: 0,
                    top: 10,
                    position: "absolute",
                    border: "0.60px rgba(0, 0, 0, 0.40) solid",
                  }}
                ></div>
                <div
                  style={{
                    paddingLeft: 4,
                    paddingRight: 4,
                    left: 95,
                    top: -0.5,
                    position: "absolute",
                    background: "#A8DAFF",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 10,
                    display: "inline-flex",
                    height: 24,
                  }}
                >
                  <div
                    style={{
                      color: "rgba(0, 0, 0, 0.80)",
                      fontSize: 14,
                      fontFamily: "DM Sans",
                      fontWeight: "400",
                      lineHeight: 21,
                      wordWrap: "break-word",
                    }}
                  >
                    OR
                  </div>
                </div>
              </div>
            </div>
            <Signup />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndiStep1;
