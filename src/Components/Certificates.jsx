import React from 'react'
import Padding from './Padding'
import { SlBadge, SlCalender } from "react-icons/sl";
      import AOS from "aos";
      import "aos/dist/aos.css";
      import { useEffect } from "react";
export default function Certificates() {

    
          useEffect(() => {
              AOS.init({ duration: 1000, once: true });
          }, []);
    let certificates = [
        {
            name: "DEPI-Machine Learning",
            company: "Microsoft",
            duration: "JUN 28 to DEC 11, 2025",
            description: "Specialty certification covering ML implementation, operations, and model deployment",
            skills: ["Deep Learning", "NLP", "Computer Vision", "Model Deployment"],
        },
    ]
    return (
        <div className='bg-[#121417] w-[100%] min-h-[75vh] py-20'>
            <Padding>
                <h1 className='text-4xl font-bold text-white text-center mb-6 '><span className='text-[#fac72e]'>Certificates</span> & Credentials</h1>
                <div className='mx-auto bg-gradient-to-r from-[#fac72e] to-[#337fcc] w-[100px] h-1' />
                <p data-aos="fade-down" className='text-center text-lg text-[#9da6af] mt-6'>Professional certifications validating expertise in AI and machine learning</p>
                <div className='flex justify-between items-center flex-wrap mt-10 '>
                    {
                        certificates.map((certi, indx) => <div data-aos="fade-left" className='cerhovr w-[100%] md:w-[49%] rounded-lg bg-gradient-to-br from-[#121417] to-[#24262c] border-2 border-[#21252b] p-6 mb-3' key={indx}>
                            <div className='flex items-center'>
                                <SlBadge className='text-2xl text-[#fac72e]' />
                                <h1 className='cerhovr text-xl text-white font-semibold ml-4'>{certi.name}</h1>
                            </div>
                            <h2 className='font-medium text-lg text-[#337fcc] my-2'>{certi.company}</h2>
                            <div className='flex items-center text-[#9da6af] text-sm'>
                                <SlCalender />
                                <p className='ml-3'>{certi.duration}</p>
                            </div>
                            <p className='text-[#9da6af] my-5'>{certi.description}</p>
                            <div className='flex flex-wrap w-[100%] items-center'>
                                {
                                    certi.skills.map((skill, indx) => <div className='padge bg-[#21252b] text-xs font-semibold text-white 
                                    text-center px-2.5 py-0.5 rounded-full mr-2 mb-2' key={indx}>
                                        {skill}
                                    </div>)
                                }
                            </div>
                        </div>)
                    }
                </div>
            </Padding>
        </div>
    )
}
