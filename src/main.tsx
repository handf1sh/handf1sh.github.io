///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  12/21/2026
  handf1sh.github.io 
  v3.0
  src/main.tsx
*/
///////////////////////////////////////////////////////////

import "@fontsource/orbitron/500.css";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.tsx'

///////////////////////////////////////////////////////////


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

///////////////////////////////////////////////////////////