import React, { useState } from "react";
import { useGoal } from "../context/GoalProvider";
const options = [
  "Self Healing",
  "Mindfulness growth",
  "Community support",
  "Personal transformation",
  "Other",
];
const SelectGoal = () => {
  const { selectedGoals, setSelectedGoals } = useGoal();
  const handleClick = (index) => {
    setSelectedGoals((prev) => {
      if (prev.includes(index)) {
        // If already selected, remove it
        return prev.filter((item) => item !== index);
      } else if (prev.length < 3) {
        // If less than 3 selected, allow selection
        return [...prev, index];
      }
      return prev; // Otherwise, do nothing (limit reached)
    });
  };
  // const [option1, option2, option3] = setSelectedOptions;
  return (
    <>
      <div
        style={{
          display: "flex",
          width: "373px",
          paddingBottom: "32px",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "8px",
          borderRadius: "32px",
          border: "0.8px solid var(--Dark-Blue, #3DADFF)",
          background:
            "radial-gradient(59.4% 27.86% at 50.13% 1.17%, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.00) 100%), #A8DAFF",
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
            What’s your goal?
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: "325px",
            paddingLeft: "32px",
            alignItems: "center",
            alignContent: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleClick(index)}
              style={{
                paddingLeft: 16,
                paddingRight: 16,
                paddingTop: 12,
                paddingBottom: 12,
                background: selectedGoals.includes(index)
                  ? "var(--Dark-Blue, #3DADFF)" // Selected background
                  : "radial-gradient(ellipse 52.08% 44.64% at 50.00% 93.75%, rgba(168, 218, 255, 0.32) 0%, rgba(168, 218, 255, 0) 100%), radial-gradient(ellipse 66.67% 50.00% at 50.00% -0.00%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 100%), radial-gradient(ellipse 151.04% 75.52% at 50.00% 0.00%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 100%)",
                boxShadow: "0px 2px 12px rgba(61, 173, 255, 0.24)",
                borderRadius: 100,
                justifyContent: "flex-start",
                alignItems: "center",
                gap: 10,
                display: "inline-flex",
                cursor: "pointer",
                transition: "background 0.3s ease",
              }}
            >
              <div
                style={{
                  color: "rgba(0, 0, 0, 0.80)",
                  fontSize: 14,
                  fontFamily: "DM Sans",
                  fontWeight: "400",
                  lineHeight: "21px",
                  wordWrap: "break-word",
                }}
              >
                {option}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SelectGoal;
