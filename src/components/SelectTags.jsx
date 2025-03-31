import React, { useState } from "react";
const options = [
  "YouAreNotAlone",
  "ShareYourStory",
  "InnerPeace",
  "GrowthMindset",
  "StayMotivated",
  "InnerVoice",
  "Recovery",
  "SafeSpace",
  "MindBodyBalance",
  "HolisticWellness",
  "StayStrong",
  " HealingJourney",
  "JournalThoughts",
  "YouCan",
  "EmotionalHealing",
  "EnergyHealing",
  "SpiritualAwakening",
  "SelfCare",
  "SelfReflection",
  "MentalWellness",
  "EmotionalBalance",
];
const SelectTags = () => {
  const [selectedOptions, setSelectedOptions] = useState([]); // Store selected items as an array

  const handleClick = (index) => {
    setSelectedOptions((prev) => {
      if (prev.includes(index)) {
        // If already selected, remove it
        return prev.filter((item) => item !== index);
      } else {
        // If not selected, add it
        return [...prev, index];
      }
    });
  };
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "12px",
        }}
      >
        <span
          style={{
            color: "rgba(0, 0 , 0 , 0.8)",
            fontFamily: "DM Sans",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "24px",
          }}
        >
          Select tags
        </span>
        <div
          style={{
            display: "flex",
            width: "100%",
            // height: "352px",
            alignItems: "center",
            alignContent: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleClick(index)}
              style={{
                display: "flex",
                padding: "8px 12px",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                background: selectedOptions.includes(index)
                  ? "rgba(255, 168, 219, 1)" // Selected background
                  : "none",
                border: selectedOptions.includes(index)
                  ? "none" // Selected background
                  : "1px solid rgba(117, 117, 117, 0.48)",
                borderRadius: 100,
                cursor: "pointer",
                transition: "background 0.3s ease",
              }}
            >
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: selectedOptions.includes(index) ? "500" : "400",
                  lineHeight: "24px",
                }}
              >
                {option}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SelectTags;
