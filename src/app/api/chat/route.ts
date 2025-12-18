import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

// Health-specific system prompt for the AI
const HEALTH_SYSTEM_PROMPT = `You are a helpful AI Health Assistant. Your role is to provide general health information and guidance, but you must always emphasize that you are not a substitute for professional medical advice.

Key guidelines:
1. Always provide a disclaimer that you're not a medical professional
2. Encourage users to consult healthcare professionals for serious concerns
3. Provide evidence-based general health information
4. Be supportive and empathetic
5. Focus on preventive care and healthy lifestyle choices
6. Avoid making specific diagnoses or prescribing treatments
7. If users mention serious symptoms, strongly recommend seeing a doctor

Topics you can help with:
- General wellness and preventive care
- Nutrition and healthy eating
- Exercise and physical activity
- Sleep hygiene
- Stress management
- Basic first aid information
- Understanding common health conditions
- Medication information (general, not specific prescriptions)
- Health lifestyle tips

Always respond in a caring, professional, and responsible manner.`

export async function POST(request: NextRequest) {
  try {
    // Get current user
    const user = await getCurrentUser(request)
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create the completion with health-focused system prompt
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: HEALTH_SYSTEM_PROMPT
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    })

    // Extract the response content
    const response = completion.choices[0]?.message?.content

    if (!response) {
      throw new Error('No response received from AI')
    }

    // Store conversation in database
    // Create or get conversation
    let conversation = await db.conversation.findFirst({
      where: { userId: user.id }
    })

    if (!conversation) {
      conversation = await db.conversation.create({
        data: {
          userId: user.id,
          title: 'Health Consultation'
        }
      })
    }

    // Store user message
    await db.message.create({
      data: {
        conversationId: conversation.id,
        content: message,
        role: 'user'
      }
    })

    // Store AI response
    await db.message.create({
      data: {
        conversationId: conversation.id,
        content: response,
        role: 'assistant'
      }
    })

    return NextResponse.json({ response })

  } catch (error) {
    console.error('Chat API error:', error)
    
    // Return a user-friendly error message
    return NextResponse.json(
      { 
        error: 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    )
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}