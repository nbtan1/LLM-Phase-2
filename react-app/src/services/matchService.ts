import type { ComparisonInput, ComparisonResult, MatchScoreBreakdown, MatchIssue } from '../types/Comparison'

export interface MatchService {
  compare(input: ComparisonInput): Promise<ComparisonResult>
}

function normalizeScore(value: number): number {
  if (Number.isNaN(value) || !Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 0
  let intersection = 0
  for (const token of a) {
    if (b.has(token)) intersection += 1
  }
  const union = a.size + b.size - intersection
  return union === 0 ? 0 : (intersection / union) * 100
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

function extractKeywordSet(text: string, dictionary: string[]): Set<string> {
  const tokens = new Set(tokenize(text))
  const hits = new Set<string>()
  for (const word of dictionary) {
    if (tokens.has(word.toLowerCase())) hits.add(word.toLowerCase())
  }
  return hits
}

const SKILL_KEYWORDS = [
  'javascript','typescript','react','node','express','python','java','docker','kubernetes','aws','gcp','azure','sql','nosql','postgres','mysql','mongodb','redis','graphql','rest','html','css','sass','tailwind','jest','vitest','cypress','playwright','ci','cd','terraform','ansible','kafka','spark','pandas','numpy','ml','llm','prompt','rag','langchain','anthropic','openai'
]

const EXPERIENCE_VERBS = [
  'built','led','designed','implemented','shipped','scaled','optimized','migrated','maintained','refactored','automated','deployed','mentored'
]

const EDUCATION_KEYWORDS = [
  'bsc','msc','phd','bachelor','master','doctorate','computer','engineering','data','science','cs','university','college'
]

export class MockMatchService implements MatchService {
  async compare(input: ComparisonInput): Promise<ComparisonResult> {
    const started = performance.now()
    const { candidateText, jobDescriptionText } = input

    const jdTokens = new Set(tokenize(jobDescriptionText))
    const cvTokens = new Set(tokenize(candidateText))

    const jdSkills = extractKeywordSet(jobDescriptionText, SKILL_KEYWORDS)
    const cvSkills = extractKeywordSet(candidateText, SKILL_KEYWORDS)
    const skillsScore = jaccardSimilarity(jdSkills, cvSkills)

    const jdExperience = extractKeywordSet(jobDescriptionText, EXPERIENCE_VERBS)
    const cvExperience = extractKeywordSet(candidateText, EXPERIENCE_VERBS)
    const experienceScore = jaccardSimilarity(jdExperience, cvExperience)

    const jdEdu = extractKeywordSet(jobDescriptionText, EDUCATION_KEYWORDS)
    const cvEdu = extractKeywordSet(candidateText, EDUCATION_KEYWORDS)
    const educationScore = jaccardSimilarity(jdEdu, cvEdu)

    const keywordsScore = jaccardSimilarity(jdTokens, cvTokens)

    const breakdown: MatchScoreBreakdown = {
      skills: normalizeScore(skillsScore),
      experience: normalizeScore(experienceScore),
      education: normalizeScore(educationScore),
      keywords: normalizeScore(keywordsScore)
    }

    const overallScore = normalizeScore(
      breakdown.skills * 0.45 +
      breakdown.experience * 0.30 +
      breakdown.education * 0.10 +
      breakdown.keywords * 0.15
    )

    const strengths: string[] = []
    const gaps: string[] = []
    const issues: MatchIssue[] = []

    if (breakdown.skills >= 60) strengths.push('Core skills align with the job requirements')
    else gaps.push('Core skills alignment is limited')

    if (breakdown.experience >= 50) strengths.push('Relevant action-driven experience is demonstrated')
    else gaps.push('Insufficient evidence of required experience depth')

    if (breakdown.education >= 40) strengths.push('Education appears relevant')
    else gaps.push('Education match is weak or not explicit')

    if (overallScore < 50) {
      issues.push({ category: 'skills', message: 'Low overlap in required skills', severity: 'high' })
    } else if (overallScore < 70) {
      issues.push({ category: 'experience', message: 'Partial experience match', severity: 'medium' })
    }

    const suggestedImprovements = [
      'Mirror the exact phrasing of required skills from the job description',
      'Add quantified achievements using action verbs (e.g., scaled, optimized)',
      'Make education and certifications explicit with full names and acronyms'
    ]

    const finished = performance.now()
    return {
      overallScore,
      breakdown,
      strengths,
      gaps,
      issues,
      suggestedImprovements,
      modelInfo: {
        provider: 'mock',
        latencyMs: Math.round(finished - started)
      }
    }
  }
}

export const matchService: MatchService = new MockMatchService()


