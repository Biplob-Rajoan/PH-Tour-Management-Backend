// import Router = require("express");
// import userController = require("./user.controller");



// const router = Router();


// router.post("/register", userController.userController.createUser);


// export const userRoutes = router;



import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

router.post("/register", userController.createUser);

export const userRoutes = router;