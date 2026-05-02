function simulateGeneration(input: {
  businessName: string
  description: string
  targetAudience: string
}) {
  const { businessName, description, targetAudience } = input

  const headline = `Transform Your Business with ${businessName}`
  const subheadline = `The all-in-one solution designed for ${targetAudience}. ${description}`

  const features = [
    `Tailored specifically for ${targetAudience}`,
    `${description} with proven results`,
    `Trusted by businesses like ${businessName}`,
    "Get started in minutes, see results in days",
  ]

  const cta = `Start Your ${businessName} Journey Today`

  return { headline, subheadline, features, cta }
}

export async function generateContent(input: {
  businessName: string
  description: string
  targetAudience: string
}) {
  // Check if an OpenAI API key is configured
  const apiKey = process.env.OPENAI_API_KEY

  if (apiKey) {
    // Call OpenAI API for real AI-generated content
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a marketing copywriter. Generate landing page content. Return ONLY valid JSON with this exact structure: {\"headline\": \"...\", \"subheadline\": \"...\", \"features\": [\"...\", \"...\", \"...\"], \"cta\": \"...\"}. Do not include markdown or code blocks.",
          },
          {
            role: "user",
            content: `Create landing page content for:
- Business Name: ${input.businessName}
- Product/Service: ${input.description}
- Target Audience: ${input.targetAudience}`,
          },
        ],
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error("OpenAI API request failed")
    }

    const data = await response.json()
    // Remove any markdown code block wrappers if present
    let rawContent = data.choices[0].message.content
    rawContent = rawContent.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "")
    return JSON.parse(rawContent)
  }

  // Fall back to simulated response when no API key
  return simulateGeneration(input)
}
