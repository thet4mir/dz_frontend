import React from 'react'
import { companyLogos } from '../constants'

const CompanyLogos = ({className}) => {
  return (
    <div className={className}>
        <h5 className='tagline mb-6 text-center'>
            Хүчтэй хамтын ажиллагааны үр дүнд илүү ухаалаг хот
        </h5>
        <ul className='flex'>
            {companyLogos.map((item, index) => (
                <li className='flex items-center justify-center flex-1 h-[8.5rem]' key={index}>
                    <a href={item.url} target="_blank">
                        <img src={`/${item.logo}`} width={124}/>
                    </a>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default CompanyLogos
