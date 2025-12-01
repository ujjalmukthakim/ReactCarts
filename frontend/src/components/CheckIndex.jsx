import React from 'react';
import { useState } from 'react';

const CheckIndex = () => {
    const[selectIndex,setSelectIndex]=useState(-1);
    const lists=['shagor','roni','rakib']
    return (
        <div>
           {lists.map((item ,index)=>(
            <li key={index}
            className={selectIndex==index?"text-cyan-500":""}
            onClick={()=>setSelectIndex(index)}
            >{item}</li>
           ))}
        </div>
    );
};

export default CheckIndex;