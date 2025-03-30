import React, { useState, useRef } from "react";
import Profile from "../images/Profile.svg";
import Camera from "../images/Camera.svg";
import imageCompression from "browser-image-compression";
const PhotoSelection = () => {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  // Open file explorer on clicking the camera button
  const handleClick = () => {
    fileInputRef.current.click();
  };

  // Handle file selection
  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      // Compression options
      const options = {
        maxSizeMB: 0.2, // Reduce size to around 200KB
        // maxWidthOrHeight: 300,  // Resize if needed
        useWebWorker: true, // Improves performance
      };

      try {
        const compressedFile = await imageCompression(file, options);
        const imageUrl = URL.createObjectURL(compressedFile);
        setImage(imageUrl);
      } catch (error) {
        console.error("Image compression error:", error);
      }
    }
  };

  return (
    <div style={{ width: 120, height: 120, position: "relative" }}>
      {/* Profile Picture or Placeholder */}
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#D3BDFF",
          boxShadow: "3px 3px 12px rgba(151, 71, 255, 0.64) inset",
          borderRadius: 9999,
        }}
      >
        {image ? (
          <img
            src={image}
            alt="Profile"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 96,
              height: 96,
              flexShrink: 0,
              borderRadius: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <img
            src={Profile}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 96,
              height: 96,
              flexShrink: 0,
              borderRadius: "100%",
            }}
          ></img>
        )}
      </div>

      {/* Camera Button */}
      <div onClick={handleClick}>
        <div
          style={{
            cursor: "pointer",
            position: "absolute",
            bottom: "0%",
            right: "0%",
            paddingLeft: 12,
            paddingRight: 12,
            paddingTop: 14,
            paddingBottom: 14,
            background: "#9747FF",
            overflow: "hidden",
            borderRadius: 100,
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: 10,
            display: "inline-flex",
          }}
        >
          <img src={Camera} style={{ width: 22, height: 18 }} />
        </div>
      </div>
      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageChange}
        className="hidden"
        style={{ display: "none" }}
      />
    </div>
  );
};

export default PhotoSelection;
