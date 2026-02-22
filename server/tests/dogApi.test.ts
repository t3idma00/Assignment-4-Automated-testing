import { describe, test, expect, vi } from 'vitest'
import request from 'supertest'
import express from 'express'
import dogRoutes from '../routes/dogRoutes'
import * as dogService from '../services/dogService'

describe('Dog API', () => {

  const app = express()
  app.use(express.json())
  app.use('/api/dogs', dogRoutes)

  test('GET /api/dogs/random returns a dog image', async () => {

    // fake service response
    vi.spyOn(dogService, 'getRandomDogImage').mockResolvedValue({
      imageUrl: 'https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg',
      status: 'success'
    })

    const res = await request(app).get('/api/dogs/random')

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.imageUrl).toBeDefined()
  })
})