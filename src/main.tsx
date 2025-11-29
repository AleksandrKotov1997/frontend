import "./styles/normalize.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/home/Home.tsx";
import About from "./components/about/About.jsx";
import Layout from "./layout/Layout.jsx";

const router = createBrowserRouter([
  {
    element: <Layout />,

    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
