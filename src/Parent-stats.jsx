
import React from 'react';

function ProfileStats({ followers, posts, likes }) {
  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  const statItemStyle = {
    flex: 1,
    textAlign: 'center',
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        padding: '10px 0',
      }}
    >
      <div className="stat-item" style={statItemStyle}>
        <strong style={{ display: 'block', fontSize: '1.5em' }}>
          {formatNumber(followers)}
        </strong>
        <p style={{ margin: 0, color: '#555' }}>Followers</p>
      </div>

      <div className="stat-item" style={statItemStyle}>
        <strong style={{ display: 'block', fontSize: '1.5em' }}>{posts}</strong>
        <p style={{ margin: 0, color: '#555' }}>Posts</p>
      </div>

      <div className="stat-item" style={statItemStyle}>
        <strong style={{ display: 'block', fontSize: '1.5em' }}>
          {formatNumber(likes)}
        </strong>
        <p style={{ margin: 0, color: '#555' }}>Likes</p>
      </div>
    </div>
  );
}

export default ProfileStats;
