import React from "react";
import { practitioner } from "../practitionerData.jsx";
import MultiButton from "./MultiButton.jsx";
import { EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
const PractiProfileCard = ({ isSelf }) => {
  const Amanda = practitioner[0];
  return (
    <div
      style={{
        display: "inline-flex",
        padding: "12px",
        alignItems: "center",
        gap: "24px",
        borderRadius: "24px",
        background: "var(--Gray, #E6E6EE)",
      }}
    >
      <img
        src={Amanda.profilePicture}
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
          gap: "16px",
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
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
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
              {" "}
              {Amanda.name}{" "}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M22.2745 22.9998C22.829 22.5112 23.1972 21.8457 23.3168 21.1164C23.4362 20.387 23.2996 19.6389 22.93 18.9989C22.5605 18.3589 21.9808 17.8665 21.2894 17.6054C20.598 17.3442 19.8376 17.3305 19.1372 17.5665C18.9877 16.846 18.5945 16.1989 18.0238 15.7344C17.453 15.2698 16.7397 15.0162 16.0038 15.0162C15.268 15.0162 14.5546 15.2698 13.9838 15.7344C13.4132 16.1989 13.02 16.846 12.8706 17.5665C12.1702 17.3305 11.4098 17.3442 10.7184 17.6054C10.027 17.8665 9.4473 18.3589 9.07774 18.9989C8.70818 19.6389 8.57154 20.387 8.69104 21.1164C8.81053 21.8457 9.17878 22.5112 9.73325 22.9998C9.17878 23.4885 8.81053 24.154 8.69104 24.8833C8.57154 25.6125 8.70818 26.3608 9.07774 27.0008C9.4473 27.6408 10.027 28.1332 10.7184 28.3942C11.4098 28.6553 12.1702 28.6692 12.8706 28.4332C13.0168 29.1573 13.409 29.8085 13.9808 30.2762C14.5525 30.7441 15.2685 30.9997 16.0072 30.9997C16.7458 30.9997 17.4618 30.7441 18.0336 30.2762C18.6053 29.8085 18.9976 29.1573 19.1438 28.4332C19.8442 28.6692 20.6046 28.6553 21.2961 28.3942C21.9874 28.1332 22.5672 27.6408 22.9366 27.0008C23.3062 26.3608 23.4429 25.6125 23.3234 24.8833C23.2038 24.154 22.8357 23.4885 22.2812 22.9998H22.2745Z"
                fill="#9747FF"
              />
              <path
                d="M15.9999 24.8C15.1163 24.8 14.3999 24.0836 14.3999 23.2C14.3999 22.3163 15.1163 21.6 15.9999 21.6"
                fill="white"
              />
              <path
                d="M16 24.8C16.8836 24.8 17.6 24.0836 17.6 23.2C17.6 22.3163 16.8836 21.6 16 21.6"
                fill="white"
              />
              <path
                d="M17.12 15.2L22.1627 11.6C22.4217 11.4149 22.6329 11.1706 22.7785 10.8874C22.9241 10.6043 23.0001 10.2904 23 9.972V3C23 2.46957 22.7893 1.96085 22.4143 1.58579C22.0392 1.21071 21.5304 1 21 1H11C10.4696 1 9.96085 1.21071 9.58579 1.58579C9.21072 1.96085 9 2.46957 9 3V9.97067C8.99968 10.2893 9.07551 10.6034 9.22116 10.8868C9.3668 11.1703 9.57807 11.4148 9.83733 11.6L14.884 15.2"
                fill="#9747FF"
              />
            </svg>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "16px",
            }}
          >
            {isSelf && (
              <MultiButton text="Edit" variant="outline" size="small" />
            )}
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
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <p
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
          </p>
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "100%",
              background: "rgba(0,0,0,0.8)",
            }}
          ></div>
          <p
            style={{
              color: "var(--Black, rgba(0, 0, 0, 0.80))",
              fontFamily: "DM Sans",
              fontSize: "18px",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "27px",
            }}
          >
            {" "}
            {Amanda.specialization}{" "}
          </p>
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "100%",
              background: "rgba(0,0,0,0.8)",
            }}
          ></div>
          <p
            style={{
              color: "var(--Black, rgba(0, 0, 0, 0.80))",
              fontFamily: "DM Sans",
              fontSize: "18px",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "27px",
            }}
          >
            {Amanda.experience}
          </p>
        </div>
        <p
          style={{
            color: "var(--Black, rgba(0, 0, 0, 0.80))",
            fontFamily: "DM Sans",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "400",
            lineHeight: "24px",
          }}
        >
          {Amanda.bio}
        </p>
      </div>
    </div>
  );
};

export default PractiProfileCard;
