import "./App.css";
import Footer from "./components/Footer";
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
import PractitionerLogin from "./components/PractitionerLogin";
import PractitionerProfilePage from "./pages/PractitionerProfilePage";
import { PractitionerPostProvider } from "./context/PractitionerPostContext";
import { PractitionerBookmarkProvider } from "./context/PractitionerBookmarkContext";
function App() {
  return (
    <PractitionerBookmarkProvider>
      <UserProvider>
        <GoalProvider>
          <ResonanceProvider>
            <BookmarkProvider>
              <PostProvider>
                <PractitionerPostProvider>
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
                      <Route
                        path="/Practitioner/*"
                        element={<PractitionerSignUp />}
                      />
                      <Route
                        path="/PractitionerLogin"
                        element={<PractitionerLogin />}
                      />
                      <Route
                        path="/Homepage"
                        element={<Homepage self={true} />}
                      />
                      <Route
                        path="/HomepagePractitioner"
                        element={<Homepage self={false} />}
                      />
                      <Route path="/Profile/*" element={<ProfilePage />} />
                      <Route
                        path="/MyProfile/*"
                        element={<PractitionerProfilePage self={true} />}
                      />
                      <Route
                        path="/AmandaProfile/*"
                        element={<PractitionerProfilePage self={false} />}
                      />
                    </Routes>
                    <Footer />
                  </Router>
                </PractitionerPostProvider>
              </PostProvider>
            </BookmarkProvider>
          </ResonanceProvider>
        </GoalProvider>
      </UserProvider>
    </PractitionerBookmarkProvider>
  );
}

export default App;
