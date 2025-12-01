import React, { useState } from 'react';
import Alert from './Alert';

const PlayWithBtn = () => {
    const[visible,setVisible]=useState(false)
    return (
        <div>
            {visible && (
                 <Alert onClose={()=>setVisible(false)} >This Is Alert</Alert>
            )
           
            }
            <button onClick={()=>setVisible(true)}>click</button>
        </div>
    );
};

export default PlayWithBtn;