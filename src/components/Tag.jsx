import React from "react";

const tagColors = {
  GrowthMindset: { backgroundColor: "#B3EFBD", color: "rgba(0,0,0,0.8)" },
  StayMotivated: { backgroundColor: "#B3EFBD", color: "rgba(0,0,0,0.8)" },
  YouCan: { backgroundColor: "#B3EFBD", color: "rgba(0,0,0,0.8)" },
  HealingJourney: { backgroundColor: "#A8DAFF", color: "rgba(0,0,0,0.8)" },
  Recovery: { backgroundColor: "#A8DAFF", color: "rgba(0,0,0,0.8)" },
  EmotionalHealing: { backgroundColor: "#A8DAFF", color: "rgba(0,0,0,0.8)" },
  JournalThoughts: { backgroundColor: "#B3F4EF", color: "rgba(0,0,0,0.8)" },
  InnerVoice: { backgroundColor: "#B3F4EF", color: "rgba(0,0,0,0.8)" },
  SelfReflection: { backgroundColor: "#B3F4EF", color: "rgba(0,0,0,0.8)" },
  MentalWellness: { backgroundColor: "#D3BDFF", color: "rgba(0,0,0,0.8)" },
  StayStrong: { backgroundColor: "#D3BDFF", color: "rgba(0,0,0,0.8)" },
  EmotionalBalance: { backgroundColor: "#D3BDFF", color: "rgba(0,0,0,0.8)" },
  SafeSpace: { backgroundColor: "#FFA8DB", color: "rgba(0,0,0,0.8)" },
  YouAreNotAlone: { backgroundColor: "#FFA8DB", color: "rgba(0,0,0,0.8)" },
  ShareYourStory: { backgroundColor: "#FFA8DB", color: "rgba(0,0,0,0.8)" },
  SelfCare: { backgroundColor: "#FFD3A8", color: "rgba(0,0,0,0.8)" },
  HolisticWellness: { backgroundColor: "#FFD3A8", color: "rgba(0,0,0,0.8)" },
  MindBodyBalance: { backgroundColor: "#FFD3A8", color: "rgba(0,0,0,0.8)" },
  InnerPeace: { backgroundColor: "#FFE299", color: "rgba(0,0,0,0.8)" },
  SpiritualAwakening: { backgroundColor: "#FFE299", color: "rgba(0,0,0,0.8)" },
  EnergyHealing: { backgroundColor: "#FFE299", color: "rgba(0,0,0,0.8)" },
};

const Tag = ({ name }) => {
  const style = tagColors[name] || { backgroundColor: "#ddd", color: "#000" }; // Default style

  return (
    <div
      style={{
        display: "flex",
        padding: "6px 16px",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "14px",
        borderRadius: "100px",
        color: "var(--Black, rgba(0, 0, 0, 0.80))",
        fontFamily: "DM Sans",
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "21px",
        ...style,
      }}
    >
      {name}
    </div>
  );
};

export default Tag;
