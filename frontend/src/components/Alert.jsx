import React from 'react';

const Alert = ({children,onClose}) => {
    return (
        <div>
            <p>{children}</p>
            <button onClick={onClose}>X</button>
        </div>
    );
};

export default Alert;