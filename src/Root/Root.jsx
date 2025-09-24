import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Login from "../Pages/Login";
import Products from "../Pages/Products";
import NotFound from "../Pages/404error";
import Card from "../Pages/Card";
import Favorite from "../Pages/Favorite";
import Registration from "../Pages/Registration";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound></NotFound>,
    children: [
        {
            path: "/",
            element: <Home></Home>
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/login",
          element: <Login />
        },
        {
          path: "/products",
          element: <Products />
        },
        {
          path:"/card",
          element:<Card></Card>
        },
        {
          path:"/favorite",
          element:<Favorite></Favorite>
        },
        {
          path:"/registration",
          element:<Registration></Registration>
        }
    ]
  },
]);



export default router;