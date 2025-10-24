import React, { useState } from 'react'
import Padding from './Padding'
import { LuGithub } from "react-icons/lu";
import img1 from "../assets/cola.jpg"
import img2 from "../assets/datasnalysis.jpg"
import img3 from "../assets/lofy.jpg"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Projects() {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);
    let projects = [
        {
            image: img1,
            title: "Vending Machine",
            description: "The project presents a Vending Machine as a Simple Reflex Agent in AI. It explains how vending machines operate using condition–action rules (if X happens, do Y) without relying on memory or past experiences. The machine detects user input and payment, then immediately reacts by dispensing the product or showing an error. The project also explores how search algorithms like Depth-First Search (DFS) can model the machine's states, and how Machine Learning (MLP – Multi-Layer Perceptron) can upgrade vending machines to make smart predictions and personalized suggestions.",
            skills: ["AI", "Reflex Agents", "DFS", "MLP", "Machine Learning"],
        },
        {
            image: img2,
            title: "Analyzing and Merging Two Datasets",
            description: "This project focuses on analyzing and merging two datasets: a Customer Dataset (balances, payments, credit limits, etc.) and an E-commerce Dataset (product categories, prices, quantities, and customer demographics). After cleaning the data (handling missing values, duplicates, and outliers), various data analysis and visualization techniques were applied, including correlation analysis, boxplots, heatmaps, scatter plots, histograms, and bar plots. Finally, a Linear Regression model was used to predict purchases based on financial and behavioral features, achieving high accuracy. The project demonstrates skills in data preprocessing, visualization, and machine learning for business insights.",
            skills: ["Python", "Pandas", "Data Analysis", "Linear Regression", "Visualization"],
        },
        {
            image: img3,
            title: "Image Processing Application",
            description: "An advanced Python-based Image Processing application featuring an interactive Tkinter GUI. The project integrates powerful libraries like OpenCV, NumPy, and PIL to deliver a wide range of techniques including pixel-level operations, color manipulation, histogram equalization, noise reduction, segmentation, edge detection, and morphological analysis. This tool not only demonstrates strong technical expertise in computer vision but also showcases practical applications in areas such as medical imaging, security, and automated image analysis.",
            skills: ["Python", "OpenCV", "Tkinter", "NumPy", "PIL", "Computer Vision"],
        },
    ]

    const [expanded, setExpanded] = useState(null);

    const toggleDescription = (index) => {
        setExpanded(expanded === index ? null : index);
    };
    return (
        <div id='projects' className='bg-[#0d0f11] min-h-[100vh] py-20'>
            <Padding>
                <h1 className='text-4xl font-bold text-white text-center mb-6 '>Featured <span className='text-[#fac72e]'>Projects</span> </h1>
                <div className='mx-auto bg-gradient-to-r from-[#fac72e] to-[#337fcc] w-[100px] h-1' />
                <p data-aos="fade-down" className='text-center text-lg text-[#9da6af] mt-6'>Showcasing innovative AI solutions and machine learning applications</p>
                <div className='flex justify-between flex-wrap mt-10 '>
                    {
                        projects.map((project, indx) => {
                            const isExpanded = expanded === indx;
                            const shortText = project.description.slice(0, 80) + "...";
                            return (<div data-aos="fade-left" key={indx} className=' w-[100%] md:w-[49%] rounded-lg bg-[#121417] border-2 border-[#21252b] mb-3 '>
                                <div className=' h-[200px] md:h-[250px] w-[100%] overflow-hidden rounded-lg'>
                                    <img src={project.image} className='imgscale w-[100%] h-[100%]' alt="" />
                                </div>

                                <div className='p-6 '>
                                    <h1 className='cerhovr text-xl font-semibold text-white mb-3'>{project.title}</h1>
                                    <p className='text-[#9da6af]'>{isExpanded ? project.description : shortText}</p>
                                    <button
                                        onClick={() => toggleDescription(indx)}
                                        className='link cursor-pointer text-[#337fcc] hover:underline text-sm mt-2 mb-4'
                                    >
                                        {isExpanded ? "Read less" : "Read more"}
                                    </button>
                                    <div className='flex flex-wrap w-[100%] items-center'>
                                        {
                                            project.skills.map((skill, indx) => <div className='bpadge bg-[#21252b] text-xs font-semibold text-white 
                                    text-center px-2.5 py-0.5 rounded-full mr-2 mb-2' key={indx}>
                                                {skill}
                                            </div>)
                                        }
                                    </div>
                                    <button className='fbtn mt-4 flex items-center justify-between px-3 py-2 w-[90px] text-sm font-medium rounded-md border-[#337fcc] border-[1px] bg-[#0d0f11] text-[#337fcc]'>
                                        <LuGithub className='text-lg' />
                                        <p>Code</p>
                                    </button>
                                </div>
                            </div>);
                        }
                        )

                    }
                </div>
            </Padding>
        </div>
    )
}
