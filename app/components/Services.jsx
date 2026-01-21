"use client"

import {useState, useRef} from "react"
import Heading from './Heading'
import Section from './Section'
import FacebookPage from "./FacebookPage"

const Services = () => {
    const [fraction, setFraction] = useState(0.5);
    const imageContainer = useRef(undefined);

    const slide = (xPosition) => {
        const rect = imageContainer.current.getBoundingClientRect()
        setFraction(() => {
            if (xPosition < rect.left) {
                return 0;
            } else if (xPosition > rect.right) {
                return 1;
            } else {
                return (xPosition - rect.left) / rect.width;
            }
        });
    }

    const handleMouseDown = () => {
        window.onmousemove = handleMouseMove;
        window.onmouseup = handleMouseUp;
    }

    const handleMouseUp = () => {
        window.onmousemove = undefined;
        window.onmouseup = undefined;
    }

     const handleMouseMove = (event) => {
        slide(event.clientX);
     }

     const handleTouchMove = (event) => {
        slide(event.touches.item(0).clientX)
     }

    return (
        <Section id ="services" crosses crossesOffset="lg:translate-y-[2.25rem]">
            <div className='container'>
                <Heading className="" 
                    title="Мэдээ, мэдээлэл болон Бүтээн байгуулалт" 
                    text="Өсөлттэй Даланзадгад хот хөтөлбөрийн хүрээнд хийгдэж буй ажилууд"/>
                <div className='relative z-1 flex items-center h-[39rem] mb-5 p-8 border border-n-1/10 rounded-3xl overflow-hidden lg:p-20 xl:h-[46rem]'>
                    <div className='absolute top-0 left-0 w-full h-full select-none' ref={imageContainer}>
                        <img src="/services/after1.jpg" className='w-full h-full object-cover md:object-cover pointer-events-none' width={800} height={730}/>
                        <img src="/services/before1.png" className='absolute inset-0 w-full h-full grayscale object-cover pointer-events-none md:object-cover' style={{clipPath: `polygon(0 0, ${fraction * 100}% 0, ${fraction * 100}% 100%, 0 100%)`}}  width={800} height={730}/>

                        <div className="absolute inset-y-0" style={{left: `${fraction * 100}%`}}>
                            <div className="relative h-full">
                                <div className="absolute inset-y-0 bg-gradient-conic w-0.5 -ml-px"></div>
                                <div 
                                    className="h-12 w-12 -ml-6 absolute top-1/2 bg-gradient-conic rounded-full z-2 flex items-center justify-center" 
                                    onMouseDown={handleMouseDown} 
                                    onTouchMove={handleTouchMove}
                                    style={{touchAction: "none"}}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="text-n-1 size-10 rotate-90 tranform">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                                    </svg>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='relative z-1 grid gap-5 lg:grid-cols-2'>
                    <div className='relative min-h-[39rem] border border-n-1/10 rounded-3xl overflow-hidden'>
                        <div className='w-full flex justify-center items-center'>
                            <FacebookPage className="w-full"/>
                        </div>
                    </div>
                    <div className='p-4 bg-n-7 rounded-3xl overflow-hidden lg:min-h-[46rem]'>
                        <div className='py-12 px-4 xl:px-8'>
                            <h4 className='h4 mb-4'>
                                Smart city - Smart Dalanzadgad
                            </h4>
                            <iframe width="560" height="315" src="https://www.youtube.com/embed/29Z5I99hxGc?si=guTPGn2xrHxQmzDv" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
                            </iframe>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Services
