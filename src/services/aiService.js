import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

const formQuestions = [
  { field: 'name', question: 'What is your full name?' },
  { field: 'email', question: 'What is your email address?' },
  { field: 'phone', question: 'What is your phone number?' },
  { field: 'company', question: 'What company do you work for?' },
  { field: 'role', question: 'What is your job title or role?' },
  { field: 'experience', question: 'How many years of experience do you have?' },
  { field: 'interest', question: 'What are you most interested in learning about?' }
]

export const getAIResponse = async (userMessage, currentFormData, step) => {
  try {
    // Extract information from user message
    const extractedInfo = extractFormData(userMessage, step)
    
    // Update form data
    const updatedFormData = { ...currentFormData, ...extractedInfo }
    
    // Determine next question
    const nextStep = findNextMissingField(updatedFormData)
    
    if (nextStep === null) {
      return {
        message: "Perfect! I have all the information I need. Let me prepare your summary.",
        formUpdate: extractedInfo,
        isComplete: true
      }
    }

    // Generate contextual follow-up question
    const prompt = `You are a friendly AI form assistant. Based on the user's response "${userMessage}" and the current form data ${JSON.stringify(updatedFormData)}, ask the next question about "${nextStep.field}". 

Make it conversational and natural. Here are some guidelines:
- Be warm and encouraging
- Reference their previous responses when appropriate
- Keep it concise but friendly
- Ask: ${nextStep.question}

Response should be natural and conversational.`

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 150,
      temperature: 0.7,
    })

    return {
      message: completion.choices[0].message.content,
      formUpdate: extractedInfo,
      isComplete: false
    }
  } catch (error) {
    console.error('AI Service Error:', error)
    
    // Fallback to predefined questions
    const nextStep = findNextMissingField(currentFormData)
    if (nextStep) {
      return {
        message: nextStep.question,
        formUpdate: extractFormData(userMessage, step),
        isComplete: false
      }
    }
    
    return {
      message: "I'm having trouble processing that. Could you please try again?",
      formUpdate: {},
      isComplete: false
    }
  }
}

const extractFormData = (message, step) => {
  const data = {}
  const lowerMessage = message.toLowerCase()
  
  // Extract based on current step or content analysis
  if (step === 0 || lowerMessage.includes('name') || lowerMessage.includes('call me')) {
    data.name = extractName(message)
  }
  
  if (lowerMessage.includes('@') || lowerMessage.includes('email')) {
    data.email = extractEmail(message)
  }
  
  if (lowerMessage.match(/\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/) || lowerMessage.includes('phone')) {
    data.phone = extractPhone(message)
  }
  
  if (step === 3 || lowerMessage.includes('work') || lowerMessage.includes('company')) {
    data.company = message.trim()
  }
  
  if (step === 4 || lowerMessage.includes('title') || lowerMessage.includes('role')) {
    data.role = message.trim()
  }
  
  if (step === 5 || lowerMessage.includes('year') || lowerMessage.includes('experience')) {
    data.experience = message.trim()
  }
  
  if (step === 6 || lowerMessage.includes('interest') || lowerMessage.includes('learn')) {
    data.interest = message.trim()
  }
  
  return data
}

const extractName = (message) => {
  // Simple name extraction
  return message.replace(/my name is |i'm |i am |call me /gi, '').trim()
}

const extractEmail = (message) => {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  const match = message.match(emailRegex)
  return match ? match[0] : message.trim()
}

const extractPhone = (message) => {
  const phoneRegex = /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/
  const match = message.match(phoneRegex)
  return match ? match[0] : message.trim()
}

const findNextMissingField = (formData) => {
  for (const question of formQuestions) {
    if (!formData[question.field]) {
      return question
    }
  }
  return null
}