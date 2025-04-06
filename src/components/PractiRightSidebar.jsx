import React from "react";
import Demo1 from "../avatars/5.png";
import Demo2 from "../avatars/3.png";
import Demo3 from "../avatars/8.png";
const Card = React.memo(({ name, text, image, description }) => {
  return (
    <div
      style={{
        display: "flex",
        padding: "12px",
        alignItems: "flex-start",
        gap: "4px",
        alignSelf: "stretch",
        borderRadius: "16px",
        background: "var(--Gray, #E6E6EE)",
        cursor: "pointer",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <img
          style={{ width: "24px", height: "24px" }}
          src={image}
          alt={text}
          loading="lazy"
        />
        <p
          style={{
            color: "var(--Black, rgba(0, 0, 0, 0.80))",
            /* 14px-Medium */
            fontFamily: "DM Sans",
            fontSize: "14px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "21px" /* 150% */,
          }}
        >
          {name}
        </p>
      </div>
      <p
        style={{
          color: "var(--Dark-Gray, #757575)",
          /* 14px-Regular */
          fontFamily: "DM Sans",
          fontSize: "14px",
          fontStyle: "normal",
          fontWeight: "400",
          lineHeight: "21px",
        }}
      >
        {description}
      </p>
    </div>
  );
});
const PractiRightSidebar = () => {
  const cardsData = [
    {
      name: "Inner_Bloom",
      text: "Demo image 1",
      image: Demo1,
      description:
        "How do I know if I need therapy or just someone to talk to?",
    },
    {
      name: "CalmCorner",
      text: "Demo Image 2",
      image: Demo2,
      description: "What are some signs of unresolved trauma?",
    },
    {
      name: "peacefulPath",
      text: "Demo Image 3",
      image: Demo3,
      description: "Can anxiety affect memory and focus?",
    },
  ];
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "16px",
        position: "fixed",
        right: "120px",
        top: "120px",
      }}
    >
      <div
        style={{
          width: "332px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "16px",
        }}
      >
        <p
          style={{
            color: "var(--Black, rgba(0, 0, 0, 0.80))",
            /* 16px-Regular */
            fontFamily: "DM Sans",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "400",
            lineHeight: "24px" /* 150% */,
          }}
        >
          Answer questions relevant to you
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "12px",
            alignSelf: "stretch",
          }}
        >
          {cardsData.map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PractiRightSidebar;
