import React from 'react';
// import {useForm} from "react-hook-form"

const Form = () => {
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log('ok');
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name</label>
                <input name='name' id='name'/>


                <button className='px-3 py-2 text-white bg-blue-600 rounded-md'>Submit</button>

            </form>
        </div>
    );
};

export default Form;