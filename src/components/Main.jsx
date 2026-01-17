import React from 'react'
import { useNavigate } from 'react-router-dom';

const Main = () => {
   const navigate = useNavigate();

  return (

        <div className='flex justify-around mt-4 gap-4 grid-cols-5  rounded-md  h-65'>
          <section onClick={()=>{
            navigate('/todo')
          }} style={{
            background:'url(https://images.unsplash.com/photo-1641261689141-ee46b8a0470c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
            backgroundSize: "cover",
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }} className='bg-red-400 h-full relative hover:scale-104 cursor-pointer rounded-md w-1/6'>
           <p className='absolute right-0 m-3 font-semibold text-[20px] text-shadow-black bottom-0'>Todo List</p></section>

           <section onClick={()=>{
             navigate('/daily-planner')
            }} style={{
              background:'url(https://images.unsplash.com/photo-1692158961562-cb06d93fb63c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
              backgroundSize: "cover",
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }} className='bg-red-400 h-full relative hover:scale-104 cursor-pointer rounded-md w-1/6'>
           <p className='absolute right-0 m-3 font-semibold text-[20px] text-white bottom-0'>Daily Planner </p></section>

          <section onClick={()=>{
            navigate('/motivation')
          }} style={{
            background:'url(https://images.unsplash.com/photo-1507120410856-1f35574c3b45?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
            backgroundSize: "cover",
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }} className='bg-red-400 h-full relative hover:scale-104 cursor-pointer rounded-md w-1/6'>
           <p className='absolute right-0 m-3 font-semibold text-[20px] text-white bottom-0'>Motivation</p></section>

          <section onClick={()=>{
            navigate('/pomodaro')
          }} style={{
            background:'url(https://images.unsplash.com/photo-1711030239030-5f1eb868c907?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
            backgroundSize: "cover",
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }} className='bg-red-400 h-full relative hover:scale-104 cursor-pointer rounded-md w-1/6'>
           <p className='absolute right-0 m-3 font-semibold text-[20px] text-black bottom-0'>Pomodaro Timer</p></section>

          <section onClick={()=>{
            navigate('/daily-activity')
          }} style={{
            background:'url(https://plus.unsplash.com/premium_photo-1705010663785-4e8838166217?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
            backgroundSize: "cover",
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }} className='bg-red-400 h-full relative hover:scale-104 cursor-pointer rounded-md w-1/6'>
           <p className='absolute right-0 m-3 font-semibold text-[20px] text-shadow-black bottom-0'>Daily Activity</p></section>
      </div>
  )
}

export default Main


