import React from 'react';

const Listing = ({a=[],heading=''}) => {
    return (
        <div>
            <h2 className='text-red-600'>{heading}</h2>
            {a.map((items,index)=>(
                <p key={index} onClick={()=>console.log(index)}>{items}</p>
            ))}
        </div>
    );
};

export default Listing;