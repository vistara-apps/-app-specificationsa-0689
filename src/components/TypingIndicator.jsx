import React from 'react'

const TypingIndicator = () => {
  return (
    <div className="flex justify-start">
      <div className="bg-white text-gray-500 px-4 py-3 rounded-2xl shadow-sm border border-gray-100 max-w-xs">
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dots"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dots"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dots"></div>
        </div>
      </div>
    </div>
  )
}

export default TypingIndicator