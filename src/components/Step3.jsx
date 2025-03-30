import React from "react";

const Step3 = () => {
  return (
    <div>
      <div
        style={{
          height: 33,
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          gap: 12,
          display: "inline-flex",
        }}
      >
        <div style={{ alignSelf: "stretch" }}>
          <span
            style={{
              color: "rgba(0, 0, 0, 0.80)",
              fontSize: 14,
              fontFamily: "DM Sans",
              fontWeight: 600,
              lineHeight: "21px",
              wordWrap: "break-word",
            }}
          >
            Step 3 /{" "}
          </span>
          <span
            style={{
              color: "rgba(0, 0, 0, 0.80)",
              fontSize: 14,
              fontFamily: "DM Sans",
              fontWeight: 400,
              lineHeight: "21px",
              wordWrap: "break-word",
            }}
          >
            3
          </span>
        </div>
        <div data-svg-wrapper>
          <svg
            width="381"
            height="8"
            viewBox="0 0 381 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 4H120.33"
              stroke="#66D575"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M4 3H44"
              stroke="white"
              strokeOpacity="0.32"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M132.333 4H248.663"
              stroke="#66D575"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M132.333 3H172.333"
              stroke="white"
              strokeOpacity="0.32"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M260.667 4H376.997"
              stroke="#66D575"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M260.667 3H300.667"
              stroke="white"
              strokeOpacity="0.32"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Step3;
