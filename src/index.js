// import mongoose from "mongoose";
// import { DB_NAME } from "./constants.js";

import dotenv from "dotenv";
import ConnectMongoDB from "./db/index.js";
import app from "./app.js";
dotenv.config({
  path: "./.env",
});

ConnectMongoDB()
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server is runnning at port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("MONGO DB connection failed", err);
  });

/*import express from "express";
const app = express();

(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    app.on("error", (error) => {
      console.log("ERRR:", error);
      throw error;
    });

    app.listen(process.env.PORT, () => {
      console.log(`App is listening on Port${process.env.PORT}`);
    });
  } catch (error) {
    console.error("ERROR:", error);
    throw error;
  }
})();*/
