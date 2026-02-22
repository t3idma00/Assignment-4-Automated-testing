import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getRandomDogImage } from '../services/dogService'

describe('dogService tests', () => {

  beforeEach(() => {
    vi.resetAllMocks()
  })

  // Test 1 - Positive test
  it('should return imageUrl and success when fetch works', async () => {
    const mockDogApiData = {
      message: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
      status: 'success'
    }

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockDogApiData
    })

    const result = await getRandomDogImage()

    expect(result.imageUrl).toBe(mockDogApiData.message)
    expect(result.status).toBe('success')
    expect(fetch).toHaveBeenCalledOnce()
  })

  // Test 2 - Negative test
  it('should throw an error when fetch fails', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    })

    await expect(getRandomDogImage()).rejects.toThrow('Failed to fetch dog image')
  })

})