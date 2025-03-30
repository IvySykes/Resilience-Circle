import React from "react";

const Step22 = () => {
  return (
    <div>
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
          {/* Step Indicator */}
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
              Step 2 /{" "}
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
              2
            </span>
          </div>

          {/* Progress Bar for 2 Steps */}
          <div data-svg-wrapper>
            <svg
              width="381"
              height="8"
              viewBox="0 0 381 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Adjusted Step 1 Progress Bar */}
              <path
                d="M4 4H188"
                stroke="#66D575"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M4 3H80"
                stroke="white"
                strokeOpacity="0.32"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Adjusted Step 2 Progress Bar */}
              <path
                d="M200 4H377"
                stroke="#66D575"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M200 3H 280"
                stroke="white"
                strokeOpacity="0.32"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step22;
