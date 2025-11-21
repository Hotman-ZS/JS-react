import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";

import  ProfilePage from "./pages/ProfilePage.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/user" element={<ProfilePage />} />
     </Routes>
    </BrowserRouter>
  </StrictMode>
);
