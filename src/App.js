import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import TodoContainer from "./components/TodoContainer";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import News from "./components/News";
import Profile from "./components/Profile";
import Login from "./components/Login";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/profile">Profile</Link> |{" "}
        <Link to="/news">News</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TodoContainer />} />
        <Route path="/news" element={<News />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
