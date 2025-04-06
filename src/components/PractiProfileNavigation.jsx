import React from "react";
import { NavLink } from "react-router-dom";
import {
  SwatchIcon,
  UserGroupIcon,
  BookmarkIcon,
} from "@heroicons/react/24/outline";
const PractiProfileNavigation = ({ isSelf }) => {
  return (
    <div
      style={{
        display: "flex",
        width: "430px",
        padding: "8px",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "14px",
        background: "var(--Gray, #E6E6EE)",
      }}
    >
      <NavLink
        to={isSelf ? "/MyProfile/Posts" : "/AmandaProfile/Posts"}
        style={({ isActive }) => ({
          display: "flex",
          padding: "8px",
          alignItems: "center",
          gap: "8px",
          borderRadius: "10px",
          background: isActive
            ? "var(--Dark-Gray,rgba(117, 117, 117, 0.8))"
            : "transparent",
        })}
      >
        {(
          { isActive } // Use a function inside NavLink to access isActive
        ) => (
          <>
            <SwatchIcon
              style={{
                width: "24px",
                height: "24px",
                strokwWidth: isActive ? "1.2px" : "1px",
                stroke: isActive
                  ? "var(--Gray, #E6E6EE)"
                  : "var(--Black, rgba(0, 0, 0, 0.80))",
                fill: isActive ? "var(--Dark-Pink, #F849C1)" : "none",
              }}
            />
            <span
              style={{
                color: isActive
                  ? "#ffffff"
                  : "var(--Black, rgba(0, 0, 0, 0.80))",
                fontFamily: "DM Sans",
                fontSize: "16px",
                fontStyle: "normal",
                fontWeight: isActive ? "500" : "400",
                lineHeight: "24px",
              }}
            >
              Posts
            </span>
          </>
        )}
      </NavLink>
      <NavLink
        to={isSelf ? "/MyProfile/Communities" : "/AmandaProfile/Communities"}
        style={({ isActive }) => ({
          display: "flex",
          padding: "8px",
          alignItems: "center",
          gap: "8px",
          borderRadius: "10px",
          background: isActive
            ? "var(--Dark-Gray,rgba(117, 117, 117, 0.8))"
            : "transparent",
        })}
      >
        {(
          { isActive } // Use a function inside NavLink to access isActive
        ) => (
          <>
            <UserGroupIcon
              style={{
                width: "24px",
                height: "24px",
                strokwWidth: isActive ? "1.8px" : "1.6px",
                stroke: isActive
                  ? "var(--Gray, #E6E6EE)"
                  : "var(--Black, rgba(0, 0, 0, 0.80))",
                fill: isActive ? "var(--Dark-Pink, #9747FF)" : "none",
              }}
            />
            <span
              style={{
                color: isActive
                  ? "#ffffff"
                  : "var(--Black, rgba(0, 0, 0, 0.80))",
                fontFamily: "DM Sans",
                fontSize: "16px",
                fontStyle: "normal",
                fontWeight: isActive ? "500" : "400",
                lineHeight: "24px",
              }}
            >
              Communities
            </span>
          </>
        )}
      </NavLink>
      <NavLink
        to={isSelf ? "/MyProfile/Bookmarks" : "/AmandaProfile/Bookmarks"}
        style={({ isActive }) => ({
          display: "flex",
          padding: "8px",
          alignItems: "center",
          gap: "8px",
          borderRadius: "10px",
          background: isActive
            ? "var(--Dark-Gray,rgba(117, 117, 117, 0.8))"
            : "transparent",
        })}
      >
        {(
          { isActive } // Use a function inside NavLink to access isActive
        ) => (
          <>
            <BookmarkIcon
              style={{
                width: "24px",
                height: "24px",
                strokwWidth: isActive ? "1.8px" : "1.6px",
                stroke: isActive
                  ? "var(--Gray, #E6E6EE)"
                  : "var(--Black, rgba(0, 0, 0, 0.80))",
                fill: isActive ? "var(--Dark-Pink, #5AD8CC)" : "none",
              }}
            />
            <span
              style={{
                color: isActive
                  ? "#ffffff"
                  : "var(--Black, rgba(0, 0, 0, 0.80))",
                fontFamily: "DM Sans",
                fontSize: "16px",
                fontStyle: "normal",
                fontWeight: isActive ? "500" : "400",
                lineHeight: "24px",
              }}
            >
              Bookmarks
            </span>
          </>
        )}
      </NavLink>
    </div>
  );
};

export default PractiProfileNavigation;
