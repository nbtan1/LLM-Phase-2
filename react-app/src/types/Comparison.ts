export interface ComparisonInput {
  candidateText: string
  jobDescriptionText: string
}

export interface MatchScoreBreakdown {
  skills: number
  experience: number
  education: number
  keywords: number
}

export type MatchIssueCategory = 'skills' | 'experience' | 'education' | 'keywords' | 'other'

export type MatchIssueSeverity = 'low' | 'medium' | 'high'

export interface MatchIssue {
  category: MatchIssueCategory
  message: string
  severity: MatchIssueSeverity
}

export interface ComparisonResult {
  overallScore: number
  breakdown: MatchScoreBreakdown
  strengths: string[]
  gaps: string[]
  issues: MatchIssue[]
  suggestedImprovements: string[]
  modelInfo?: {
    provider: 'mock' | 'anthropic'
    model?: string
    latencyMs?: number
  }
}


