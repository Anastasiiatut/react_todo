import React from "react";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

class Profile extends React.Component {
  state = {
    logout: () => {
      localStorage.removeItem("isLoggedIn");
      this.setState({ isLoggedIn: false });
      this.state.navigate("/login");
    },
    navigate: useNavigate(),
  };
  render() {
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
        <button onClick={this.state.logout}>Logout</button>
      </div>
    );
  }
}

export default Profile;
