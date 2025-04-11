import React, { useState } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { usePractitionerPost } from "../context/PractitionerPostContext.jsx";
import MultiButton from "../components/MultiButton";
import Tag from "../components/Tag";
import Navbar from "../components/Navbar.jsx";
import LeftSidebar from "../components/LeftSidebar";
import PractiProfileCard from "../components/PractiProfileCard";
import PractiProfileNavigation from "../components/PractiProfileNavigation.jsx";
import Scheduling from "../components/Scheduling.jsx";
import { usePractitionerBookmark } from "../context/PractitionerBookmarkContext.jsx";
import PostCard from "../components/PostCard.jsx";
const ProfileLayout = ({ self }) => {
  console.log("Rendering ProfileLayout");
  return (
    <div>
      <Navbar isSelf={self} />
      <LeftSidebar />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "794px",
          margin: "auto auto 40px 533px",
          paddingTop: "120px",
        }}
      >
        <PractiProfileCard isSelf={self} />
        <div style={{ display: "flex", gap: "24px" }}>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <PractiProfileNavigation isSelf={self} />
            <Outlet /> {/* This will render the nested routes */}
          </div>
          {self ? <Scheduling isSelf={self} /> : <Scheduling isSelf={self} />}
        </div>
      </div>
    </div>
  );
};
const PractitionerProfilePage = ({ self }) => {
  const { practitionerPosts } = usePractitionerPost();
  const [currentImage, setCurrentImage] = useState(0);
  const { practitionerBookmarkedPosts } = usePractitionerBookmark();
  return (
    <Routes>
      <Route path="/" element={<ProfileLayout self={self} />}>
        <Route index element={<Navigate to="Posts" replace />} />
        <Route
          path="Posts"
          element={
            <div
              style={{
                width: "430px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {practitionerPosts.length === 0 ? (
                  <p
                    style={{
                      color: "var(--Black, rgba(0, 0, 0, 0.80))",
                      fontFamily: "DM Sans",
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "500",
                      lineHeight: "24px",
                      width: "430px",
                    }}
                  >
                    No posts yet
                  </p>
                ) : (
                  practitionerPosts.map((post) => (
                    <div
                      key={post.id || index} // Prefer post.id if available
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      {post.triggerOn && (
                        <div
                          style={{
                            width: post.width,
                            display: "flex",
                            padding: "8px 12px",
                            alignItems: "center",
                            gap: "8px",
                            borderRadius: "8px",
                            background: "rgba(255, 226, 153, 0.40)",
                          }}
                        >
                          <ExclamationTriangleIcon
                            style={{
                              width: "24px",
                              height: "24px",
                              strokeWidth: "2px",
                              stroke: "var(--Schemes-Error, #B3261E)",
                            }}
                          />
                          <span
                            style={{
                              color: "var(--Black, rgba(0, 0, 0, 0.80))",
                              fontFamily: "DM Sans",
                              fontSize: "14px",
                              fontStyle: "normal",
                              fontWeight: "400",
                              lineHeight: "21px",
                            }}
                          >
                            This post contains triggering content
                          </span>
                        </div>
                      )}
                      <div
                        style={{
                          display: "inline-flex",
                          padding: "12px",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          gap: "24px",
                          borderRadius: "24px",
                          background: "var(--Gray, #E6E6EE)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: "12px",
                          }}
                        >
                          <p
                            style={{
                              color: "var(--Black, rgba(0, 0, 0, 0.80))",
                              fontFamily: "DM Sans",
                              fontSize: "16px",
                              fontStyle: "normal",
                              fontWeight: "400",
                              lineHeight: "24px",
                            }}
                          >
                            {post.caption}
                          </p>
                          {post?.images?.length > 0 && (
                            <div style={{ position: "relative" }}>
                              <img
                                src={post.images[currentImage]}
                                alt="Post"
                                style={{
                                  borderRadius: "16px",
                                  width: "100%",
                                  height: `calc(${406} * 5 / 4)`,
                                  objectFit: "cover",
                                }}
                              />
                              {/* Image Dots */}
                              {post.images.length > 1 && (
                                <div
                                  style={{
                                    position: "absolute",
                                    bottom: "12px",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    display: "flex",
                                    gap: "8px",
                                    justifyContent: "center",
                                    alignItems: "center",
                                  }}
                                >
                                  {post.images.map((_, index) => (
                                    <div
                                      key={index}
                                      style={{
                                        width:
                                          currentImage === index
                                            ? "12px"
                                            : "8px",
                                        height:
                                          currentImage === index
                                            ? "12px"
                                            : "8px",
                                        borderRadius: "100%",
                                        backgroundColor:
                                          currentImage === index
                                            ? "var(--Dark-Blue, #3DADFF)"
                                            : "var(--Gray, #E6E6EE)",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => setCurrentImage(index)}
                                    ></div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            alignSelf: "stretch",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              gap: "6px",
                              alignItems: "center",
                            }}
                          >
                            {post.tags &&
                              post.tags.map((tag, index) => (
                                <Tag key={index} name={tag} />
                              ))}
                          </div>
                          {self && (
                            <MultiButton
                              text="Edit"
                              variant="outline"
                              size="small"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          }
        />
        <Route path="Communities" element={<></>} />
        <Route
          path="Bookmarks"
          element={
            <div
              style={{
                width: "430px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {practitionerBookmarkedPosts.length === 0 ? (
                  <p>No bookmarks yet.</p>
                ) : (
                  practitionerBookmarkedPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))
                )}
              </div>
            </div>
          }
        />
      </Route>
    </Routes>
  );
};

export default PractitionerProfilePage;
