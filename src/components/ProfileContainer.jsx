import React from "react";
import ProfileHeader from "./ProfileHeader";
import ProfileStats from "./ProfileStats";
import "./Profile.css";

const ProfileContainer = () => {
  const userData = {
    name: "Syed Inshal Abbas",
    image: "https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/cc511b9e11e97441863cbff818bfd87b~tplv-tiktokx-cropcenter:1080:1080.jpeg?dr=14579&refresh_token=b6b9ad98&x-expires=1761588000&x-signature=giLM23n33pVomQRTWmiBoFMo30w%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=my",
    bio: "Full Stack Web Developer",
    followers: 94,
    posts: 0,
    likes: 2073,
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <ProfileHeader name={userData.name} image={userData.image} />
        <p className="profile-bio">{userData.bio}</p>
        <button className="follow-btn">Follow</button>
        <ProfileStats
          followers={userData.followers}
          posts={userData.posts}
          likes={userData.likes}
        />
      </div>
    </div>
  );
};

export default ProfileContainer;
