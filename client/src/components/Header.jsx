import React, { useRef } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../../context/AppContext'

const Header = () => {

    const {setInput, input} = useAppContext()
    const inputRef = useRef()

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setInput(inputRef.current.value)
    }

    const onClear = () => {
        setInput('')
        inputRef.current.value = ''
    }


  return (
    <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
        <div className='text-center mt-20 mb-8'>

            <div className='inline-flex justify-center items-center gap-4 mb-4 px-6 py-2 border border-secondary/40 bg-secondary/40 rounded-full text-sm text-secondary'>
                <p>AI feature integrated</p>
                <img src = { assets.star_icon } alt = "star icon" className='w-2.5'/>
            </div>

            <h1 className='font-semibold text-4xl sm:text-5xl lg:text-6xl sm:leading-16'>
                Your Ultimate <span className='text-secondary'>Blogging</span> <br/>Companion
            </h1>

            <p className='my-6 sm:my-8 max-w-2xl m-auto max-sm:text-xs text-gray-600'>
                Unleash your creativity with our AI-powered blog platform. <br/>Craft compelling stories effortlessly and captivate your audience.
            </p>

            <form onSubmit={onSubmitHandler} className='max-w-3xl m-auto flex gap-4'>
                <input ref={inputRef} type='text' placeholder='Search Blogs' className='flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary' required/>
                <button type='submit' className='bg-primary text-white px-6 py-3 rounded-lg hover:scale-105 transition-all cursor-pointer'>Search</button>
            </form>

        </div>

        <div className='text-center'>
            {
            input && <button onClick={onClear} className='border font-light text-xs py-1 px-3 rounded-sm shadow-custom-sm cursor-pointer'>Clear Search</button>
            }
        </div>

        <img src={assets.gradientBackground} alt='' className='absolute -top-50 -z-1 opacity-70'/>
    </div>
  )
}

export default Header