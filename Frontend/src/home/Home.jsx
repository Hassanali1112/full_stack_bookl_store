import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Freebook from "../components/Freebook";
import Footer from "../components/Footer";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function Home() {
  // const [books, setBooks] = useState([])


  // useEffect(()=>{
  //   const getBooksData = async () =>{
  //     const res = await axios.get("http://localhost:6392/api/v1/book");
  //     console.log(res)
  //   }
  //   getBooksData()
  // },[])

  
  return (
    <>
      <Navbar />
      <Banner />
      <Freebook  />
      <Footer />
    </>
  );
}

export default Home;
