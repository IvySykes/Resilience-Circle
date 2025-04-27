import React from "react";

const Footer = () => {
  return (
    <div>
      <div
        style={{
          display: "flex",
          width: "1400px",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          margin: "40px auto 0px auto",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "24px 12px",
            flexDirection: "column",
            alignItems: "flex-start",
            alignSelf: "stretch",
            gap: "24px",
            borderRadius: "16px",
            background:
              "radial-gradient(11.04% 64.25% at 11.04% 2.51%, rgba(102, 213, 117, 0.28) 31.32%, rgba(102, 213, 117, 0.00) 100%), radial-gradient(12.88% 66.2% at 88.92% 0%, rgba(255, 201, 67, 0.28) 31.32%, rgba(255, 201, 67, 0.00) 100%), radial-gradient(9.54% 94.41% at 78.83% 94.41%, rgba(211, 189, 255, 0.28) 31.32%, rgba(211, 189, 255, 0.16) 65.09%, rgba(211, 189, 255, 0.00) 100%), radial-gradient(10.34% 101.96% at 28.21% 94.97%, rgba(255, 168, 219, 0.28) 31.32%, rgba(255, 168, 219, 0.16) 65.09%, rgba(255, 168, 219, 0.00) 100%), rgba(230, 230, 238, 0.40)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              alignSelf: "stretch",
            }}
          >
            <p
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                /* 24px-SemiBold */
                fontFamily: "DM Sans",
                fontSize: "24px",
                fontStyle: "normal",
                fontWeight: "600",
                lineHeight: "36px",
              }}
            >
              Made by Jayasri Chakraborty
            </p>
            <p
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                /* 18px-SemiBold */
                fontFamily: "DM Sans",
                fontSize: "18px",
                fontStyle: "normal",
                fontWeight: "600",
                lineHeight: "27px" /* 150% */,
              }}
            >
              BCA 2022-2025 Enrollment no - A91404822048
            </p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
              alignSelf: "stretch",
            }}
          >
            <p
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                /* 20px-Medium */
                fontFamily: "DM Sans",
                fontSize: "20px",
                fontStyle: "normal",
                fontWeight: "500",
                lineHeight: "30px" /* 150% */,
              }}
            >
              Amity Institute of Information Technology
            </p>
            <div
              style={{
                width: "8px",
                height: "8px",
                background: "var(--Black, rgba(0, 0, 0, 0.80))",
                borderRadius: "100%",
              }}
            ></div>
            <p
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                /* 24px-SemiBold */
                fontFamily: "DM Sans",
                fontSize: "24px",
                fontStyle: "normal",
                fontWeight: "600",
                lineHeight: "36px",
              }}
            >
              Amity University Kokata
            </p>
          </div>
        </div>
        <div
          style={{
            height: "40px",
            alignSelf: "stretch",
            background: "var(--White, #FFF)",
          }}
        ></div>
      </div>
    </div>
  );
};

export default Footer;
