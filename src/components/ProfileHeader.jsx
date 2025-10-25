import React from "react";

const ProfileHeader = ({ name, image }) => {
  return (
    <div className="profile-header">
      <img src={image} alt={name} className="profile-avatar" />
      <h2 className="profile-name">{name}</h2>
    </div>
  );
};

export default ProfileHeader;
