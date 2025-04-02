import { useState, useRef } from "react";
import SelectTags from "./SelectTags";
import { XMarkIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { useUser } from "../context/UserContext";
import MultiButton from "./MultiButton";
import { usePost } from "../context/PostContext";
const PostModal = ({ onClose }) => {
  const { user } = useUser();
  const { addPost } = usePost();
  const fileInputRef = useRef(null);
  const [caption, setCaption] = useState("");
  const [images, setImages] = useState([]);
  const [triggerOn, setTriggerOn] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setImages([...images, ...imageUrls]);
  };

  const handlePost = () => {
    // Create a new post object
    const newPost = {
      id: Date.now(), // Unique ID for the post
      caption,
      images,
      triggerOn, // Store trigger state in the post
      tags: selectedTags, // Include selected tags
      // stars,
      // shares,
      // comments,
    };

    // Add the post to the profile page (or any relevant pages)
    addPost(newPost);
    onClose(); // Close the modal after posting
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        overflowY: "auto",
        background: "rgba(0, 0, 0, 0.5)", // Dark overlay
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: "99999999999999",
      }}
      onClick={onClose} // Close when clicking outside modal
    >
      <div
        style={{
          position: "absolute",
          top: "0",
          display: "flex",
          flexDirection: "column",
          gap: "0px",
        }}
      >
        <div
          style={{ width: "520px", height: "40px", background: "transparent" }}
        ></div>
        <div
          style={{
            overflowY: "auto",
            top: "40px",
            display: "flex",
            width: "520px",
            padding: "16px",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "24px",
            borderRadius: "24px",
            background: "rgba(230, 230, 238, 0.64)",
            backdropFilter: "blur(32px)",
            zIndex: 99999999, // Ensure it's above the overlay
          }}
          onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside modal
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              alignSelf: "stretch",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <img
                src={user.avatar?.url || ""}
                alt="Profile Picture"
                style={{ width: "40px", height: "40px", borderRadius: "100%" }}
              />
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    color: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fontFamily: "DM Sans",
                    fontSize: "20px",
                    fontWeight: "600",
                    lineHeight: "30px",
                  }}
                >
                  Jane Doe
                </span>
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "100%",
                    background: "var(--Black, rgba(0, 0, 0, 0.80))",
                  }}
                ></div>
                <span
                  style={{
                    color: "var(--Dark-Gray, #4f4e4e)",
                    fontFamily: "DM Sans",
                    fontSize: "16px",
                    fontWeight: "400",
                    lineHeight: "24px",
                  }}
                >
                  Just now
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                display: "flex",
                padding: "6px",
                alignItems: "flex-start",
                borderRadius: "100px",
                background: "var(--Orange, #FFD3A8)",
                cursor: "pointer",
              }}
            >
              <XMarkIcon
                style={{
                  width: "24px",
                  height: "24px",
                  strokeWidth: "1.6px",
                  stroke: "rgba(0,0,0, 0.8)",
                }}
              />
            </button>
          </div>
          <textarea
            placeholder="Express your thoughts openly, this is a safe space"
            value={caption}
            onChange={(e) => {
              setCaption(e.target.value);
              e.target.style.height = "auto"; // Reset height first
              e.target.style.height = `${e.target.scrollHeight}px`; // Auto adjust height
            }}
            style={{
              border: "none",
              outline: "none",
              width: "100%",
              resize: "none",
              overflow: "hidden",
              fontFamily: "DM Sans",
              fontSize: "16px",
              color: "rgba(0,0,0,0.8)",
            }}
            rows="1"
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
            onClick={() => fileInputRef.current.click()} // Triggers file input
          >
            <div
              style={{
                display: "flex",
                padding: "8px",
                alignItems: "center",
                gap: "10px",
                borderRadius: "100px",
                background: "rgba(117, 117, 117, 0.48)",
              }}
            >
              <PhotoIcon
                style={{
                  height: "42px",
                  width: "42px",
                  strokeWidth: "1.2px",
                  stroke: "rgba(0,0,0,0.8)",
                }}
              />
            </div>
            <span
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                fontFamily: "DM Sans",
                fontSize: "18px",
                fontWeight: "500",
                lineHeight: "27px",
              }}
            >
              Upload Pictures
            </span>
            <input
              type="file"
              multiple
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageUpload}
              hidden
            />
          </div>
          {images.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: "24px",
                overflowX: "auto",
                width: "100%",
                whiteSpace: "nowrap",
                scrollSnapType: "x mandatory",
              }}
            >
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Preview"
                  style={{
                    scrollSnapAlign: "start",
                    borderRadius: "18px",
                    width: "406px",
                  }}
                />
              ))}
            </div>
          )}
          <SelectTags setSelectedTags={setSelectedTags} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              alignSelf: "stretch",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "18px",
                  fontWeight: "400",
                  lineHeight: "27px",
                }}
              >
                Triggers
              </span>
              <div
                style={{
                  width: "52px",
                  height: "32px",
                  background: triggerOn ? "#FF7556" : "#757575",
                  borderRadius: "100px",
                  display: "flex",
                  alignItems: "center",
                  padding: "4px",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
                onClick={() => setTriggerOn(!triggerOn)}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    background: "white",
                    borderRadius: "100%",
                    transition: "transform 0.3s",
                    transform: triggerOn
                      ? "translateX(20px)"
                      : "translateX(0px)",
                  }}
                ></div>
              </div>
            </div>
            <MultiButton
              text="Post"
              size="large"
              variant="primary"
              onClick={handlePost}
            />
          </div>
        </div>
        <div
          style={{ width: "520px", height: "40px", background: "transparent" }}
        ></div>
      </div>
    </div>
  );
};

export default PostModal;
