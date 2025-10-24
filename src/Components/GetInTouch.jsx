import React from 'react'
import Padding from './Padding'
import { LuMail, LuPhone, LuSend } from "react-icons/lu";
import { SlLocationPin } from "react-icons/sl";

export default function GetInTouch() {
    let contactMe = [
        {
            icon: LuMail,
            name: "Email",
            data: "farahshaheen2005@gmail.com"
        },
        {
            icon: LuPhone,
            name: "Phone",
            data: "01012430812"
        },
        {
            icon: SlLocationPin,
            name: "Location",
            data: "Cairo, Egypt"
        },
    ]
    return (
        <div id='cntact' className='bg-[#121417] w-[100%] min-h-[75vh] py-20'>
            <Padding>
                <h1 className='text-4xl font-bold text-white text-center mb-6 '>Get In <span className='text-[#337fcc]'>Touch</span></h1>
                <div className='mx-auto bg-gradient-to-r from-[#fac72e] to-[#337fcc] w-[100px] h-1' />
                <p className='text-center text-lg text-[#9da6af] mt-6'>Let's discuss your next AI project or collaboration opportunity</p>
                <div className='flex flex-wrap justify-between mt-10'>
                    <div className='w-[100%] lg:w-[36%] flex flex-col justify-between'>
                        {
                            contactMe.map((item, indx) => {
                                const IconComponent = item.icon;
                                return <div key={indx} className='w-[100%] h-[130px] mb-3 flex items-center px-3 py-6 rounded-lg border-2 border-[#21252b] bg-gradient-to-br from-[#121417] to-[#24262c]'>
                                    <div className={`${(indx + 1) % 2 === 1 ? 'bg-[#fac72e]' : 'bg-[#337fcc]'
                                        } w-[45px] h-[45px] md:w-[50px] md:h-[50px] rounded-full flex justify-center items-center`}>
                                        <IconComponent className='text-2xl font-bold' />
                                    </div>
                                    <div className='ml-2'>
                                        <h1 className='text-white'>{item.name}</h1>
                                        <p className='text-[#9da6af] font-bold text-[13px] md:text-lg'>{item.data}</p>
                                    </div>
                                </div>
                            })
                        }
                    </div>
                    <form action="" className='w-[100%] lg:w-[60%] p-6 rounded-lg border-2 border-[#21252b] bg-gradient-to-br from-[#121417] to-[#24262c]'>
                        <div className='flex flex-wrap justify-between'>
                            <div className='flex flex-col w-[100%] md:w-[48%] '>
                                <label htmlFor="" className='text-sm font-medium text-white mb-2'>Full Name</label>
                                <input type="text" placeholder='Your name' className='placeholder-[#9da6af] rounded-md border-[#21252b] border-2 px-3 py-2 text-base bg-[#0d0f11]' />
                            </div>
                            <div className='flex flex-col w-[100%] md:w-[48%]'>
                                <label htmlFor="" className='text-sm font-medium text-white mb-2'>Email Address</label>
                                <input type="text" placeholder='Your.email@example.com' className='placeholder-[#9da6af] rounded-md border-[#21252b] border-2 px-3 py-2 text-base bg-[#0d0f11]' />
                            </div>
                        </div>
                        <div className='flex flex-col w-[100%] my-6'>
                            <label htmlFor="" className='text-sm font-medium text-white mb-2'>Subject</label>
                            <input type="text" placeholder='Project discussion, collaboration, etc' className='placeholder-[#9da6af] rounded-md border-[#21252b] border-2 px-3 py-2 text-base bg-[#0d0f11]' />
                        </div>
                        <div className='flex flex-col w-[100%] mb-6'>
                            <label htmlFor="" className='text-sm font-medium text-white mb-2'>Message</label>
                            <textarea name="" id="" placeholder='Tell me about your project or how i can help...' className='placeholder-[#9da6af] h-[150px] rounded-md border-[#21252b] border-2 px-3 py-2 text-base bg-[#0d0f11]' />
                        </div>
                        <a href='' className=' bg-gradient-to-br from-[#fac72e] to-[#337fcc] px-9 py-3 rounded-[10px] text-[16px] font-medium text-[#0d0f11]
                        sbtn '>Send Message</a>
                    </form>
                </div>
            </Padding>
        </div>
    )
}
