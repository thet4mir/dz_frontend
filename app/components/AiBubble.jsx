import React from 'react'

const AiBubble = ({message}) => {
  return (
    <div className="flex justify-start">
        <div className="ai-bubble max-w-[85%] p-4 rounded-b-xl rounded-tr-xl text-gray-200 shadow-xl">
            <p className='body-2'>{message}</p>
        </div>
    </div>
  )
}

export default AiBubble
