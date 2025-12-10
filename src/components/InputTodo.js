import React from "react";

class InputTodo extends React.Component {
  state = {
    title: "",
    onChange: (e) => this.setState({ title: e.target.value }),
    onSubmit: (e) => {
      e.preventDefault();
      this.props.addTodo(this.state.title);
      this.setState({ title: "" });
    },
  };
  render() {
    return (
      <form onSubmit={this.state.onSubmit} className="form-container">
        <input
          className="input-text"
          type="text"
          value={this.state.title}
          onChange={this.state.onChange}
        />
        <input type="submit" value="Add" className="input-submit" />
      </form>
    );
  }
}

export default InputTodo;
