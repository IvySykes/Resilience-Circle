import { useState } from "react";
import {
  StarIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  BookmarkIcon,
  FlagIcon,
  EllipsisHorizontalIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import MultiButton from "./MultiButton";
import ShareButton from "./ShareButton";
const commonGreenStyle = {
  backgroundColor: "#B3EFBD",
  color: "rgba(0,0,0,0.8)",
};
const commonTealStyle = {
  backgroundColor: "#B3F4EF",
  color: "rgba(0,0,0,0.8)",
};
const commonBlueStyle = {
  backgroundColor: "#A8DAFF",
  color: "rgba(0,0,0,0.8)",
};
const commonVioletStyle = {
  backgroundColor: "#D3BDFF",
  color: "rgba(0,0,0,0.8)",
};
const commonPinkStyle = {
  backgroundColor: "#FFA8DB",
  color: "rgba(0,0,0,0.8)",
};
const commonOrangeStyle = {
  backgroundColor: "#FFD3A8",
  color: "rgba(0,0,0,0.8)",
};
const commonYellowStyle = {
  backgroundColor: "#FFE299",
  color: "rgba(0,0,0,0.8)",
};
const tagColors = {
  GrowthMindset: commonGreenStyle,
  StayMotivated: commonGreenStyle,
  YouCan: commonGreenStyle,
  HealingJourney: commonBlueStyle,
  Recovery: commonBlueStyle,
  EmotionalHealing: commonBlueStyle,
  JournalThoughts: commonTealStyle,
  InnerVoice: commonTealStyle,
  SelfReflection: commonTealStyle,
  MentalWellness: commonVioletStyle,
  StayStrong: commonVioletStyle,
  EmotionalBalance: commonVioletStyle,
  SafeSpace: commonPinkStyle,
  YouAreNotAlone: commonPinkStyle,
  ShareYourStory: commonPinkStyle,
  SelfCare: commonOrangeStyle,
  HolisticWellness: commonOrangeStyle,
  MindBodyBalance: commonOrangeStyle,
  InnerPeace: commonYellowStyle,
  SpiritualAwakening: commonYellowStyle,
  EnergyHealing: commonYellowStyle,
};
const filledLotusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="20"
    viewBox="0 0 28 20"
    fill="none"
  >
    <path
      d="M27.7764 10.3063C27.5632 9.93894 27.2084 9.67085 26.7916 9.56217C25.8557 9.32767 24.8862 9.24906 23.9237 9.32962C24.4778 6.93091 24.1159 5.03797 23.7517 3.93454C23.4883 3.12687 22.642 2.6473 21.7963 2.82646C20.5294 3.10492 19.33 3.62269 18.2652 4.3508C17.5242 2.77111 16.4038 1.39075 14.9999 0.327754C14.408 -0.109251 13.5924 -0.109251 13.0006 0.327754C11.5974 1.39122 10.4775 2.77148 9.73643 4.3508C8.67136 3.62242 7.47152 3.10464 6.20413 2.82646C5.35837 2.64751 4.51233 3.12774 4.24992 3.93571C3.88566 5.03914 3.52376 6.93207 4.07788 9.33079C3.11539 9.25022 2.14593 9.32883 1.21003 9.56333C0.793258 9.67201 0.438448 9.9401 0.225222 10.3075C0.00112636 10.685 -0.0587285 11.135 0.0591063 11.5562C0.451852 12.9841 1.66091 15.6979 5.32966 17.8501C8.99841 20.0023 12.2554 20 14.0008 20C15.7462 20 18.9985 20 22.6696 17.8501C26.3407 15.7002 27.5474 12.9841 27.9401 11.5551C28.0587 11.1342 27.9997 10.6842 27.7764 10.3063Z"
      fill="#F849C1"
    />
  </svg>
);
const lotusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="20"
    viewBox="0 0 28 20"
    fill="none"
    style={{ width: "28px", height: "20px", fill: "var(--Dark-Pink, #F849C1)" }}
  >
    <path
      d="M27.7764 10.3063C27.5632 9.93894 27.2084 9.67085 26.7916 9.56217C25.8557 9.32767 24.8862 9.24906 23.9237 9.32962C24.4778 6.93091 24.1159 5.03797 23.7517 3.93454C23.4883 3.12687 22.642 2.6473 21.7963 2.82646C20.5294 3.10492 19.33 3.62269 18.2652 4.3508C17.5242 2.77111 16.4038 1.39075 14.9999 0.327754C14.408 -0.109251 13.5924 -0.109251 13.0006 0.327754C11.5974 1.39122 10.4775 2.77148 9.73643 4.3508C8.67136 3.62242 7.47152 3.10464 6.20413 2.82646C5.35837 2.64751 4.51233 3.12774 4.24992 3.93571C3.88566 5.03914 3.52376 6.93207 4.07788 9.33079C3.11539 9.25022 2.14593 9.32883 1.21003 9.56333C0.793258 9.67201 0.438448 9.9401 0.225222 10.3075C0.00112636 10.685 -0.0587285 11.135 0.0591063 11.5562C0.451852 12.9841 1.66091 15.6979 5.32966 17.8501C8.99841 20.0023 12.2554 20 14.0008 20C15.7462 20 18.9985 20 22.6696 17.8501C26.3407 15.7002 27.5474 12.9841 27.9401 11.5551C28.0587 11.1342 27.9997 10.6842 27.7764 10.3063ZM18.8039 5.68678C19.7808 4.9649 20.9025 4.45375 22.0953 4.18685C22.2265 4.16061 22.3568 4.23597 22.3967 4.36127C22.8642 5.78213 23.3233 8.7215 21.1401 12.4423C20.2638 13.9098 19.1405 15.2217 17.8179 16.3223C18.7291 14.7677 19.4588 12.6667 19.4588 9.90401C19.4699 8.47314 19.2488 7.04964 18.8039 5.68678ZM5.60493 4.36475C5.6434 4.23806 5.77404 4.16094 5.90632 4.18685C7.09913 4.45375 8.22084 4.9649 9.19775 5.68678C8.75278 7.04964 8.5317 8.47314 8.54278 9.90401C8.54278 12.6667 9.27249 14.77 10.1814 16.3188C8.85845 15.2184 7.73516 13.9066 6.8591 12.4388C4.67826 8.72151 5.13744 5.78213 5.60493 4.36475ZM6.06056 16.6513C2.82134 14.7549 1.77126 12.4167 1.4331 11.1865C1.41519 11.1234 1.42418 11.0558 1.45802 10.9993C1.48378 10.9544 1.52632 10.9211 1.57667 10.9063C2.5356 10.6728 3.53264 10.6305 4.50858 10.7819C4.80963 11.5988 5.18406 12.3879 5.62748 13.1399C6.84482 15.1985 8.50483 16.9728 10.4922 18.3396C8.92546 18.0358 7.42539 17.4643 6.06056 16.6513ZM14.0008 18.4722C12.9709 17.7513 9.96661 15.1933 9.96661 9.90401C9.96661 4.8624 12.6885 2.30672 13.8584 1.44165C13.9428 1.37964 14.0588 1.37964 14.1432 1.44165C15.3131 2.30673 18.035 4.8624 18.035 9.90401C18.035 15.2258 15.0461 17.7524 14.0008 18.4722ZM26.5661 11.1912C26.228 12.4167 25.1779 14.7549 21.9387 16.656C20.5724 17.4673 19.0711 18.0368 17.5034 18.3385C19.4908 16.9717 21.1509 15.1974 22.3682 13.1387C22.8136 12.3873 23.19 11.5986 23.493 10.7819C24.4701 10.6317 25.4679 10.6756 26.4273 10.9109C26.4777 10.9257 26.5202 10.9591 26.546 11.004C26.579 11.0608 26.5871 11.1283 26.5685 11.1912H26.5661Z"
      fill="#F849C1"
    />
  </svg>
);
const PostCard = ({ post, imageWidth = "100%" }) => {
  const [isClicked, setIsClicked] = useState(false);
  if (!post) return null; // Prevents errors if post is undefined

  const [stars, setStars] = useState(post?.stars || 0);
  const [shares, setShares] = useState(post?.shares || 0);
  const [starred, setStarred] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleClick = () => {
    setIsBookmarked(!isBookmarked); // Toggle state
    performFunction(); // Call your function here
  };

  const performFunction = () => {
    console.log(isBookmarked ? "Removed from bookmarks" : "Added to bookmarks");
  };
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "8px",
        zIndex: "0",
      }}
    >
      <div>
        {post.triggerEnabled && (
          <div
            style={{
              width: post.width,
              display: "flex",
              padding: "8px 12px",
              alignItems: "center",
              gap: "8px",
              borderRadius: "8px",
              background: "rgba(255, 226, 153, 0.40)",
            }}
          >
            <ExclamationTriangleIcon
              style={{
                width: "24px",
                height: "24px",
                strokeWidth: "2px",
                stroke: "var(--Schemes-Error, #B3261E)",
              }}
            />
            <span
              style={{
                color: "var(--Black, rgba(0, 0, 0, 0.80))",
                fontFamily: "DM Sans",
                fontSize: "14px",
                fontStyle: "normal",
                fontWeight: "400",
                lineHeight: "21px",
              }}
            >
              {post.triggerMessage}
            </span>
          </div>
        )}
      </div>
      <div
        style={{
          width: post.width,
          display: "inline-flex",
          padding: "12px",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "24px",
          borderRadius: "24px",
          background: "var(--Gray, #E6E6EE)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "16px",
            alignSelf: "stretch",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              alignSelf: "stretch",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <img
                src={post?.userImage}
                alt="Profile Picture"
                style={{ width: "40px", height: "40px", borderRadius: "100%" }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  gap: "2px",
                }}
              >
                <p
                  style={{
                    color: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fontFamily: "DM Sans",
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: "500",
                    lineHeight: "21px",
                  }}
                >
                  {post?.username}
                </p>
                <p
                  style={{
                    color: "var(--Dark-Gray, #757575)",
                    fontFamily: "DM Sans",
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "21px",
                  }}
                >
                  {post?.time}
                </p>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <MultiButton
                text={isClicked ? "Resonated" : "Resonate"} // Toggle text
                icon={lotusIcon}
                clickedIcon={filledLotusIcon}
                variant="outline"
                size="medium_iii"
                onClick={() => setIsClicked(!isClicked)} // Toggle state
              />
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
          {/* Content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "12px",
            }}
          >
            {post?.caption && (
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
                {post.caption}
              </p>
            )}
            {post?.images?.length > 0 && (
              <div style={{ position: "relative" }}>
                <img
                  src={post.images[currentImage]}
                  alt="Post"
                  style={{
                    borderRadius: "16px",
                    width: "100%",
                    height: `calc(${imageWidth} * 5 / 4)`,
                    objectFit: "cover",
                  }}
                />
                {/* Image Dots */}
                {post.images.length > 1 && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "12px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      gap: "8px",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {post.images.map((_, index) => (
                      <div
                        key={index}
                        style={{
                          width: currentImage === index ? "12px" : "8px",
                          height: currentImage === index ? "12px" : "8px",
                          borderRadius: "100%",
                          backgroundColor:
                            currentImage === index
                              ? "var(--Dark-Blue, #3DADFF)"
                              : "var(--Gray, #E6E6EE)",
                          cursor: "pointer",
                        }}
                        onClick={() => setCurrentImage(index)}
                      ></div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          {/* Tags */}
          <div
            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
          >
            {post?.tags?.map((tag, index) => (
              <span
                key={index}
                style={{
                  display: "flex",
                  padding: "6px 16px",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "14px",
                  borderRadius: "100px",
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "21px",
                  ...tagColors[tag],
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer",
              }}
            >
              <button
                onClick={() => {
                  setStars(starred ? stars - 1 : stars + 1);
                  setStarred(!starred);
                }}
              >
                {starred ? (
                  <StarIcon
                    style={{
                      cursor: "pointer",
                      width: "28px",
                      height: "28px",
                      fill: "var(--Dark-Yellow, #FFC943)",
                      stroke: "var(--Dark-Yellow, #FFC943)",
                      strokeWidth: "1.6px",
                    }}
                  />
                ) : (
                  <StarIcon
                    style={{
                      cursor: "pointer",
                      width: "28px",
                      height: "28px",
                      strokeWidth: "1.2px",
                      stroke: "var(--Black, rgba(0, 0, 0, 0.80))",
                    }}
                  />
                )}
              </button>
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "24px",
                }}
              >
                {stars}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer",
              }}
            >
              <ChatBubbleOvalLeftEllipsisIcon
                style={{
                  width: "28px",
                  height: "28px",
                  strokeWidth: "1.2px",
                  stroke: "var(--Black, rgba(0, 0, 0, 0.80))",
                }}
              />
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "24px",
                }}
              >
                {post?.comments || 0}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer",
              }}
            >
              <ShareButton postId={post.id} />
              <span
                style={{
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "24px",
                }}
              >
                {shares}
              </span>
            </div>
            <div onClick={handleClick} style={{ cursor: "pointer" }}>
              {isBookmarked ? (
                <BookmarkIcon
                  style={{
                    width: "24px",
                    height: "24px",
                    strokeWidth: "1.8px",
                    stroke: "var(--Dark-Teal, #5AD8CC)", // Change stroke color
                    fill: "var(--Dark-Teal, #5AD8CC)", // Add fill when active
                  }}
                />
              ) : (
                <BookmarkIcon
                  style={{
                    width: "24px",
                    height: "24px",
                    strokeWidth: "1.4px",
                    stroke: "var(--Black, rgba(0, 0, 0, 0.80))",
                    fill: "none",
                  }}
                />
              )}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px",
              alignItems: "center",
              borderRadius: "100px",
              background: "rgba(255, 184, 168, 0.72)",
              cursor: "pointer",
            }}
          >
            <FlagIcon
              style={{
                width: "20px",
                height: "20px",
                strokeWidth: "1.4px",
                stroke: "var(--Black, rgba(0, 0, 0, 0.80))",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
