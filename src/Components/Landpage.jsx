import React from 'react'
import Padding from './Padding'
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu";
import backGround from "../assets/back.png"
import image from "../assets/fofa.jpg"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Landpage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);
  return (
    <div className=' min-h-[100vh] w-[100%] bg-cover bg-center'
      style={{ backgroundImage: `url(${backGround})` }}>
      <Padding>
        <div className='min-h-[100vh] py-10 lg:py-20 flex flex-col items-center justify-around'>
          <img src={image} data-aos="fade-down" alt="" className='rounded-full border-[#fac72e] border-4 w-[135px]' />
          <h1 data-aos="fade-down" className='block text-5xl md:text-7xl font-bold bg-gradient-to-r from-[#fac72e] to-[#337fcc] bg-clip-text text-transparent leading-relaxed text-center'>Hi, i'm Farah Shaheen</h1>
          <h3 className='text-2xl font-medium md:text-3xl text-[#fac72e]'>AI Engineer</h3>
          <p className='text-xl md:text-2xl text-center text-[#9da6af] mb-3'>passionate about Artificial Intelligence and Machine Learning. I'm constantly
            <br />learning, building projects, and exploring innovative solutions in this field.</p>
          <div className='flex flex-col items-center justify-evenly h-[140px] md:h-auto md:flex-row md:justify-between md:items-center md:w-[380px] '>
            <a href='#projects' className='bg-gradient-to-br from-[#fac72e] to-[#337fcc] px-9 py-3 rounded-[10px] text-[16px] font-medium text-[#0d0f11]
             sbtn '>View My Work</a>
            <a href='#cntact' className='bg-[#0d0f11] text-[#337fcc] py-3 px-[36px] text-[16px] font-medium rounded-[10px]
            border-2 border-[#337fcc] fbtn' >Get In Touch</a>
          </div>
          <div className='py-5 flex justify-between items-center w-[110px]'>
            <a href="https://github.com/farahshaheen2005-lgtm" target='_blank'> <LuGithub className='yicon text-2xl text-[#9da6af] font-bold' /></a>
            <a href="https://www.linkedin.com/in/farah-shaheen-/" target="_blank" rel="noopener noreferrer" ><LuLinkedin className='bicon text-2xl text-[#9da6af] font-bold' /></a>
            <a href="mailto:farahshaheen2005@gmail.com" target="_blank" rel="noopener noreferrer" ><LuMail className='yicon text-2xl text-[#9da6af] font-bold' /></a>
          </div>
        </div>
      </Padding>
    </div>
  )
}
