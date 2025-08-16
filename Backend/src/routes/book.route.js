import { Router } from "express";
import { getBooks } from "../controllers/book.controller.js";


export const bookRouter = Router()

// bookRouter.get("/", getBooks)
bookRouter.route("/").get(getBooks)

