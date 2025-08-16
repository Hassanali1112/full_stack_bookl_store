// import mongoose from "mongoose";
// import { DB_NAME } from "../constants.js";
// import dotenv from "dotenv";
// dotenv.config()

// export const connectDB = async () =>{
//   try {
//    const dbConnectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`, {
//       useNewUrlParser : true,
//       useUnifiedTopology : true
//     });
//     console.log("DataBase connected :", dbConnectionInstance)
//   } catch (error) {
//     console.log(error)
//     process.exit(2)
//   }
// }

import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async () => {
  try {
    const dbConnectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      `✅ Database connected: ${dbConnectionInstance.connection.name}`
    );
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};
