import React from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import "../styles/fonts.css";
import { BackgroundProvider } from "./contexts/BackgroundContext";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        fontFamily: "'Montserrat', sans-serif",
        padding: "20px 0",
      }}
    >
      <BackgroundProvider>
        <RouterProvider router={router} />
      </BackgroundProvider>
    </div>
  );
}