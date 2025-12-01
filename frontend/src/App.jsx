import {useEffect ,useState } from 'react'
import axios, { Axios } from 'axios'

import './App.css'
// import First from './components/First'
// import Listing from './components/Listing'
// import Show from './components/Show'
// import Form from './components/Form'
import Cart from './components/Cart'
import CheckIndex from './components/checkIndex'
import PlayWithBtn from './components/PlayWithBtn'

// const city=['Dhaka','Rampura','Uttara']
// const items=['mango','orange','banana']

function App() {
 const[todo,setTodo]=useState([])
 useEffect(()=>{
  axios.get('http://127.0.0.1:8000/').then((res)=>setTodo(res.data))

 },[])
return(
  <div>
    {todo.map((item)=>(
      <div>
        <h1 className="px-4 py-2 rounded border border-neonGreen hover:bg-neonGreen hover:text-black transition">{item.task_name}</h1>
      </div>
      
))}
 {/* <First/>
 <Listing a={city} heading='city'/>
 <Listing a={items} heading='fruits'/>
 <Show/>
 <Form/> */}
 <CheckIndex/>
 <PlayWithBtn/>
 <Cart/>

 
 {/* <p className='bg-red-900 text-white border-3 border-green-500 p-4 rounded-full'>Never Give Up</p> */}
  </div>

)
}

export default App
