///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/App.tsx
*/
///////////////////////////////////////////////////////////

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Template from "./pages/Template";

///////////////////////////////////////////////////////////

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/template" element={<Template />} />
    </Routes>
  );
}

///////////////////////////////////////////////////////////