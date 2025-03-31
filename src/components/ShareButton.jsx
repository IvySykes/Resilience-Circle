import { useState } from "react";
import { ShareIcon } from "@heroicons/react/24/outline";
import { useLocation } from "react-router-dom"; // Helps get the current URL

const ShareButton = ({ postId }) => {
  const [shares, setShares] = useState(0);
  const location = useLocation();
  const postUrl = `${window.location.origin}${location.pathname}?post=${postId}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Check out this post!",
          text: "This is an amazing post I found!",
          url: postUrl, // Dynamic URL
        })
        .then(() => setShares(shares + 1))
        .catch((error) => console.log("Sharing failed", error));
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(postUrl);
      alert("Post link copied to clipboard!");
    }
  };

  return (
    <button onClick={handleShare}>
      <ShareIcon
        style={{
          cursor: "pointer",
          width: "24px",
          height: "24px",
          strokeWidth: "1.6px",
          stroke: "var(--Black, rgba(0, 0, 0, 0.80))",
        }}
      />
    </button>
  );
};

export default ShareButton;
