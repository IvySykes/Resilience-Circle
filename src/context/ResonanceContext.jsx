// context/ResonanceContext.jsx
import { createContext, useContext, useState } from "react";

const ResonanceContext = createContext();
export const useResonance = () => useContext(ResonanceContext);

export const ResonanceProvider = ({ children }) => {
  const [resonatedPostIds, setResonatedPostIds] = useState([]);

  const toggleResonance = (postId) => {
    setResonatedPostIds(
      (prev) =>
        prev.includes(postId)
          ? prev.filter((id) => id !== postId) // remove if already resonated
          : [...prev, postId] // add if not resonated
    );
  };

  const isPostResonated = (postId) => resonatedPostIds.includes(postId);
  const pendingResonances = resonatedPostIds.length;

  return (
    <ResonanceContext.Provider
      value={{
        resonatedPostIds,
        toggleResonance,
        isPostResonated,
        pendingResonances,
      }}
    >
      {children}
    </ResonanceContext.Provider>
  );
};
