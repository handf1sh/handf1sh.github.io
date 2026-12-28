///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/App.tsx
*/
///////////////////////////////////////////////////////////

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
// import Blank from "./pages/Blank.tsx"
import About from "./pages/About.tsx"
import Projects from "./pages/Projects.tsx"
import Template from "./pages/Template.tsx";
import Gaming from "./pages/Gaming.tsx";

///////////////////////////////////////////////////////////

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about-me" element={<About />} />

      <Route path="/projects" element={<Projects />} />
        <Route path="/projects/template" element={<Template />} />

      <Route path="/gaming" element={<Gaming />} />
    </Routes>
  );
}

///////////////////////////////////////////////////////////