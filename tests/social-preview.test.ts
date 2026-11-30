import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('social sharing preview', () => {
  it('provides an absolute Open Graph image URL and a matching PNG', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    const document = new DOMParser().parseFromString(html, 'text/html')
    const meta = (selector: string) => document.querySelector(selector)?.getAttribute('content')

    expect(meta('meta[property="og:title"]')).toBe('BBQueJuego')
    expect(meta('meta[property="og:type"]')).toBe('website')
    expect(meta('meta[property="og:image"]')).toBe('https://www.bbquejuego.es/social-preview.png')
    expect(meta('meta[name="twitter:image"]')).toBe(meta('meta[property="og:image"]'))

    const image = readFileSync(resolve(process.cwd(), 'public', 'social-preview.png'))
    expect(image.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
    expect(image.readUInt32BE(16)).toBe(1200)
    expect(image.readUInt32BE(20)).toBe(630)
  })
})
