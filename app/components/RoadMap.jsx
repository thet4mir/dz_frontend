"use client"

import Section from './Section'
import Heading from './Heading'
import { roadmap } from '../constants'
import Tagline from './Tagline'

const RoadMap = () => {
  return (
    <>
      <Section className="overflow-hidden" crosses crossesOffset="lg:translate-y-[2.25rem]" id="roadmap">
      <div className="container">
        <div className='relative z-2'>
            <div className='hidden relative justify-center mb-[6.5rem] lg:flex'>
                <img src="/city.png" className='relative z-1' width={700} height={455} alt="sphere"/>
                <div className='absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-event-none'>
                    <img src="/stars.svg" className='w-full' width={950} height={400}/>
                </div>
            </div>
            <Heading 
                tag="Илүү ухаалаг, Илүү дэвшилтэт"
                title="Smart City хөтөлбөрийн хүрээнд хийглэж буй ажилууд"
            />
        </div>
        <div className="relative grid gap-6 md:grid-cols-2 md:gap-4 md:pb-[7rem]">
          {roadmap.map((item) => {
            const status = item.status === "done" ? "Дууссан" : "Хийгдэж байгаа";

            return (
              <div
                className={`md:flex even:md:translate-y-[7rem] p-0.25 rounded-[2.5rem] ${
                  item.colorful ? "bg-gradient-conic" : "bg-n-6"
                }`}
                key={item.id}
              >
                <div className="relative p-8 bg-n-8 rounded-[2.4375rem] overflow-hidden xl:p-15">
                  <div className="absolute top-0 left-0 max-w-full">
                    <img
                      className="w-full"
                      src="/roadmap/grid.png"
                      width={550}
                      height={550}
                      alt="Grid"
                    />
                  </div>
                  <div className="relative flex flex-col z-1">
                    <div className="flex items-center justify-between max-w-[27rem] mb-8 md:mb-20">
                      <Tagline>{item.date}</Tagline>

                      <div className="flex items-center px-4 py-1 bg-n-1 rounded text-n-8">
                        <img
                          className="mr-2.5"
                          src={item.status === "done" ? "/roadmap/done.svg" : "/roadmap/undone.svg"}
                          width={16}
                          height={16}
                          alt={status}
                        />
                        <div className="tagline">{status}</div>
                      </div>
                    </div>

                    <div className="h-96 mb-10 -my-10 -mx-15 overflow-hidden">
                      <img
                        className="w-full object-cover bg-center"
                        src={item.imageUrl}
                        width={628}
                        height={426}
                        alt={item.title}
                      />
                    </div>
                    <h4 className="h4 mb-4">{item.title}</h4>
                    <p className="body-2 text-n-4">{item.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  </>
  )
}

export default RoadMap
