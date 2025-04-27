import React from "react";
import { NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";
import logo from "../images/logo.webp";
import { useUser } from "../context/UserContext";
import SearchBar from "./SearchBar";
import Amanda from "../images/Amanda.svg";
const Navbar = ({ isSelf }) => {
  const location = useLocation();
  const { user } = useUser();
  const handleSearch = (value) => {
    setSearchQuery(value);
    console.log("Search Query:", value);
    // You can now use searchQuery to filter content
  };
  return (
    <div
      style={{
        position: "fixed",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: "1",
        width: "100vw",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          margin: "auto",
          width: "93.5%",
        }}
      >
        <div
          style={{
            height: "24px",
            alignSelf: "stretch",
            background: "var(--White, #FFF)",
          }}
        ></div>
        <div
          style={{
            alignSelf: "stretch",
            position: "relative",
            overflow: "hidden",
            borderRadius: "16px",
          }}
        >
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: "rgba(211, 189, 255, 0.56)",
              position: "absolute",
              top: "-14px",
              left: "918px",
            }}
          ></div>
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: " rgba(255, 201, 67, 0.56)",
              position: "absolute",
              top: "-80px",
              left: "1158px",
            }}
          ></div>
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: "var(--Dark-Green, #66D575)",
              position: "absolute",
              top: "-111px",
              left: "40px",
            }}
          ></div>
          <div
            style={{
              width: "143px",
              height: "143px",
              borderRadius: "100%",
              background: "rgba(255, 168, 219, 0.56)",
              position: "absolute",
              top: "0px",
              left: "299px",
            }}
          ></div>
          <div
            style={{
              display: "flex",
              padding: "8px 12px",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: "16px",
              background: "rgba(230, 230, 238, 0.40)",
              backdropFilter: "blur(50px)",
            }}
          >
            <div>
              <img
                src={logo}
                style={{ width: "48px", height: "48px", flexShrink: 0 }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "72px",
              }}
            >
              <NavLink
                to={
                  isSelf
                    ? [
                        "/MyProfile/Posts",
                        "/MyProfile/Communities",
                        "/MyProfile/Bookmarks",
                      ].includes(location.pathname)
                      ? "/HomepagePractitioner"
                      : "/Homepage"
                    : [
                        "/AmandaProfile/Posts",
                        "/AmandaProfile/Communities",
                        "/AmandaProfile/Bookmarks",
                      ].includes(location.pathname)
                    ? "/Homepage"
                    : "/HomepagePractitioner"
                }
                style={({ isActive }) => ({
                  width: "100%",
                  height: "100%",
                  padding: 10,
                  background: isActive ? "#9747FF" : "transparent",
                  borderRadius: 100,
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: 10,
                  display: "inline-flex",
                })}
              >
                {(
                  { isActive } // Use a function inside NavLink to access isActive
                ) => (
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={isActive ? "#ffffff" : "rgba(0, 0, 0, 0.8)"}
                      className="size-7"
                      style={{
                        strokeWidth: isActive ? 1.8 : 1.2, // ✅ Correct way to apply isActive
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 12L11.204 3.045c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                      />
                    </svg>
                  </div>
                )}
              </NavLink>
              <NavLink
                // to="/Community"
                style={({ isActive }) => ({
                  width: "100%",
                  height: "100%",
                  padding: 10,
                  background: isActive ? "#9747FF" : "transparent",
                  borderRadius: 100,
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: 10,
                  display: "inline-flex",
                })}
              >
                {({ isActive }) => (
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={isActive ? 1.8 : 1.2}
                      stroke={isActive ? "#ffffff" : "rgba(0, 0, 0, 0.8)"}
                      className="size-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                      />
                    </svg>
                  </div>
                )}
              </NavLink>
              <NavLink
                // to="/Journaling"
                style={({ isActive }) => ({
                  width: "100%",
                  height: "100%",
                  padding: 10,
                  background: isActive ? "#9747FF" : "transparent",
                  borderRadius: 100,
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: 10,
                  display: "inline-flex",
                })}
              >
                {({ isActive }) => (
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={isActive ? 1.8 : 1.2}
                      stroke={isActive ? "#ffffff" : "rgba(0, 0, 0, 0.8)"}
                      className="size-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                      />
                    </svg>
                  </div>
                )}
              </NavLink>
              <NavLink
                // to="/Activities"
                style={({ isActive }) => ({
                  width: "100%",
                  height: "100%",
                  padding: 10,
                  background: isActive ? "#9747FF" : "transparent",
                  borderRadius: 100,
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: 10,
                  display: "inline-flex",
                })}
              >
                {({ isActive }) => (
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={isActive ? 1.8 : 1.2}
                      stroke={isActive ? "#ffffff" : "rgba(0, 0, 0, 0.8)"}
                      className="size-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z"
                      />
                    </svg>
                  </div>
                )}
              </NavLink>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <SearchBar onSearch={handleSearch} />
              <NavLink
                to={
                  isSelf
                    ? [
                        "/MyProfile/Posts",
                        "/MyProfile/Communities",
                        "/MyProfile/Bookmarks",
                      ].includes(location.pathname)
                      ? "/MyProfile"
                      : "/Profile"
                    : [
                        "/AmandaProfile/Posts",
                        "/AmandaProfile/Communities",
                        "/AmandaProfile/Bookmarks",
                      ].includes(location.pathname)
                    ? "/Profile"
                    : "/MyProfile"
                }
                style={({ isActive }) => ({
                  display: "inline-block",
                  borderRadius: "50%",
                })}
              >
                {({ isActive }) => (
                  <div>
                    <img
                      src={
                        isSelf
                          ? [
                              "/MyProfile/Posts",
                              "/MyProfile/Communities",
                              "/MyProfile/Bookmarks",
                            ].includes(location.pathname)
                            ? Amanda
                            : user.avatar?.url
                          : [
                              "/AmandaProfile/Posts",
                              "/AmandaProfile/Communities",
                              "/AmandaProfile/Bookmarks",
                            ].includes(location.pathname)
                          ? user.avatar?.url
                          : Amanda
                      }
                      alt="User Avatar"
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "50%",
                        border: isActive
                          ? "2.5px solid var(--Dark-Pink, #F849C1)"
                          : "none",
                      }}
                    />
                  </div>
                )}
              </NavLink>
              <NavLink
              // to="/Chats"
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    padding: 10,
                    background: "var(--Blue, #A8DAFF)",
                    borderRadius: 100,
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: 10,
                    display: "inline-flex",
                  }}
                >
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.2}
                      stroke="rgba(0, 0, 0, 0.8)"
                      className="size-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                      />
                    </svg>
                  </div>
                </div>
              </NavLink>
              <NavLink
              // to="/Notifications"
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    padding: 10,
                    background: "var(--Orange, #FFD3A8)",
                    borderRadius: 100,
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: 10,
                    display: "inline-flex",
                  }}
                >
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.2}
                      stroke="rgba(0, 0, 0, 0.8)"
                      className="size-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                      />
                    </svg>
                  </div>
                </div>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
