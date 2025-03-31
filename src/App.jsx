import { useState } from "react";
import "./App.css";
import IndividualSignUp from "./pages/IndividualSignUp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PractitionerSignUp from "./pages/PractitionerSignUp";
import { UserProvider } from "./context/UserContext";
import Homepage from "./pages/Homepage";
import LeftSidebar from "./components/LeftSidebar";
import PostModal from "./components/PostModal";
function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route
            path="/*"
            element={
              <>
                <IndividualSignUp />
              </>
            }
          />
          <Route path="/Practitioner/*" element={<PractitionerSignUp />} />
          <Route
            path="/Homepage"
            element={
              <>
                <Homepage /> <LeftSidebar />
              </>
            }
          />
          <Route path="/Community" element={<Homepage />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
