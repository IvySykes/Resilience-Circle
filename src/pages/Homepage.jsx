import React from "react";
import Navbar from "../components/Navbar";
// import LeftSidebar from '../components/LeftSidebar'
import RightSidebar from "../components/RightSidebar";
import Feed from "../utils/Feed";
const Homepage = () => {
  return (
    <div>
      <Navbar />
      {/* <LeftSidebar /> */}
      <Feed />
      <RightSidebar />
    </div>
  );
};

export default Homepage;
