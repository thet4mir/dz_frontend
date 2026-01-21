"use client"
import React, { useState, useEffect, useRef } from 'react'
import { Bot, Send, X, MessageCircle } from 'lucide-react'

const ChatWidget = () => {
  // State management
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [threadId, setThreadId] = useState(null)
  const messagesEndRef = useRef(null)

  // Show initial greeting when chat is first opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initialMessages = [
        {
          text: "Hello! I'm your shopping assistant. How can I help you today?",
          isAgent: true
        }
      ]
      setMessages(initialMessages)
    }
  }, [isOpen, messages.length])

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Toggle chat window open/closed
  const toggleChat = () => {
    setIsOpen(!isOpen)
  }

  // Handle input field changes
  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  // Send user message and get AI response
  const handleSendMessage = async (e) => {
    e.preventDefault()
    console.log(inputValue)

    const message = {
      text: inputValue,
      isAgent: false,
    }

    setMessages(prevMessages => [...prevMessages, message])
    setInputValue("")

    const endpoint = threadId ? `http://localhost:8000/chat/${threadId}` : 'http://localhost:8000/chat'

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputValue
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log('Success:', data)
      
      const agentResponse = {
        text: data.response,
        isAgent: true,
        threadId: data.threadId
      }
      
      setMessages(prevMessages => [...prevMessages, agentResponse])
      setThreadId(data.threadId)
      console.log(messages)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <div className={`fixed bottom-5 right-5 z-[1000] transition-all duration-300 ease-in-out ${
      isOpen 
        ? 'bottom-0 w-[350px] h-[500px] bg-white rounded-t-[10px] shadow-lg' 
        : 'w-auto h-auto bg-blue-600 rounded-full shadow-lg hover:shadow-xl'
    } flex flex-col overflow-hidden`}>
      
      {isOpen ? (
        <>
          {/* Chat Header */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <h3 className="text-base font-medium m-0">Shop Assistant</h3>
            </div>
            <button 
              className="bg-transparent border-none text-white cursor-pointer text-lg hover:opacity-80 transition-opacity"
              onClick={toggleChat}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-2">
            {messages.map((message, index) => (
              <div key={index}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl mb-1 text-sm leading-5 ${
                  message.isAgent 
                    ? 'self-start bg-gray-100 text-gray-800 rounded-bl-[5px]' 
                    : 'self-end bg-blue-500 text-white rounded-br-[5px] ml-auto'
                }`}>
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Container */}
          <div className="flex p-2.5 border-t border-gray-200">
            <input
              type="text"
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-full outline-none text-sm focus:border-blue-600 transition-colors"
              placeholder="Type your message..."
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage(e)
                }
              }}
            />
            <button
              type="button"
              className={`w-10 h-10 rounded-full ml-2.5 flex items-center justify-center transition-colors ${
                inputValue.trim() === ''
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-blue-400 hover:bg-blue-700 cursor-pointer'
              } text-white border-none`}
              disabled={inputValue.trim() === ''}
              onClick={handleSendMessage}
            >
              <Send size={16} />
            </button>
          </div>
        </>
      ) : (
        /* Chat Toggle Button */
        <button 
          className="w-15 h-15 rounded-full bg-blue-500 hover:bg-blue-700 text-white border-none flex items-center justify-center cursor-pointer text-2xl transition-colors p-4"
          onClick={toggleChat}
        >
          <MessageCircle size={24} />
        </button>
      )}
    </div>
  )
}

export default ChatWidget