import React from "react";
import doraImage from "../assets/41435D61-9524-4480-ABE8-028FC9EB646D.png";

const ProfileCard = () => {
  return (
    <div className="profile">
      <img src={doraImage} alt="Profile" />
      <div className="profile-info">
        <h3>Preston Quade</h3>
        <p>Hello! I am a university student studying computer science.</p>
      </div>
    </div>
  );
};

export default ProfileCard; 