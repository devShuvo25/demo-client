import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { routes } from "./routes/routes";
import Root from "./layouts/Root";
import AuthProvider from "./context/contextProvider/AuthProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={routes}>
        <Root />
      </RouterProvider>
    </AuthProvider>
  </StrictMode>
);
