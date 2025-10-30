import React, { useState, useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import InputField from './InputField'
import TypingIndicator from './TypingIndicator'
import FormSummary from './FormSummary'
import { getAIResponse } from '../services/aiService'

const ChatInterface = () => {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [formData, setFormData] = useState({})
  const [currentStep, setCurrentStep] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  useEffect(() => {
    // Initialize conversation
    const initMessage = {
      id: 1,
      text: "Hi! I'm here to help you with your application. Let's start with your name - what should I call you?",
      sender: 'ai',
      timestamp: new Date()
    }
    setMessages([initMessage])
  }, [])

  const handleSendMessage = async (text) => {
    const userMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    try {
      const response = await getAIResponse(text, formData, currentStep)
      
      // Update form data based on AI analysis
      if (response.formUpdate) {
        setFormData(prev => ({ ...prev, ...response.formUpdate }))
      }

      // Add AI response
      setTimeout(() => {
        const aiMessage = {
          id: Date.now() + 1,
          text: response.message,
          sender: 'ai',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, aiMessage])
        setIsTyping(false)
        setCurrentStep(prev => prev + 1)

        // Check if form is complete
        if (response.isComplete) {
          setIsComplete(true)
        }
      }, 1500)
    } catch (error) {
      console.error('Error getting AI response:', error)
      setIsTyping(false)
    }
  }

  if (isComplete) {
    return <FormSummary formData={formData} onRestart={() => window.location.reload()} />
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl h-[600px] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">AI</span>
          </div>
          <div>
            <h3 className="font-semibold">Smart Form Assistant</h3>
            <p className="text-xs text-purple-100">Online now</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white p-4">
        <InputField onSend={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  )
}

export default ChatInterface