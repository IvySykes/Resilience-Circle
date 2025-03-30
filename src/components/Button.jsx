import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Button = ({ path, onClick, ...props }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate(); // Hook to navigate programmatically

  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault(); // Prevents default form submission
      onClick(e); // Calls the form submission function
    }
    navigate(path); // Navigates only if no validation errors
  };

  return (
    <button
      type="button" // Prevents unintended form submission
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...props.style,
        cursor: "pointer",
        width: 373,
        height: 48,
        paddingTop: 12,
        paddingBottom: 12,
        background:
          "linear-gradient(0deg, #B3EFBD 0%, #B3EFBD 100%), radial-gradient(20.69% 63.78% at 13.04% 31.74%, rgba(255, 255, 255, 0.72) 0%, #B3EFBD 35%, #66D575 100%)",
        borderRadius: 12,
        borderLeft: "0.50px #66D575 solid",
        borderTop: "0.50px #66D575 solid",
        borderRight: "0.50px #66D575 solid",
        borderBottom: isHovered ? "5px #66D575 solid" : "0.50px #66D575 solid",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        display: "inline-flex",
        transform: isHovered ? "translateY(-2px)" : "translateY(0)",
        transition: "border-bottom 0.2s ease, transform 0.2s ease",
      }}
    >
      <div
        style={{
          color: "rgba(0, 0, 0, 0.80)",
          fontSize: 16,
          fontFamily: "DM Sans",
          fontWeight: "500",
          lineHeight: "24px",
          wordWrap: "break-word",
        }}
      >
        Continue
      </div>
    </button>
  );
};

export default Button;
