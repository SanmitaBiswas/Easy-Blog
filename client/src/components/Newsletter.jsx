import React from 'react'

const Newsletter = () => {
  return (
    <div className='flex flex-col items-center justify-center text-center spac-y-2 my-32'>
        <h1 className='md:text-4xl text-2xl font-semibold'>Never Miss a Blog!</h1>
        <p className='md:text-ld text-gray-500/70 pb-8'>Subscribe to get the latest blog and more</p>
        <form className='flex items-center justify-between max-w-2xl w-full md:h-13 h-12'>
            <input type="email" placeholder='Enter your email' className='rounded-md border border-gray-300 focus:outline-none h-full border-r-0 rounded-r-none w-full px-3 text-gray-500' required/>
            <button type='submit' className='md:px-12 px-8 h-full text-white bg-primary/80 hover:bg-primary transition-all cursor-pointer rounded-md rounded-l-none'>Subscribe</button>
        </form>
    </div>
  )
}

export default Newsletter