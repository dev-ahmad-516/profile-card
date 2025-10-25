
import React from 'react';
import './Parent-header.css'; 

function ProfileHeader({ name, imageURL }) {
  return (
    <div className="profile-header">
      <img src={imageURL} alt={`${name}'s profile`} />
      <h2>{name}</h2>
    </div>
  );
}

export default ProfileHeader;
