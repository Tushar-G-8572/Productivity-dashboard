
import React from 'react'
import { useNavigate } from 'react-router-dom';

const Button = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => {
        navigate('/');
      }}
      className="
        px-4 
        sm:px-6
        py-2
        text-sm
        sm:text-base
        rounded-md 
        outline-none 
        cursor-pointer 
        active:scale-90 
        bg-red-500 
        font-bold 
        text-white
        w-full
        sm:w-auto
      "
    >
      Close
    </button>
  );
};

export default Button;
