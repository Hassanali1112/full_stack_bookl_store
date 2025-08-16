import mongoose,{Schema} from "mongoose";

const bookSchema = new Schema({
  name : {
    type : String,
    required : true,
  },
  price : {
    type : Number
  },
  category : {
    type : String,
    required : true,
  },
  image : {
    type : String,
    required : true
  },

},{timeStamps : true})

export const Book = mongoose.model("Book", bookSchema)