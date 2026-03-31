import { Router } from "express";
import { userRoutes } from "../modules/user/user.route";



export const router = Router();

const moduleRoutes = [
    {
        path: "/users",
        route: userRoutes
    },
    // {
    //     path: "/tours",
    //     route: "tourRoutes"
    // }
]


moduleRoutes.forEach((route) => {
    router.use(route.path, route.route);
})

// router.use("/users", userRoutes);