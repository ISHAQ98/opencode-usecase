export interface GeneratorInput {
  businessName: string
  description: string
  targetAudience: string
}

export interface GeneratedContent {
  headline: string
  subheadline: string
  features: string[]
  cta: string
}
