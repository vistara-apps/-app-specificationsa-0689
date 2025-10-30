import React from 'react'

const MessageBubble = ({ message }) => {
  const isAI = message.sender === 'ai'
  
  return (
    <div className={`flex ${isAI ? 'justify-start' : 'justify-end'} message-enter message-enter-active`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
        isAI 
          ? 'bg-white text-gray-800 shadow-sm border border-gray-100' 
          : 'bg-purple-600 text-white'
      }`}>
        <p className="text-sm leading-relaxed">{message.text}</p>
        <p className={`text-xs mt-1 ${
          isAI ? 'text-gray-400' : 'text-purple-100'
        }`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}

export default MessageBubble