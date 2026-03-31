/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-require-imports */
// /* eslint-disable @typescript-eslint/no-require-imports */
// import type Response = require("express");
// import type Request = require("express");
// import httpStatus from "http-status-codes";
// import userModel = require("./user.model");


// const createUser = async (req: Request, res: Response) =>{
//     try{
//         const {name, email} = req.body;
//         const user = await userModel.User.create({
//             name, 
//             email
//         }) 

//         res.status(httpStatus.CREATED).json({
//             message: "User created successfully",
//             user
//         });

//     } catch(err: any){
//         console.log(err);
//         res.status(httpStatus.BAD_REQUEST).json({
//             message: `Something Went Wrong ${err.message}`,
//             err
//         })
//     }
// }


// export const userController = {
//     createUser,
// }





import { Request, Response } from "express";
import httpStatus from "http-status-codes";
//import userModel = require("./user.model");
import { UserServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {

const user = await UserServices.createUser(req.body);


    res.status(httpStatus.CREATED).json({
      message: "User created successfully",
      user,
    });
  } catch (err: any) {
    console.log(err);
    res.status(httpStatus.BAD_REQUEST).json({
      message: `Something Went Wrong ${err.message}`,
      err,
    });
  }
};

export const userController = {
  createUser,
};


//This is for Understanding the flow of the application. We will use this flow to create other modules as well.
// ROUTE MATCHING > app.ts > index.ts > user.route -->> CONTROLLER -->> SERVICE -->> MODEL --> DB

//But first we well create the MODEL then SERVICE then CONTROLLER then ROUTE and finally we will connect the route to the app.ts file.  