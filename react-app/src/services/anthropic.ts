// Placeholder for Anthropic integration: the browser should not call Anthropic directly.
// We'll add a minimal backend/proxy that holds the API key and exposes a POST /api/compare endpoint.

import type { ComparisonInput, ComparisonResult } from '../types/Comparison'

export async function compareWithAnthropic(_input: ComparisonInput): Promise<ComparisonResult> {
  // Implementation plan:
  // 1) Create a small Node/Express (or serverless) endpoint at /api/compare.
  // 2) The endpoint will:
  //    - Accept candidateText and jobDescriptionText
  //    - Call Anthropic Messages API with a robust prompt
  //    - Parse a strict JSON schema for ComparisonResult
  // 3) This client function will call the backend endpoint instead of Anthropic directly.
  throw new Error('Anthropic integration not yet implemented')
}


