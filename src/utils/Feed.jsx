import { useState } from "react";
import PostCard from "../components/PostCard";
import first from "../avatars/1.png";
import second from "../avatars/2.png";
import third from "../avatars/3.png";
import fourth from "../avatars/4.png";
import fifth from "../avatars/5.png";
import sixth from "../avatars/6.png";
const Feed = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      width: "430px",
      username: "Happy_soul",
      userImage: first,
      time: "2 hrs ago",
      caption: "Difficult roads lead to beautiful destinations.",
      images: [
        "https://media.istockphoto.com/id/1403500817/photo/the-craggies-in-the-blue-ridge-mountains.jpg?s=612x612&w=0&k=20&c=N-pGA8OClRVDzRfj_9AqANnOaDS3devZWwrQNwZuDSk=",
        "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=",
      ],
      stars: 10,
      shares: 1,
      comments: 250,
      tags: ["GrowthMindset", "Recovery"],
      triggerEnabled: true, // This post has a trigger message
      triggerMessage: "This post may contain sensitive content.",
    },
    {
      id: 2,
      width: "430px",
      username: "Mindful_Journey",
      userImage: second,
      time: "1 hr ago",
      caption:
        "Success is not the key to happiness, happiness is the key to success.",
      images: [
        "https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      ],
      stars: 15,
      shares: 3,
      comments: 100,
      tags: ["InnerPeace", "HealingJourney"],
      triggerEnabled: false,
    },
    {
      id: 3,
      width: "430px",
      username: "Hello_Kitty",
      userImage: third,
      time: "5 hrs ago",
      //   caption: "Success is not the key to happiness, happiness is the key to success.",
      images: [
        "https://t3.ftcdn.net/jpg/02/70/35/00/360_F_270350073_WO6yQAdptEnAhYKM5GuA9035wbRnVJSr.jpg",
      ],
      stars: 29,
      shares: 8,
      comments: 120,
      tags: ["YouCan", "SelfCare", "StayStrong"],
    },
    {
      id: 4,
      width: "430px",
      username: "Serenity_Seeker",
      userImage: fourth,
      time: "20 mins ago",
      caption:
        "Success is not the key to happiness, happiness is the key to success.",
      //   images: ["https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"],
      stars: 1512,
      shares: 30,
      comments: 80,
      tags: ["EnergyHealing", "HolisticWellness"],
      triggerEnabled: true, // This post has a trigger message
      triggerMessage: "This post may contain sensitive content.",
    },
    {
      id: 5,
      width: "430px",
      username: "Mindful_Journey",
      userImage: fifth,
      time: "1 hr ago",
      caption:
        "Success is not the key to happiness, happiness is the key to success.",
      images: [
        "https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      ],
      stars: 15,
      shares: 3,
      comments: 100,
      tags: ["InnerPeace", "HealingJourney"],
    },
    {
      id: 6,
      width: "430px",
      username: "Mindful_Journey",
      userImage: sixth,
      time: "1 hr ago",
      caption:
        "Success is not the key to happiness, happiness is the key to success.",
      images: [
        "https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      ],
      stars: 15,
      shares: 3,
      comments: 100,
      tags: ["InnerPeace", "HealingJourney"],
    },
  ]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        width: "100%",
        paddingTop: "120px",
      }}
    >
      {posts.map((post) => (
        <PostCard key={post.id} postId={post.id} post={post} />
      ))}
    </div>
  );
};

export default Feed;
