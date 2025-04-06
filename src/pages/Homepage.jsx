import React from "react";
import Navbar from "../components/Navbar";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import Feed from "../utils/Feed";
import PractiRightSidebar from "../components/PractiRightSidebar";
const Homepage = ({ self }) => {
  return (
    <div>
      <Navbar isSelf={!!self} />
      <LeftSidebar />
      <Feed />
      {self ? <RightSidebar /> : <PractiRightSidebar />}
    </div>
  );
};

export default Homepage;
