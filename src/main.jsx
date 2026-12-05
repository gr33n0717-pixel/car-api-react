import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
<<<<<<< HEAD
    <Router basename="/car-api-react">
      <App />
=======
    <Router basename="/car-api-react/">
    <App />
>>>>>>> 8f6cf2700f23a6b8b0b417edf3daca2e947843e4
    </Router>
  </StrictMode>,
);