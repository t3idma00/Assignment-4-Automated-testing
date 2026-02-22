
import { describe, it, expect, vi } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import * as dogService from '../services/dogService'

describe('dogController tests', () => {

  // TEST 3 - Positive test for dogController
  it('should return success true with mocked dog data from service', async () => {

    const mockDogData = {
      imageUrl: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
      status: 'success'
    }

    // Returning fake data
    vi.spyOn(dogService, 'getRandomDogImage').mockResolvedValue(mockDogData)

    const mockReq = {} as any
    const mockRes = {
      json: vi.fn(),
      status: vi.fn().mockReturnThis()
    } as any

    await getDogImage(mockReq, mockRes)

    expect(mockRes.json).toHaveBeenCalledWith({
      success: true,
      data: mockDogData
    })
  })

})