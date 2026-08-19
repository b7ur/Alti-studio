export type AnonymizationMap = Record<string, string>

export interface AnonymizationResult {
  anonymizedText: string
  map: AnonymizationMap
}
