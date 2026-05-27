import React, { useContext } from 'react'
import App from '../App.jsx'
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';
import CreateRecipe from '../pages/CreateRecipe.jsx';
import Register from '../pages/Register.jsx';
import Login from '../pages/Login.jsx';
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthContext from '../contexts/AuthContext';

export default function Router() {
    let {user} = useContext(AuthContext)
    const router = createBrowserRouter([
        {
          path: "/",
          element: <App />,
          children: [
            {
              path: "/",
              element: user ? <Home /> : <Navigate to="/login" />,
            },
            {
              path: "/about",
              element: <About />,
            },
            {
              path: "/contact",
              element: <Contact />,
            },
            {
              path: "/create-recipe",
              element: user ? <CreateRecipe /> : <Navigate to="/login" />,
            },
            {
              path: "/edit-recipe/:id",
              element: user ? <CreateRecipe /> : <Navigate to="/login" />,
            },
            {
              path: "/login",
              element: user ? <Navigate to="/" /> : <Login />,
            },
            {
              path: "/register",
              element: user ? <Navigate to="/" /> : <Register />,
            }
          ],
        },
      ]);
  return (
    <RouterProvider router={router} />
  )
}
