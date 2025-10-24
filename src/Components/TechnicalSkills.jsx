import React from 'react'
import Padding from './Padding'
import { LuBrain,LuCode,LuDatabase ,LuMicrochip    } from "react-icons/lu";
  import AOS from "aos";
  import "aos/dist/aos.css";
  import { useEffect } from "react";
export default function TechnicalSkills() {


      useEffect(() => {
          AOS.init({ duration: 1000, once: true });
      }, []);
  let skillsTech =[
    {icon:LuBrain ,title:"Machine Learning",skills:["TensorFlow","PyTorch","Scikit-learn","Keras"]},
    {icon:LuCode  ,title:"Programming",skills:["Python","SQL","HTML"]},
    {icon:LuDatabase  ,title:"Data & Analytics",skills:["Pandas","NumPy","Matplotlib","Seaborn"]},
    {icon:LuMicrochip  ,title:"Deep Learning",skills:["CNNs","RNNs/LSTMs","Transformers","GANs"]},
  ]
  return (
    <div className='bg-[#0d0f11] min-h-[70vh] py-20'>
      <Padding>
        <h1 className='text-4xl font-bold text-white text-center mb-6 '>Technical <span className='text-[#337fcc]'>Skills</span></h1>
        <div className='mx-auto bg-gradient-to-r from-[#fac72e] to-[#337fcc] w-[100px] h-1' />
        <p data-aos="fade-down" className='text-center text-lg text-[#9da6af] mt-6'>Expertise across the full spectrum of AI and machine learning technologies</p>
        <div className='flex justify-between items-center flex-wrap mt-10 '>
          {
            skillsTech.map((element,indx)=>{
            const IconComponent = element.icon;
            return <div data-aos="fade-left" className='mb-3 w-[100%] md:w-[45%] lg:w-[24%] rounded-lg border-2 border-[#21252b] p-6 bg-[#121417]' key={indx}>
              <div className='flex items-center mb-6 '>
                
                <IconComponent className={`text-3xl text-[${(indx +1)%2==1 ? "#fac72e" : "#337fcc"}]`} />
                <h1 className='text-lg text-white ml-3'>{element.title}</h1>
              </div>
              <div className='flex flex-wrap w-[100%] justify-between items-center'>
                {
                  element.skills.map((skill,indx)=><div className='padge w-[45%] bg-[#21252b] text-xs font-semibold text-white 
                  text-center px-2.5 py-0.5 rounded-full min-w-[calc(50%-0.25rem)] mb-2' key={indx}>
                    {skill}
                  </div>)
                }
              </div>
            </div>})
          }
        </div>
      </Padding>
    </div>
  )
}
