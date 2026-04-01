//import { httpStatus, NOT_FOUND } from 'http-status-codes';
/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// import { Server } from "http";
// import express from "express";
// import mongoose from "mongoose"
// import repl = require("repl");
// import start = require("repl");
// import type Request = require("express");
// import type Response = require("express");

// const app = express();

// app.get("/", (req: Request, res: Response) => {
//   res.status(200).json({
//     message: "Welcome to the Tour Management System Backend",
//   });
// });

// export default app;




// import express, { Request, Response } from "express";
// import { userRoutes } from "./app/modules/user/user.route";
// import cors from "cors";

// const app = express();


// app.use("/api/v1/users", userRoutes)


// // Middleware
// app.use(express.json());
// app.use(cors())

// // Routes
// app.get("/", (req: Request, res: Response) => {
//   res.status(200).json({
//     message: "Welcome to the Tour Management System Backend",
//   });
// });

// export default app;




import express, { NextFunction, Request, Response } from "express";
//import { userRoutes } from "./app/modules/user/user.route";
import cors from "cors";
import { router } from "./app/routes";
import { success } from "zod";
import { envVars } from "./app/config/env";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { StatusCodes } from "http-status-codes";
import notFound from "./app/middlewares/notFound";

const app = express();

// ✅ FIX: middleware আগে দিতে হবে
app.use(express.json());
app.use(cors());

// ✅ তারপর routes
app.use("/api/v1", router);

// Routes
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome to the Tour Management System Backend",
  });
});


app.use(globalErrorHandler);

app.use(notFound);


export default app;