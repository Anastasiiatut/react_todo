import React from "react";
import TodoList from "./TodoList";
import Header from "./Header";
import InputTodo from "./InputTodo";
import { v4 as uuidv4 } from "uuid";
class TodoContainer extends React.Component {
  state = {
    todos: [
      { id: 1, title: "Setup development environment", completed: false },
      { id: 2, title: "Develop website and add content", completed: false },
      { id: 3, title: "Deploy to live server", completed: false },
    ],
    handleChange: (id) => {
      this.setState((prevState) => ({
        todos: prevState.todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      }));
    },
    handleDelete: (id) => {
      this.setState((prevState) => ({
        todos: prevState.todos.filter((todo) => todo.id !== id),
      }));
    },
    handleAdd: (title) => {
      const newTodo = { id: uuidv4(), title: title, completed: false };
      this.setState((prevState) => ({
        todos: [...prevState.todos, newTodo],
      }));
    },
  };
  render() {
    return (
      <div>
        <Header />
        <InputTodo addTodo={this.state.handleAdd} />
        <TodoList
          className="container"
          todos={this.state.todos}
          handleChange={this.state.handleChange}
          handleDelete={this.state.handleDelete}
        />
      </div>
    );
  }
}
export default TodoContainer;
