import React, { createContext, useContext, useState } from "react";

const GoalContext = createContext();

export const GoalProvider = ({ children }) => {
  const [selectedGoals, setSelectedGoals] = useState([]);

  return (
    <GoalContext.Provider value={{ selectedGoals, setSelectedGoals }}>
      {children}
    </GoalContext.Provider>
  );
};

export const useGoal = () => useContext(GoalContext);
