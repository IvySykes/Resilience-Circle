import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import {
  EllipsisHorizontalIcon,
  LockClosedIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import MultiButton from "./MultiButton";
const ProfileCard = () => {
  const { user } = useUser();
  const [triggerOn, setTriggerOn] = useState(false);
  const [selected, setSelected] = useState("private");
  return (
    <div
      style={{
        display: "inline-flex",
        padding: "12px",
        alignItems: "center",
        gap: "24px",
        borderRadius: "24px",
        background: "var(--Gray, #E6E6EE)",
        position: "absolute",
        top: "120px",
        left: "533px",
      }}
    >
      <img
        src={user.avatar?.url || ""}
        alt="User Avatar"
        style={{
          width: "160px",
          height: "160px",
          borderRadius: "100%",
        }}
      />
      <div
        style={{
          display: "flex",
          width: "586px",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "8px",
            alignSelf: "stretch",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              alignSelf: "stretch",
            }}
          >
            <span
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                fontFamily: "DM Sans",
                fontSize: "24px",
                fontStyle: "normal",
                fontWeight: "600",
                lineHeight: "36px",
              }}
            >
              InnerGlow
            </span>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <MultiButton text="Edit" variant="outline" size="small" />
              <EllipsisHorizontalIcon
                style={{
                  width: "28px",
                  height: "28px",
                  strokeWidth: "2px",
                  stroke: "var(--Dark-Gray, #757575)",
                  cursor: "pointer",
                }}
              />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "24px",
              }}
            >
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "18px",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "27px",
                }}
              >
                23 resonances
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    background: "var(--Dark-Orange, #FF9E42)",
                    borderRadius: "100%",
                  }}
                ></div>
                <span
                  style={{
                    color: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fontFamily: "DM Sans",
                    fontSize: "18px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "27px",
                  }}
                >
                  0 pending resonances
                </span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "8px",
              }}
            >
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "24px",
                }}
              >
                Goals
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    padding: "6px 12px",
                    alignItems: "center",
                    gap: "12px",
                    borderRadius: "100px",
                    border: "1px solid var(--Dark-Gray, #757575)",
                    color: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fontFamily: "DM Sans",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "24px",
                  }}
                >
                  Mindfulness growth
                </span>
                <span
                  style={{
                    display: "flex",
                    padding: "6px 12px",
                    alignItems: "center",
                    gap: "12px",
                    borderRadius: "100px",
                    border: "1px solid var(--Dark-Gray, #757575)",
                    color: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fontFamily: "DM Sans",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "24px",
                  }}
                >
                  Community support
                </span>
                <span
                  style={{
                    display: "flex",
                    padding: "6px 12px",
                    alignItems: "center",
                    gap: "12px",
                    borderRadius: "100px",
                    border: "1px solid var(--Dark-Gray, #757575)",
                    color: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fontFamily: "DM Sans",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "24px",
                  }}
                >
                  Personal transformation
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            alignSelf: "stretch",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "4px",
              alignItems: "center",
              gap: "8px",
              borderRadius: "100px",
              background: "#FFF",
              cursor: "pointer",
            }}
          >
            {/* Private Button */}
            <div
              onClick={() => setSelected("private")}
              style={{
                display: "flex",
                padding: "6px 16px",
                alignItems: "center",
                gap: "6px",
                borderRadius: "100px",
                background: selected === "private" ? "#A8DAFF" : "transparent",
                cursor: "pointer",
              }}
            >
              <LockClosedIcon
                style={{
                  width: "24px",
                  height: "24px",
                  strokeWidth: "1.2px",
                  stroke:
                    selected === "private" ? "rgba(0,0,0,0.8)" : "#757575",
                }}
              />
              <span
                style={{
                  color:
                    selected === "private" ? "rgba(0, 0, 0, 0.80)" : "#757575",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  lineHeight: "24px",
                }}
              >
                Private
              </span>
            </div>

            {/* Public Button */}
            <div
              onClick={() => setSelected("public")}
              style={{
                display: "flex",
                padding: "6px 16px",
                alignItems: "center",
                gap: "6px",
                borderRadius: "100px",
                background: selected === "public" ? "#A8DAFF" : "transparent",
                cursor: "pointer",
              }}
            >
              <GlobeAltIcon
                style={{
                  width: "24px",
                  height: "24px",
                  strokeWidth: "1.2px",
                  stroke: selected === "public" ? "rgba(0,0,0,0.8)" : "#757575",
                }}
              />
              <span
                style={{
                  color:
                    selected === "public" ? "rgba(0, 0, 0, 0.80)" : "#757575",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  lineHeight: "24px",
                }}
              >
                Public
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              alignSelf: "stretch",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "400",
                  lineHeight: "24px",
                }}
              >
                Hide triggers
              </span>
              <div
                style={{
                  width: "52px",
                  height: "32px",
                  background: triggerOn ? "#FF7556" : "#757575",
                  borderRadius: "100px",
                  display: "flex",
                  alignItems: "center",
                  padding: "4px",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
                onClick={() => setTriggerOn(!triggerOn)}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    background: "white",
                    borderRadius: "100%",
                    transition: "transform 0.3s",
                    transform: triggerOn
                      ? "translateX(20px)"
                      : "translateX(0px)",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
