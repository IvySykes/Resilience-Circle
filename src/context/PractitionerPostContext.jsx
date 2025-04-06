// contexts/PractitionerPostContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const PractitionerPostContext = createContext();

export const PractitionerPostProvider = ({ children }) => {
  const [practitionerPosts, setPractitionerPosts] = useState(() => {
    // Load posts from localStorage on initial render
    const savedPosts = localStorage.getItem("practitionerPosts");
    return savedPosts ? JSON.parse(savedPosts) : [];
  });

  // Save posts to localStorage when they change
  useEffect(() => {
    localStorage.setItem(
      "practitionerPosts",
      JSON.stringify(practitionerPosts)
    );
  }, [practitionerPosts]);

  // Sync posts across tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "practitionerPosts") {
        setPractitionerPosts(JSON.parse(e.newValue || "[]"));
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const addPractitionerPost = (post) => {
    setPractitionerPosts((prev) => [...prev, post]);

    // Optional: Add API call here to save the post on the server
  };

  return (
    <PractitionerPostContext.Provider
      value={{ practitionerPosts, addPractitionerPost }}
    >
      {children}
    </PractitionerPostContext.Provider>
  );
};

export const usePractitionerPost = () => useContext(PractitionerPostContext);
