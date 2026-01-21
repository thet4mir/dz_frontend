import React from 'react'

const UserBubble = ({message}) => {
  return (
    <div className="flex justify-end">
        <div className="user-bubble max-w-[85%] p-4 rounded-b-xl rounded-tl-xl text-white shadow-lg">
            <p className='body-2'>{message}</p>
        </div>
    </div>
  )
}

export default UserBubble
