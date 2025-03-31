import React, { useState } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import MultiButton from "./MultiButton";
import Grateful from "../images/Grateful.svg";
import Meditation from "../images/Meditation.svg";
import Mood from "../images/Mood.svg";
import Sound from "../images/Sound.svg";
import { AdjustmentsVerticalIcon } from "@heroicons/react/24/outline";
import PostModal from "./PostModal";
const Card = React.memo(({ text, image, description }) => {
  return (
    <div
      style={{
        display: "flex",
        padding: "12px",
        alignItems: "center",
        gap: "16px",
        alignSelf: "stretch",
        borderRadius: "16px",
        background: "var(--Gray, #E6E6EE)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flex: "1 0 0",
        }}
      >
        <img
          style={{ width: "40px", height: "40px" }}
          src={image}
          alt={text}
          loading="lazy"
        />
        <p
          style={{
            color: "var(--Dark-Gray, #757575)",
            /* 14px-Regular */
            fontFamily: "DM Sans",
            fontSize: "14px",
            fontStyle: "normal",
            fontWeight: "400",
            lineHeight: "21px",
            flex: "1 0 0",
            alignSelf: "stretch" /* 150% */,
          }}
        >
          {description}
        </p>
      </div>
      <ChevronRightIcon
        style={{
          width: "24px",
          height: "24px",
          strokeWidth: "1.8px",
          stroke: "var(--Dark-Gray, #757575)",
        }}
      />
    </div>
  );
});

const LeftSidebar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cardsData = [
    {
      text: "Grateful image",
      image: Grateful,
      description: "What is one thing you are grateful for today ?",
    },
    {
      text: "Meditation image",
      image: Meditation,
      description: "Take a deep breath. Explore meditation resources",
    },
    {
      text: "Mood image",
      image: Mood,
      description: "How is your mood today ? Track your healing journey",
    },
    {
      text: "Sound image",
      image: Sound,
      description:
        "Listen to calming music, new sound therapy resources launched !",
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
        left: "120px",
        top: "120px",
        zIndex: "10",
      }}
    >
      <div
        style={{
          width: "332px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          alignSelf: "stretch",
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
          Quick actions
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <p
            style={{
              color: "var(--Dark-Gray, #757575)",
              fontFamily: "DM Sans",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "24px",
              textDecorationLine: "underline",
              textDecorationStyle: "solid",
              textDecorationSkipInk: "auto",
              textDecorationThickness: "auto",
              textUnderlineOffset: "auto",
              textUnderlinePosition: "from-font",
            }}
          >
            Customize
          </p>
          <AdjustmentsVerticalIcon
            style={{
              width: "28px",
              height: "28px",
              strokeWidth: "1.6px",
              stroke: "var(--Dark-Gray, #757575)",
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          width: "332px",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "12px",
        }}
      >
        {cardsData.map((card, index) => (
          <Card key={index} {...card} />
        ))}
        <div
          style={{
            display: "flex",
            width: "332px",
            alignItems: "flex-start",
            gap: "10px",
          }}
        >
          <div>
            <MultiButton
              text="Create post"
              size="medium_ii"
              variant="outline"
              onClick={() => setIsModalOpen(true)}
            />

            {isModalOpen && <PostModal onClose={() => setIsModalOpen(false)} />}
          </div>
          <MultiButton
            text="Create community"
            size="medium"
            variant="outline"
          />
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
