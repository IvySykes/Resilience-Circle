import { createContext, useContext, useState } from "react";

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);

  const toggleBookmark = (post) => {
    setBookmarkedPosts((prevBookmarks) => {
      const isAlreadyBookmarked = prevBookmarks.some((p) => p.id === post.id);
      if (isAlreadyBookmarked) {
        return prevBookmarks.filter((p) => p.id !== post.id); // Remove if already bookmarked
      } else {
        return [...prevBookmarks, post]; // Add to bookmarks
      }
    });
  };

  return (
    <BookmarkContext.Provider value={{ bookmarkedPosts, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmark = () => useContext(BookmarkContext);
