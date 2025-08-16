import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express()

app.use(cors({
  origin: process.env.CORS_ORIGION,
  credentials : true
}))

app.use(express.json({
  limit : "16kb"
}))

app.use(cookieParser());


// book routes
import { bookRouter } from "../src/routes/book.route.js";

app.use("/api/v1/book", bookRouter )

// user route
import userRouter from "./routes/user.route.js"

app.use("/api/v1/users/auth", userRouter )

export {app}