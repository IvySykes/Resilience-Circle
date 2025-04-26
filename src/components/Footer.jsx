import React from "react";

const Footer = () => {
  return (
    <div
      style={{
        marginTop: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "1400px",
          flexDirection: "column",
          alignItems: "flex-start",
          margin: "auto",
        }}
      >
        <div
          style={{
            alignSelf: "stretch",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: "rgba(211, 189, 255, 0.76)",
              position: "absolute",
              bottom: "-152px",
              left: "918px",
            }}
          ></div>
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: " rgba(255, 201, 67, 0.56)",
              position: "absolute",
              bottom: "-172px",
              left: "1158px",
            }}
          ></div>
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: "var(--Dark-Green, #66D575)",
              position: "absolute",
              bottom: "-152px",
              left: "70px",
            }}
          ></div>
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: "rgba(255, 168, 219, 0.56)",
              position: "absolute",
              bottom: "-143px",
              left: "299px",
            }}
          ></div>
          <div
            style={{
              display: "flex",
              padding: "24px 12px",
              width: "1400px",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "24px",
              borderRadius: "16px",
              background: "rgba(230, 230, 238, 0.40)",
              backdropFilter: "blur(50px)",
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
