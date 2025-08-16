import { Book } from "../models/book.model.js";

export const getBooks = async (req, res)=>{
  try {
   const books = await Book.find()
   res.status(200).json({
    statusCode : 200,
    data : books,
    success : true,
    message : "Data retrieved successfully"
   })
  } catch (error) {
    res.status(500).json({error : error})
  }
}