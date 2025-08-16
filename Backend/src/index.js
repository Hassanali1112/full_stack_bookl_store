import { connectDB } from "./DB/index.js";
import { app } from "./app.js";

const PORT = process.env.PORT || 8080


connectDB()
.then(()=>{
  app.listen(PORT, ()=>{
    console.log(`Server is running on PORT : ${PORT}`)
  })
})