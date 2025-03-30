import React, { useState } from "react";

const MultiButton = ({
  text,
  icon: Icon, // Pass the default icon component
  clickedIcon: ClickedIcon, // Pass an alternate icon for clicked state
  onClick,
  variant = "primary",
  size = "medium",
  onlyIcon = false,
  disabled = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Styles for different button variants
  const styles = {
    primary: {
      fontWeight: "600",
      border: "0.6px solid var(--Dark-Green, #66D575)",
      borderBottom: isHovered
        ? "3px solid var(--Dark-Green, #66D575)"
        : "0.6px solid var(--Dark-Green, #66D575)",
      color: isClicked ? "white" : "var(--Black, rgba(0, 0, 0, 0.80))",
      backgroundColor: isClicked ? "#008000" : "#66D575", // Change color on click
      borderRadius: "100px",
    },
    outline: {
      border: "0.6px solid var(--Dark-Green, #66D575)",
      borderBottom: isHovered
        ? "3px solid var(--Dark-Green, #66D575)"
        : "0.6px solid var(--Dark-Green, #66D575)",
      color: "var(--Black, rgba(0, 0, 0, 0.80))",
      backgroundColor: isClicked ? "#B3EFBD" : "transparent",
      borderRadius: "100px",
    },
  };

  const sizes = {
    extrasmall: {
      padding: "8px 8px",
      fontSize: "14px",
      fontFamily: "DM Sans",
      fontWeight: "500",
    },
    small: {
      padding: "6px 16px",
      fontSize: "14px",
      fontFamily: "DM Sans",
      fontWeight: "500",
    },
    medium_iii: {
      padding: "8px 16px",
      fontSize: "16px",
      fontFamily: "DM Sans",
      fontWeight: "500",
    },
    medium: {
      padding: "8px 24px",
      fontSize: "16px",
      fontFamily: "DM Sans",
      fontWeight: "500",
    },
    medium_ii: {
      padding: "8px 20px",
      fontSize: "16px",
      fontFamily: "DM Sans",
      fontWeight: "500",
    },
    large: {
      padding: "12px 32px",
      fontSize: "18px",
      fontFamily: "DM Sans",
      fontWeight: "500",
    },
  };

  const handleClick = () => {
    setIsClicked(!isClicked); // Toggle clicked state
    if (onClick) onClick(); // Execute the provided onClick function
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "100px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        gap: onlyIcon ? "0" : "8px",
        transition: "background 0.3s ease, color 0.3s ease, border 0.1s ease",
        ...styles[variant],
        ...sizes[size],
      }}
      disabled={disabled}
    >
      {/* Text (if not onlyIcon) */}
      {!onlyIcon && text}

      {/* Icon (change on click if alternate icon provided) */}
      {Icon &&
        (isClicked && ClickedIcon ? (
          <ClickedIcon
            style={{ width: "24px", height: "24px", color: "#FFF" }}
          />
        ) : (
          <Icon
            style={{
              width: "24px",
              height: "24px",
              color: isClicked ? "#FFF" : "#000",
            }}
          />
        ))}
    </button>
  );
};

export default MultiButton;
