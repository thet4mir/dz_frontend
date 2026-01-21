import React from 'react'
import Section from './Section'
import Heading from './Heading'

const Sphere = () => {
    return (
        <div>
            <Section className="overflow-hidden">
                <div className='container relative z-2'>
                    <div className='hidden relative justify-center mb-[6.5rem] lg:flex'>
                        <img src="/sphere.png" className='relative z-1' width={255} height={255} alt="sphere"/>
                        <div className='absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-event-none'>
                            <img src="/stars.svg" className='w-full' width={950} height={400}/>
                        </div>
                    </div>
                    <Heading 
                        tag="Илүү ухаалаг, Илүү дэвшилтэт"
                        title="Smart City хөтөлбөрийн хүрээнд хийглэж буй ажилууд"
                    />
                </div>
            </Section>
        </div>
    )
}

export default Sphere
