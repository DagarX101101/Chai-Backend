import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectmongodb = async () => {
  try {
    const connectdatabasetoserver = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      `\nDatabase connected now , DB HOST : ${connectdatabasetoserver.connection.host}`
    );
  } catch (error) {
    console.log("  Got any error ", error);
    process.exit(1);
  }
};

export default connectmongodb;
