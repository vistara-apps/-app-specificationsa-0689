import React from 'react'
import ChatInterface from './components/ChatInterface'

function App() {
  return (
    <div className="min-h-screen chat-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-sm mx-auto">
        <ChatInterface />
      </div>
    </div>
  )
}

export default App