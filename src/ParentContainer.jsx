// src/ProfileContainer.jsx
import React from 'react';
import ProfileHeader from './Parent-header.jsx'; 
import ProfileStats from './Parent-stats.jsx';   
import './container.css'; // ✅ Correct relative path

function ProfileContainer() {
  const userData = {
    name: "Ahmad.",
    imageURL: "img.webp",
    followers: 20,
    posts: 5,
    likes: (50),
  };

  return (
    <div className="profile-container">
      <ProfileHeader name={userData.name} imageURL={userData.imageURL} />
      <ProfileStats
        followers={userData.followers}
        posts={userData.posts}
        likes={userData.likes}
      />
    </div>
  );
}

export default ProfileContainer;
