import React from "react";

class Header extends React.Component {
  render() {
    const headerStyle = {
      padding: "20px 0",
      lineHeight: "2em",
    };
    return (
      <header style={headerStyle}>
        <h1>Simple Todo App</h1>
        <p>Please add to-dos item(s) through the input field</p>
      </header>
    );
  }
}

export default Header;
