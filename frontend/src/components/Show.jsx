import React from 'react';
import { useState } from 'react';

const Show = () => {
    const[task,setTask]=useState([])
    const[newtask,setNewtask]=useState('')

    const Add=()=>{
        if(newtask.trim()==='') return;
        setTask([...task,newtask]);
        setNewtask("");
    };
    const Deletes=(item)=>{
        setTask(task.filter((t)=>t!==item));

    };
    return (
        <div>
            <input type="text" value={newtask} onChange={(e)=>setNewtask(e.target.value)} />
            <button onClick={Add}>Submit</button>
            <div>
                {task.map((item,index)=>(
                    <p key={index}>{item} <button onClick={()=>Deletes(item)} className='text-amber-300'>X</button> </p>
                    
                ))}
            </div>
        </div>
    );
};

export default Show;