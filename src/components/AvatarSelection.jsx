import { useState, useEffect } from "react";
import { avatars, loadAvatars } from "../utils/importAvatars"; // Dynamically import avatars
import { useUser } from "../context/UserContext";
const AvatarSelection = () => {
  const { user, updateAvatar } = useUser();
  const [loadedAvatars, setLoadedAvatars] = useState([]);
  useEffect(() => {
    async function fetchAvatars() {
      await loadAvatars();
      console.log(avatars); // See the compressed avatars
      setLoadedAvatars(avatars); // Store in local state
    }

    fetchAvatars();
  }, []);
  return (
    <div
      style={{
        display: "flex",
        width: 373,
        paddingBottom: 32,
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
        borderRadius: 32,
        border: "0.8px solid var(--Dark-Blue, #3DADFF)",
        background:
          "radial-gradient(59.4% 27.86% at 50.13% 1.17%, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.00) 100%), #A8DAFF",
      }}
    >
      <div
        style={{
          paddingLeft: 32,
          paddingRight: 32,
          paddingTop: 16,
          paddingBottom: 16,
          justifyContent: "center",
          alignItems: "center",
          display: "inline-flex",
        }}
      >
        <div
          style={{
            color: "rgba(0, 0, 0, 0.80)",
            fontSize: 20,
            fontFamily: "DM Sans",
            fontWeight: "500",
          }}
        >
          Choose an avatar
        </div>
      </div>
      <div
        style={{
          width: 373,
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)", // 4 avatars per row
          rowGap: "12px", // Row & Column gap of 12px
          columnGap: "10px",
          padding: "0 12px", // Left & Right padding of 12px
          justifyContent: "center",
        }}
      >
        {loadedAvatars.map((avatarImg, index) => (
          <div
            key={index}
            onClick={() => updateAvatar(avatarImg)}
            style={{
              width: 80,
              height: 80,
              flexShrink: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                backgroundColor: "#A8DAFF",
                borderRadius: "100%",
                fill: "var(--Blue, #A8DAFF)",
                boxShadow:
                  "-2px -2px 8px 0px rgba(255, 255, 255, 0.64) inset, 2px 2px 8px 0px rgba(61, 173, 255, 0.64) inset",
                filter:
                  "drop-shadow(2px 2px 16px rgba(61, 173, 255, 0.32)) drop-shadow(-1px -1px 2px rgba(255, 255, 255, 0.32))",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  strokeWidth: 2.5,
                  border:
                    user.avatar?.filename === avatarImg.split("/").pop()
                      ? "2.5px solid #1565C0"
                      : "none",
                  borderRadius: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <img
                  src={avatarImg}
                  alt={`Avatar ${index}`}
                  style={{ width: 64, height: 64, borderRadius: "50%" }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvatarSelection;
