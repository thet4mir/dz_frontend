import React from 'react'
import Section from './Section'
import { socials } from '../constants'

const Footer = () => {
  return (
    <Section className={""} crosses crossesOffset="lg:translate-y-[2.25rem]" id="footer">
        <div className='container flex justify-center md:justify-between items-center gap-10 max-sm:flex-col'>
            <p className='caption text-n-4 lg:block'>
              © {new Date().getFullYear()} All rights reserved.
            </p>
            <ul className='flex gap-5 flex-wrap mr-24'>
              {
                socials.map((item) => (
                  <a href="#" key={item.id} target='_blank' className='flex items-center justify-center w-10 h-10 bg-n-7 rounded-full transition-color hover:bg-n-6'>
                    <img src={item.iconUrl}/>
                  </a>
                ))
              }
            </ul>
        </div>
    </Section>
  )
}

export default Footer
