import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import HomeLay from "../Layout/HomeLay";
import Homee from "../Pages/Homee";
import CategoryNews from "../Pages/CategoryNews";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import AuthenLay from "../Layout/AuthenLay";
// import NewsMore from "../Pages/NewsMore";
import News2more from "../Pages/News2more";
import PrivateRoute from "../Provider/PrivateRoute";
import Loadingg from "../Componentt/Loadingg";
// import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter(
    [
        {
            path: "/",
            Component: HomeLay,
            children: [
                {
                    path: "/",
                    element: <Homee></Homee>,
                },
                {
                    path: "/category/:id",
                    element: <CategoryNews></CategoryNews>,
                    loader: () => fetch("/news.json"),
                    hydrateFallbackElement: <Loadingg></Loadingg>,

                },
                {
                    path: "/news-more/:id",
                    element: <PrivateRoute><News2more></News2more></PrivateRoute>,
                    loader: () => fetch("/news.json"),
                    hydrateFallbackElement: <Loadingg></Loadingg>,
                }
            ]
        },
        {
            path: "/authen",
            element: <AuthenLay></AuthenLay>,
            children: [
                {
                    path: "/authen/login",
                    element: <Login></Login>
                },
                {
                    path: "/authen/signup",
                    element: <SignUp></SignUp>
                },
            ]
        },
        
    ]
);

export default router

// const root = document.getElementById("root");

// ReactDOM.createRoot(root).render(
//     <RouterProvider router={router} />,
// );
