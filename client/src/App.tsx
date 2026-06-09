import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ParentPanel from "./pages/ParentPanel";
import StudentPanel from "./pages/StudentPanel";
import GamePage from "./pages/GamePage";
import "./styles/globals.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/parent" element={<ParentPanel />} />
        <Route path="/student" element={<StudentPanel />} />
        <Route path="/game" element={<GamePage />} />
      </Routes>
    </BrowserRouter>
  );
}
