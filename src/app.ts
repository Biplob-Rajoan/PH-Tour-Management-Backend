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




import express, { Request, Response } from "express";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome to the Tour Management System Backend",
  });
});

export default app;