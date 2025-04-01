import React from "react";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import LeftSidebar from "../components/LeftSidebar";
import ProfileNavigation from "../components/ProfileNavigation";

const ProfilePage = () => {
  return (
    <div>
      <Navbar />
      <ProfileCard />
      <LeftSidebar />
      <ProfileNavigation />
    </div>
  );
};

export default ProfilePage;
