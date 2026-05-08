import { Routes, Route } from "react-router-dom";
import MainTIE from "./mainTIE.jsx";
import Cuphead from "./cuphead.jsx";
import HollowKnight from "./hollow_knight.jsx";
import { useEffect } from "react";
import Inside from "./inside.jsx";
import Minit from "./minit.jsx";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";
import "./App.css";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainTIE />} />
        <Route path="/cuphead" element={<Cuphead />} />
        <Route path="/hollow-knight" element={<HollowKnight />} />
        <Route path="/inside" element={<Inside />} />
        <Route path="/minit" element={<Minit />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;