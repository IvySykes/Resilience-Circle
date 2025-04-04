import { useState } from "react";
import "./App.css";
import IndividualSignUp from "./pages/IndividualSignUp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PractitionerSignUp from "./pages/PractitionerSignUp";
import { UserProvider } from "./context/UserContext";
import { PostProvider } from "./context/PostContext";
import { BookmarkProvider } from "./context/BookmarkContext";
import Homepage from "./pages/Homepage";
import ProfilePage from "./pages/ProfilePage";
import { GoalProvider } from "./context/GoalProvider";
import { ResonanceProvider } from "./context/ResonanceContext";
function App() {
  return (
    <UserProvider>
      <GoalProvider>
        <ResonanceProvider>
          <BookmarkProvider>
            <PostProvider>
              <Router>
                <Routes>
                  <Route
                    path="/*"
                    element={
                      <>
                        <IndividualSignUp />
                        {/* <MoodTracker /> */}
                      </>
                    }
                  />
                  <Route
                    path="/Practitioner/*"
                    element={<PractitionerSignUp />}
                  />
                  <Route path="/Homepage" element={<Homepage />} />
                  <Route path="/Profile/*" element={<ProfilePage />} />
                </Routes>
              </Router>
            </PostProvider>
          </BookmarkProvider>
        </ResonanceProvider>
      </GoalProvider>
    </UserProvider>
  );
}

export default App;
