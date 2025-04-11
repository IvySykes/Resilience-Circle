import React from "react";
import { Link } from "react-router-dom";
import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";
import MultiButton from "./MultiButton";
import Amanda from "../images/Amanda.svg";
import Mark from "../images/Mark.svg";
import Daisy from "../images/Daisy.svg";
const Card = React.memo(({ name, text, image, description }) => {
  return (
    <div
      style={{
        display: "flex",
        padding: "12px",
        alignItems: "center",
        gap: "8px",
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "2px",
            flex: "1 0 0",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "2px",
            }}
          >
            <p
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                /* 14px-Medium */
                fontFamily: "DM Sans",
                fontSize: "16px",
                fontStyle: "normal",
                fontWeight: "500",
                lineHeight: "24px" /* 150% */,
              }}
            >
              {name}
            </p>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="21"
                viewBox="0 0 20 21"
                fill="none"
              >
                <path
                  d="M13.9217 14.8749C14.2683 14.5695 14.4984 14.1535 14.5732 13.6977C14.6478 13.2419 14.5624 12.7743 14.3314 12.3743C14.1005 11.9743 13.7382 11.6665 13.3061 11.5034C12.8739 11.3401 12.3987 11.3315 11.9609 11.479C11.8675 11.0287 11.6217 10.6243 11.2651 10.334C10.9083 10.0436 10.4625 9.88513 10.0026 9.88513C9.54266 9.88513 9.09683 10.0436 8.74008 10.334C8.38341 10.6243 8.13768 11.0287 8.0443 11.479C7.60656 11.3315 7.13128 11.3401 6.69917 11.5034C6.26706 11.6665 5.90475 11.9743 5.67377 12.3743C5.4428 12.7743 5.3574 13.2419 5.43208 13.6977C5.50676 14.1535 5.73692 14.5695 6.08346 14.8749C5.73692 15.1803 5.50676 15.5962 5.43208 16.052C5.3574 16.5078 5.4428 16.9755 5.67377 17.3755C5.90475 17.7755 6.26706 18.0832 6.69917 18.2464C7.13128 18.4095 7.60656 18.4182 8.0443 18.2707C8.1357 18.7233 8.38083 19.1303 8.73816 19.4226C9.0955 19.715 9.543 19.8748 10.0047 19.8748C10.4663 19.8748 10.9138 19.715 11.2712 19.4226C11.6285 19.1303 11.8737 18.7233 11.9651 18.2707C12.4028 18.4182 12.8781 18.4095 13.3102 18.2464C13.7423 18.0832 14.1047 17.7755 14.3356 17.3755C14.5666 16.9755 14.652 16.5078 14.5773 16.052C14.5026 15.5962 14.2725 15.1803 13.9259 14.8749H13.9217Z"
                  fill="#9747FF"
                />
                <path
                  d="M10 16C9.44773 16 9 15.5523 9 15C9 14.4477 9.44773 14 10 14"
                  fill="white"
                />
                <path
                  d="M10 16C10.5523 16 11 15.5523 11 15C11 14.4477 10.5523 14 10 14"
                  fill="white"
                />
                <path
                  d="M10.7 10L13.8517 7.75C14.0136 7.63431 14.1456 7.48163 14.2366 7.30464C14.3276 7.12767 14.3751 6.93152 14.375 6.7325V2.375C14.375 2.04348 14.2433 1.72553 14.0089 1.49112C13.7745 1.2567 13.4565 1.125 13.125 1.125H6.875C6.54348 1.125 6.22553 1.2567 5.99112 1.49112C5.7567 1.72553 5.625 2.04348 5.625 2.375V6.73167C5.6248 6.93083 5.67219 7.12714 5.76323 7.30428C5.85425 7.48141 5.98629 7.63423 6.14833 7.75L9.3025 10"
                  fill="#9747FF"
                />
              </svg>
            </div>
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
      </div>
      {/* <MultiButton
        icon={ChatBubbleOvalLeftEllipsisIcon}
        onlyIcon={true}
        variant="outline"
        size="extrasmall"
      /> */}
    </div>
  );
});

const RightSidebar = () => {
  const cardsData = [
    {
      name: "Amanda Thorn",
      text: "Amanda image",
      image: Amanda,
      description:
        "I am a compassionate mental health practitioner dedicated ...",
    },
    {
      name: "Mark Spencer",
      text: "Mark image",
      image: Mark,
      description:
        "I have expertise in therapy approach, CBT, mindfulness, tr...",
    },
    {
      name: "Daisy Dove",
      text: "Daisy image",
      image: Daisy,
      description:
        "I am passionate about mental wellness and resilience, I  em....",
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
          People who may help you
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
          {cardsData.map((card, index) => {
            const cardComponent = <Card key={index} {...card} />;

            return card.name === "Amanda Thorn" ? (
              <Link
                to="/AmandaProfile"
                key={index}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {cardComponent}
              </Link>
            ) : (
              cardComponent
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
