import React, { useState, useEffect } from "react";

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
  "HealingJourney",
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

const SelectTags = ({ setSelectedTags }) => {
  const [selectedOptions, setSelectedOptions] = useState([]); // Store selected items as an array

  const handleClick = (tag) => {
    setSelectedOptions((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };
  // ✅ Use `useEffect` to update parent state after render
  useEffect(() => {
    setSelectedTags(selectedOptions);
  }, [selectedOptions, setSelectedTags]);

  return (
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
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {options.map((tag) => (
          <div
            key={tag}
            onClick={() => handleClick(tag)}
            style={{
              display: "flex",
              padding: "8px 12px",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              background: selectedOptions.includes(tag)
                ? "rgba(255, 168, 219, 1)"
                : "none",
              border: selectedOptions.includes(tag)
                ? "none"
                : "1px solid rgba(117, 117, 117, 0.48)",
              borderRadius: 100,
              cursor: "pointer",
              transition: "background 0.3s ease",
            }}
          >
            <span
              style={{
                color: "rgba(0, 0, 0, 0.80)",
                fontFamily: "DM Sans",
                fontSize: "16px",
                fontWeight: selectedOptions.includes(tag) ? "500" : "400",
                lineHeight: "24px",
              }}
            >
              {tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectTags;
