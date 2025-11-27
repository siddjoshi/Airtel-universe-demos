const request = require('supertest');
const app = require('../../src/app');

describe('Plans API Integration Tests', () => {
  describe('GET /api/plans', () => {
    test('should return all plans', async () => {
      const response = await request(app).get('/api/plans');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data['5g']).toBeDefined();
      expect(response.body.data['4g']).toBeDefined();
      expect(response.body.data.boosters).toBeDefined();
    });
  });

  describe('GET /api/plans/recommend', () => {
    test('should return recommendations for 5G area', async () => {
      const response = await request(app)
        .get('/api/plans/recommend')
        .query({ pinCode: '110001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.location).toBeDefined();
      expect(response.body.data.coverage).toBeDefined();
      expect(response.body.data.recommendations.primary.length).toBeGreaterThan(0);
      expect(response.body.data.recommendations.primary[0].networkType).toBe('5g');
      expect(response.body.data.summary).toContain('5G coverage');
    });

    test('should return recommendations for 4G-only area', async () => {
      const response = await request(app)
        .get('/api/plans/recommend')
        .query({ pinCode: '600001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.recommendations.primary.length).toBeGreaterThan(0);
      expect(response.body.data.recommendations.primary[0].networkType).toBe('4g');
      expect(response.body.data.summary).toContain('4G coverage');
    });

    test('should return 400 for invalid location', async () => {
      const response = await request(app)
        .get('/api/plans/recommend')
        .query({ pinCode: '999999' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    test('should include boosters in recommendations', async () => {
      const response = await request(app)
        .get('/api/plans/recommend')
        .query({ pinCode: '110001' });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data.recommendations.boosters)).toBe(true);
    });

    test('should return recommendations using coordinates', async () => {
      const response = await request(app)
        .get('/api/plans/recommend')
        .query({ lat: 28.6315, lng: 77.2167 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.recommendations).toBeDefined();
    });
  });

  describe('GET /api/plans/network/:networkType', () => {
    test('should return 5G plans', async () => {
      const response = await request(app).get('/api/plans/network/5g');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data[0].networkType).toBe('5g');
    });

    test('should return 4G plans', async () => {
      const response = await request(app).get('/api/plans/network/4g');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data[0].networkType).toBe('4g');
    });

    test('should return boosters', async () => {
      const response = await request(app).get('/api/plans/network/boosters');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('should return 400 for invalid network type', async () => {
      const response = await request(app).get('/api/plans/network/invalid');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.code).toBe('INVALID_NETWORK_TYPE');
    });
  });

  describe('GET /api/plans/:planId', () => {
    test('should return specific plan', async () => {
      const response = await request(app).get('/api/plans/5g-premium-999');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe('5g-premium-999');
      expect(response.body.data.price).toBe(999);
    });

    test('should return 404 for unknown plan', async () => {
      const response = await request(app).get('/api/plans/unknown-plan');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.code).toBe('PLAN_NOT_FOUND');
    });
  });
});
