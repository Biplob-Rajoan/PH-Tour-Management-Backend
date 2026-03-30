// import app = require("./app");
// import mongoose from "mongoose";
// let server: Server;


// const startServer = async () => {
//   try {
//     await mongoose.connect(
//       //   "mongodb+srv://admin:admin@cluster0.wzsnbwv.mongodb.net",
//       //   "mongodb+srv://admin:admin@cluster0.wzsnbwv.mongodb.net/tour-management-backend?retryWrites=true&w=majority&appName=cluster0",
//       "mongodb://localhost:27017/tour-management-backend",
//     );

//     console.log("Connected to MongoDB");

//     server = app.listen(5000, () => {
//       console.log("Server is running on port 5000");
//     });
//   } catch (error) {
//     console.error("Error connecting to MongoDB", error);
//   }
// };

// startServer();


// 



import app from "./app";

import mongoose from "mongoose";
import { Server } from "http";
import { envVars } from "./app/config/env";

let server: Server;

const startServer = async () => {
  try {

    console.log(envVars.NODE_ENV);

    await mongoose.connect("mongodb://localhost:27017/tour-management-backend");

    console.log("✅ Connected to MongoDB");

    server = app.listen(envVars.PORT, () => {
      console.log(`🚀 Server is running on port ${envVars.PORT}`);
    });
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
  }
};

startServer();


//UNHANDLED REJECTION ERROR 
process.on("unhandledRejection", (err) =>{
    console.log("Unhandled Rejection Detected... Server is shutting down...",err);
        if(server){
            server.close(() =>{
                process.exit(1);
            })
        }

        process.exit(1);
})

//Promise.reject(new Error("I forgot to catch this error"))


//UNCAUGHT EXCEPTION ERROR
process.on("uncaughtException", (err) =>{
    console.log("Uncaught Exception Detected... Server is shutting down...",err);
        if(server){
            server.close(() =>{
                process.exit(1);
            })
        }

        process.exit(1);
})

//throw new Error("I forgot to catch this local error")


//SIGNAL TERMINATION ERROR
process.on("SIGTERM", () =>{
    console.log("Sigterm signal received... Server is shutting down...");
        if(server){
            server.close(() =>{
                process.exit(1);
            })
        }

        process.exit(1);
})


/**
 * unhandeled Rejection Error
 * uncaught Rejection Error
 * signal termination error
 */


/**
 * unhandeled Rejection Error
 * uncaught Rejection Error
 * signal termination error
 */


