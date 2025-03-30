import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    avatar: null, // Initially null, will be updated from localStorage
  });

  // Sync localStorage with state on mount
  useEffect(() => {
    const storedAvatar = localStorage.getItem("selectedAvatar");

    if (storedAvatar) {
      try {
        const parsedAvatar = JSON.parse(storedAvatar); // Parse stored data
        console.log("Stored Avatar on Mount:", parsedAvatar);
        setUser({ avatar: parsedAvatar }); // Set user state with stored avatar
      } catch (error) {
        console.error("Error parsing stored avatar:", error);
        localStorage.removeItem("selectedAvatar"); // Clear corrupted data
      }
    }
  }, []);

  // Function to update avatar
  const updateAvatar = (newAvatarUrl) => {
    const avatarFilename = newAvatarUrl.split("/").pop(); // Extract filename
    const avatarData = { url: newAvatarUrl, filename: avatarFilename };

    console.log("Avatar clicked:", newAvatarUrl);
    console.log("Previous Avatar:", user.avatar);
    
    setUser({ avatar: avatarData }); // Update state

    localStorage.setItem("selectedAvatar", JSON.stringify(avatarData)); // Save in localStorage
    console.log("Updated Avatar:", avatarData);
  };

  return (
    <UserContext.Provider value={{ user, updateAvatar }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
