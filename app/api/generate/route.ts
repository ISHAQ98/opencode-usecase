import { NextRequest, NextResponse } from "next/server"
import { generateContent } from "@/lib/generate"
import { GeneratorInput } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body: GeneratorInput = await request.json()

    const { businessName, description, targetAudience } = body

    if (!businessName || !description || !targetAudience) {
      return NextResponse.json(
        { error: "All fields are required: businessName, description, targetAudience" },
        { status: 400 }
      )
    }

    const content = await generateContent({ businessName, description, targetAudience })

    return NextResponse.json({ content })
  } catch (error) {
    console.error("Generation error:", error)
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    )
  }
}
