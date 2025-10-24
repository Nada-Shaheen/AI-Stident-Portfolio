import React from 'react'
import Padding from './Padding'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Aboutme() {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);
    let mySkills = [
        "Machine Learning Expert",
        "Deep Learning Specialist",
        "Computer Vision Engineer",
        "NLP Researcher",
        "MLOps Practitioner"
    ];
    return (
        <div className='bg-[#121417] w-[100%] min-h-[100vh] py-20'>
            <Padding>
                <h1 className='text-4xl font-bold text-white text-center mb-6 '>About <span className='text-[#fac72e]'>Me</span></h1>
                <div className='mx-auto bg-gradient-to-r from-[#fac72e] to-[#337fcc] w-[100px] h-1' />
                <div data-aos="fade-left" className='flex flex-col mt-15 md:flex-row md:items-center md:justify-between '>
                    <div className='rounded-lg bg-gradient-to-br from-[#121417] to-[#24262c] border-2 border-[#21252b] p-8 md:w-[50%]'>
                        <p className='text-[#9da6af]'>
                            Studying Computer Science and Artificial Intelligence at Menoufia National University, 2023-2027
                        </p>
                        <div className=' bg-[#21252b] h-[1px] my-6' />
                        <p className='text-[#9da6af]'>
                            As a passionate AI Engineer, I specialize in developing cutting-edge machine learning solutions that solve real-world problems. With expertise spanning from neural network architectures to production-ready AI systems, I bring ideas to life through code.
                        </p>
                        <p className='text-[#9da6af] my-6'>
                            My journey began with a fascination for how machines can learn and adapt. Today, I work at the intersection of research and application, building AI systems that are not just intelligent, but also scalable, reliable, and ethical.
                        </p>
                        <p className='text-[#9da6af]'>
                            I believe in continuous learning and staying at the forefront of AI innovation, constantly exploring new frameworks, methodologies, and breakthrough research in the field.
                        </p>
                    </div>
                    <div className='md:w-[45%]'>
                        <ul className='space-y-4 '>
                            {
                                mySkills.map((value, ind) => <li className=" text-white text-lg font-medium flex items-center" key={ind}>
                                    <span className={`text-[${(ind + 1) % 2 == 1 ? "#337fcc" : "#fac72e"}] text-5xl leading-none flex-shrink-0 mr-4 `}>•</span>
                                    {value}</li>)
                            }
                        </ul>
                    </div>
                </div>
            </Padding>
        </div>
    )
}
