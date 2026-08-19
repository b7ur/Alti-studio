import type { AnonymizationMap, AnonymizationResult } from './types'

export class AnonymizationEngine {
  private emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g
  private phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g
  private ipRegex = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g

  public anonymizeFast(text: string): AnonymizationResult {
    const map: AnonymizationMap = {}
    let counter = 1

    let anonymizedText = text.replace(this.emailRegex, (match) => {
      const token = `<EMAIL_${counter++}>`
      map[token] = match
      return token
    })

    counter = 1
    anonymizedText = anonymizedText.replace(this.phoneRegex, (match) => {
      const token = `<PHONE_${counter++}>`
      map[token] = match
      return token
    })

    counter = 1
    anonymizedText = anonymizedText.replace(this.ipRegex, (match) => {
      const token = `<IP_${counter++}>`
      map[token] = match
      return token
    })

    return { anonymizedText, map }
  }

  public deanonymize(text: string, map: AnonymizationMap): string {
    let result = text
    for (const [token, originalValue] of Object.entries(map)) {
      result = result.replaceAll(token, originalValue)
    }
    return result
  }
}

export const anonymizationEngine = new AnonymizationEngine()
