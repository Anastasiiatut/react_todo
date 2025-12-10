import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  if (!localStorage.getItem("isLoggedIn")) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h1>Profile</h1>
      <p>Welcome, to the secret of our App!</p>
      <a href="https://youtu.be/dQw4w9WgXcQ?si=ZWMQHfwX-xCD8i3f">
        VERY SECRET INFOS
      </a>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Profile;
