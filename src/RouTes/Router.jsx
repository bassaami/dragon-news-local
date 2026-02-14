import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import HomeLay from "../Layout/HomeLay";
import Homee from "../Pages/Homee";
import CategoryNews from "../Pages/CategoryNews";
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
                    
                }
            ]
        },
    ]
);

export default router

// const root = document.getElementById("root");

// ReactDOM.createRoot(root).render(
//     <RouterProvider router={router} />,
// );
