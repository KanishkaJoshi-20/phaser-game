// src/App.jsx
import { Routes, Route } from "react-router-dom";
import GamePage from "./pages/GamePage.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game" element={<GamePage />} />
    </Routes>
  );
}
