"use client"

import {useState, useEffect} from 'react'
import Section from './Section'
import { greeting } from '../constants'
import { ArrowUpRight } from 'lucide-react'
import Tagline from './Tagline'
import Heading from './Heading'

const Benefits = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0);
  const DURATION = 10000;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => prev + 1);
    }, DURATION / 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setActiveIndex((current) => (current + 1) % greeting.length);
      setProgress(0);
      console.log(activeIndex)
    }
  }, [progress, greeting.length]);

  const handleClick = (index) => {
    setActiveIndex(index);
    setProgress(0);
  };

  return (
    <Section className="pt-[4rem] md:pt-[12rem] -mt-[5.25rem]" id="greetings">
      <div className='container relative mt-px md:mt-[5rem]'>
        <div className='relative z-1 grid gap-5 lg:grid-cols-2'>
          <div className='flex flex-col'>
            <Tagline className={"text-xl"}>Мэндчилгээ</Tagline>
            <Heading className="items-start" title={greeting[activeIndex].name} text={greeting[activeIndex].position}/>
            <p className='body-2 text-n-2'>
              {greeting[activeIndex].text}
            </p>
            {
              greeting.map((item, index) => (
                <div 
                  className="cursor-pointer" 
                  key={item.id} 
                  onClick={() => handleClick(index)}
                >
                  <div className="flex justify-between">
                      <div className="flex w-full items-center py-4">
                          <span className={`text-2xl font-bold mr-2 ${activeIndex === index ? "text-n-14" : "text-n-5"}`}>
                            0{item.id}
                          </span>
                          <h4 className={`text-lg font-medium uppercase ${activeIndex === index ? "text-n-14" : "text-n-5"}`}>
                            {item.name}
                          </h4>
                      </div>
                      <ArrowUpRight className='w-6 font-bold text-n-16'/>
                  </div>
                  
                  {/* Progress bar container */}
                  <div 
                      style={{
                        height: '2px',
                        width: '100%',
                        backgroundColor: '#e5e5e5',
                        overflow: 'hidden',
                      }}
                    >
                      <div 
                        style={{
                          height: '100%',
                          width: activeIndex === index ? `${progress}%` : '0%',
                          background: 'linear-gradient(90deg, #FFC876, #79FFF7, #9F53FF, #FF98E2, #FFC876)',
                          transition: 'width 100ms linear',
                        }}
                      >
                      </div>
                    </div>
                </div>
              ))
            }
          </div>
          <div className='flex justify-center items-start'>
            <div className='w-[600px] h-[600px] overflow-hidden'>
              <img 
                src={greeting[activeIndex].image} 
                className='w-full h-full object-cover'
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Benefits

