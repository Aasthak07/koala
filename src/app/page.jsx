"use client";

//change reflect on console

// import React from 'react'

// const page = () => {
  
//   let marks = 80;
//   const changeMarks = () => { 
//     console.log(marks);
//     marks = 33
//     console.log(marks)
//    }
//   return (
//     // <div>{groom} weds {bride} </div>
     
//     <>
//     <h1  className='text-3xl bg-pink-400 font-bold'> my marks was { marks}</h1>
//     <button onClick={() => { 
//       changeMarks();
//      }} className='bg-gray-400 px-5 py-2 rounded mt-5'>Update</button>
//     </>
//   )
// }



// export default page


//change reflect on UI

// import React, { useState } from 'react'
// import Header from '@/Components/Header';

// const page = () => {
//   const [marks, setMarks] = useState(80)
  
//   return (
//   <>
//   <Header/>    
//   <h1>my marks were {marks}</h1>
//   <button onClick={() => { 
//     setMarks(100)
//   }}
//    className='bg-black text-white rounded px-5 py-2 mt-5'> Update</button>
//   </>
//   )
// }

// export default page;
"use client";
import React from 'react'
import { useState } from 'react';
import axios from 'axios';

const Page = () => {

  const[Images, setImages] = useState([]);
  const getImages= async() =>{
    try{
      const response = await axios.get("https://picsum.photos/v2/list")
      const data= response.data;
      setImages(data);
      console.log(Images)
    }catch(error){
      console.error("error fetching images");
    }


  };
  return(
    <div>
      <button 
      onClick = {getImages}
      className = "px-5 py-3 bg-gray-400 rounded mt-5">
        Get Images
      </button>
      <div> 
        {Images.map((elem, i)=>{
          return <img 
          key={i} src={elem.download_url}
          height={200} 
          width={200}
          className='m-10 rounded inline-block'/>
        })}
      </div>
    </div>
  )
};
export default Page;