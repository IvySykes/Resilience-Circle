// hooks/useBookmarkState.js
import { useLocation } from "react-router-dom";
import { useBookmark } from "../context/BookmarkContext";
import { usePractitionerBookmark } from "../context/PractitionerBookmarkContext";

export const useBookmarkState = (post) => {
  const location = useLocation();
  const { bookmarkedPosts, toggleBookmark } = useBookmark();
  const { practitionerBookmarkedPosts, togglePractitionerBookmark } =
    usePractitionerBookmark();

  const isHome = location.pathname === "/Homepage";
  const isPractitionerHome = location.pathname === "/HomepagePractitioner";

  const isBookmarked = isHome
    ? bookmarkedPosts.some((p) => p.id === post.id)
    : isPractitionerHome
    ? practitionerBookmarkedPosts.some((p) => p.id === post.id)
    : bookmarkedPosts.some((p) => p.id === post.id) ||
      practitionerBookmarkedPosts.some((p) => p.id === post.id);

  const toggle = isHome
    ? () => toggleBookmark(post)
    : isPractitionerHome
    ? () => togglePractitionerBookmark(post)
    : () => {
        if (bookmarkedPosts.some((p) => p.id === post.id)) {
          toggleBookmark(post);
        } else if (practitionerBookmarkedPosts.some((p) => p.id === post.id)) {
          togglePractitionerBookmark(post);
        }
      };

  return { isBookmarked, toggle };
};
