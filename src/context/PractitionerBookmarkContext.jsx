import { createContext, useContext, useState, useEffect } from "react";
const PractitionerBookmarkContext = createContext();

export const PractitionerBookmarkProvider = ({ children }) => {
  const [practitionerBookmarkedPosts, setPractitionerBookmarkedPosts] =
    useState(() => {
      const saved = localStorage.getItem("practitionerBookmarkedPosts");
      return saved ? JSON.parse(saved) : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "practitionerBookmarkedPosts",
      JSON.stringify(practitionerBookmarkedPosts)
    );
  }, [practitionerBookmarkedPosts]);

  const addBookmark = (post) => {
    setPractitionerBookmarkedPosts((prev) => [...prev, post]);
  };

  const removeBookmark = (postId) => {
    setPractitionerBookmarkedPosts((prev) =>
      prev.filter((post) => post.id !== postId)
    );
  };

  const togglePractitionerBookmark = (post) => {
    const isBookmarked = practitionerBookmarkedPosts.some(
      (p) => p.id === post.id
    );
    if (isBookmarked) {
      removeBookmark(post.id);
    } else {
      addBookmark(post);
    }
  };

  return (
    <PractitionerBookmarkContext.Provider
      value={{
        practitionerBookmarkedPosts,
        addBookmark,
        removeBookmark,
        togglePractitionerBookmark, // ✅ Add this to the value
      }}
    >
      {children}
    </PractitionerBookmarkContext.Provider>
  );
};

export const usePractitionerBookmark = () =>
  useContext(PractitionerBookmarkContext);
