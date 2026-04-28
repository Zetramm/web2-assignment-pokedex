import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from "react-router-dom";
import './index.css'

import App from './App.jsx'
import PokedexPage from "./pages/PokedexPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";

const router = createHashRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <PokedexPage />,
      },
      {
        path: "pokedex",
        element: <PokedexPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
