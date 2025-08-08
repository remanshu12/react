// import React, { useState } from 'react'

// const App = () => {
  
//   const [a ,setA]=useState(10);

//   const changeA=()=>{
//     setA(20);
//   }
//   return (
//     <div>
    
//       <h1> Username is {a}</h1>
//       <button onClick={changeA}> change user </button>
      
//     </div>
//   )
// }

// export default App



// ------------------------- counter 


//import React, { useEffect, useState } from 'react'


// const App = () => {
//   const[a,setA]=useState(0);

  // const change=()=>{
  //   setA(a+1);
  // }

//   return (
//     <div>
//       <h3> number is {a}</h3>
//       <button onClick={()=>setA(a+1)}>increment</button>
//       <button onClick={()=>setA(a-1)}>decrement</button>
//     </div>
//   )
// }

// export default App
 



//-------------------------------form handler 
// import React from 'react'

// const App = () => {

//   const submithandler = (e) => {
//     e.preventDefault()
//     console.log("submitted");
//   }

//   return (
//     <div>
//       <form onSubmit={submithandler}>
//         <input type="text" placeholder='enter your .....' />
//         <button type="submit">submit</button>
//       </form>
//     </div>
//   )
// }

// export default App


// ----------------two way binding 

// import React, { useState } from 'react'

// const App = () => {

//   const [username,setUsername]=useState('');

//   const submitHandler=(e)=>{
//    e.preventDefault()
//     console.log(username);
//     setUsername('')
//   }
//   return (
//     <div>
//       <form 
//       onSubmit={(e)=>{
//         submitHandler(e);
//       }}>
//         <input value={username}
//         onChange={(e)=>{
//             setUsername(e.target.value)
//         }} 
//         type="text" 
//         placeholder='enter your .....' />

//         <button type="submit">submit</button>
//       </form>
//     </div>
//   )
// }

// export default App




//--------------------use of components

//import React from 'react'
// import Navbar from './components/Navbar';
// const App = () => {
//   return (
//    <>
//   <Navbar />

//    </>
//   )
// }

// export default App


//----------------props 

// import React from 'react'
// import Navbar from './components/Navbar';
// const App = () => {
  

//   const users =[
//     {
//       "name": "Aarav Sharma",
//       "city": "Mumbai",
//       "age": 29,
//       "profession": "Software Engineer",
//       "profile_photo": "https://randomuser.me/api/portraits/men/75.jpg"
//     },
//     {
//       "name": "Meera Kapoor",
//       "city": "Delhi",
//       "age": 34,
//       "profession": "Graphic Designer",
//       "profile_photo": "https://randomuser.me/api/portraits/women/65.jpg"
//     },
//     {
//       "name": "Rohan Verma",
//       "city": "Bangalore",
//       "age": 27,
//       "profession": "Data Analyst",
//       "profile_photo": "https://randomuser.me/api/portraits/men/33.jpg"
//     },
//     {
//       "name": "Priya Desai",
//       "city": "Pune",
//       "age": 31,
//       "profession": "Marketing Manager",
//       "profile_photo": "https://randomuser.me/api/portraits/women/44.jpg"
//     },
//     {
//       "name": "Kabir Singh",
//       "city": "Hyderabad",
//       "age": 36,
//       "profession": "Architect",
//       "profile_photo": "https://randomuser.me/api/portraits/men/28.jpg"
//     }
//   ]
  

//   return (
//   <div>
//     <div>
//       {users.map(function(elem,idx){
//         return <Navbar key={idx} username={elem.name} prof={elem.profession} city={elem.city} photo={elem.profile_photo}/>
//       })}
//     </div>

//   </div>
//   )
// }

// export default App



//------------------------------------- axios/api


// import axios from 'axios'
// import React, { useState } from 'react'

// function App() {

//   const [data,setData]=useState([])

//   const getdata= async()=>{
//     const responce =  await axios.get('https://picsum.photos/v2/list')
//    // console.log(responce.data);
//     setData(responce.data)
//     console.log(data);

//   }
//   return (
//     <div>
//       <button onClick={getdata}>get data</button>

//       {data.map(function(){
//         return <h1>hello</h1>
//       })} 
//     </div>
//   )
// }

// export default App




// ------------react router dom 

// import React from 'react'
// import { Route,Routes } from 'react-router-dom'
// import About from './pages/About'


// const App = () => {
//   return (
//     <div>
//       <Routes>
//         <Route path='/about' element={<About/>}  />
//       </Routes>
//     </div>
//   )
// }

// export default App



//---------------------context_api is used to centralized the data


import React from 'react'

const App = () => {

  
  return (
    <div>
      
    </div>
  )
}

export default App

