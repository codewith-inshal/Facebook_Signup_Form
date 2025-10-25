import React from "react";

const ProfileStats = ({ followers, posts, likes }) => {
  return (
    <div className="profile-stats">
      <div className="stat">
        <p className="stat-number">{followers}</p>
        <p className="stat-label">Followers</p>
      </div>
      <div className="stat">
        <p className="stat-number">{posts}</p>
        <p className="stat-label">Posts</p>
      </div>
      <div className="stat">
        <p className="stat-number">{likes}</p>
        <p className="stat-label">Likes</p>
      </div>
    </div>
  );
};

export default ProfileStats;
