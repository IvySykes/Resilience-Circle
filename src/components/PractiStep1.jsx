import React from "react";
import SignupViolet from "./SignupViolet";
import myIcon1 from "../images/Google.svg";
import myIcon2 from "../images/Facebook.svg";
import myIcon3 from "../images/Apple.svg";
import { Link } from "react-router-dom";
// import { SignInButton, ClerkLoaded } from "@clerk/clerk-react";
const PractiStep1 = () => {
  return (
    <div>
      <div
        style={{
          width: 373,
          border: "0.8px solid #9747FF",
          padding: "14px 14px 32px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "40px",
          borderRadius: "32px",
          background:
            "radial-gradient(88.03% 23.51% at 50.13% 1.17%, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.00) 100%), #D3BDFF",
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
                Individual
              </span>
            </div>
          </Link>
          {/* Practitioner Button */}
          <Link to="/Practitioner">
            <div
              style={{
                padding: "12px 28px",
                background: "rgba(151, 71, 255, 0.48)",
                display: "flex",
                borderRadius: 16,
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
                  style={{
                    display: "flex",
                    padding: 11,
                    cursor: "pointer",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 8,
                    borderRadius: 12,
                    border: "1px solid var(--Dark-Blue, #9747FF)",
                    background:
                      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(211, 189, 255, 0.32) 0%, rgba(211, 189, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
                  }}
                >
                  <img src={myIcon1} style={{ width: 24, height: 24 }}></img>
                  {/* <GoogleOneTap /> */}
                  {/* <ClerkLoaded>
                                <SignInButton
                                strategy="oauth_google"
                                redirectUrl="/dashboard"
                                mode="modal" // "redirect" is also an option
                                />
                            </ClerkLoaded> */}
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
                    border: "1px solid var(--Dark-Blue, #9747FF)",
                    background:
                      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(211, 189, 255, 0.32) 0%, rgba(211, 189, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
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
                    border: "1px solid var(--Dark-Blue, #9747FF)",
                    background:
                      "radial-gradient(44.64% 52.08% at 50% 93.75%, rgba(211, 189, 255, 0.32) 0%, rgba(211, 189, 255, 0.00) 100%), radial-gradient(50% 66.67% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(75.52% 151.04% at 50% 0%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.00) 100%)",
                  }}
                >
                  <img src={myIcon3} style={{ width: 24, height: 24 }}></img>
                </div>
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
                    background: "#D3BDFF",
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
            <SignupViolet />
          </div>
          <Link to="/PractitionerLogin">
            <div style={{ width: 325, textAlign: "center", cursor: "pointer" }}>
              <span
                style={{
                  color: "#08262B",
                  fontSize: 14,
                  fontFamily: "DM Sans",
                  fontWeight: 400,
                  lineHeight: "21px", // Ensure it's correctly formatted
                }}
              >
                Already have an account?
              </span>
              <span
                style={{
                  color: "#08262B",
                  fontSize: 14,
                  fontFamily: "DM Sans",
                  fontWeight: 600,
                  textDecoration: "underline",
                  lineHeight: "21px", // Consistent formatting
                }}
              >
                Login
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PractiStep1;
