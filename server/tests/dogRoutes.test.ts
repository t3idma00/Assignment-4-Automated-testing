import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import dogRoutes from '../routes/dogRoutes';
import * as dogController from '../controllers/dogController';

vi.mock('../controllers/dogController');

const mockDogImage =
  'https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg';

const app = express();
app.use(express.json());
app.use('/api/dogs', dogRoutes);

describe('dogRoutes', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });


  //test 4 positive

  it('returns 200 and correct dog image data', async () => {

    vi.mocked(dogController.getDogImage)
      .mockImplementation(async (_req, res) => {
        res.json({
          success: true,
          data: { imageUrl: mockDogImage, status: 'success' }
        });
      });

    const response = await request(app)
      .get('/api/dogs/random');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.imageUrl).toBe(mockDogImage);
  });

});


  // Test 5  Negative (500 error from controller)
  
  it("GET /api/dogs/random should return 500 when controller fails", async () => {

    vi.mocked(dogController.getDogImage)
      .mockImplementation(async (req: any, res: any) => {
        res.status(500).json({
          success: false,
          error: "Failed to fetch dog image: Network error"
        });
      });

    const response = await request(app)
      .get("/api/dogs/random");

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.error)
      .toBe("Failed to fetch dog image: Network error");
  });