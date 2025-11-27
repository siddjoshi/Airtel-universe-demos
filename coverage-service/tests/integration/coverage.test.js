const request = require('supertest');
const app = require('../../src/app');

describe('Coverage API Integration Tests', () => {
  describe('GET /api/coverage', () => {
    test('should return coverage for valid pin code', async () => {
      const response = await request(app)
        .get('/api/coverage')
        .query({ pinCode: '110001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.pinCode).toBe('110001');
      expect(response.body.data.coverage['5g']).toBeDefined();
      expect(response.body.data.coverage['4g']).toBeDefined();
    });

    test('should return coverage for valid coordinates', async () => {
      const response = await request(app)
        .get('/api/coverage')
        .query({ lat: 28.6315, lng: 77.2167 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.coverage).toBeDefined();
    });

    test('should return 400 for invalid pin code', async () => {
      const response = await request(app)
        .get('/api/coverage')
        .query({ pinCode: '123' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.code).toBe('INVALID_PIN_CODE');
    });

    test('should return 400 when no location provided', async () => {
      const response = await request(app).get('/api/coverage');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.code).toBe('MISSING_LOCATION');
    });

    test('should return 400 for unknown location', async () => {
      const response = await request(app)
        .get('/api/coverage')
        .query({ pinCode: '999999' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.code).toBe('COVERAGE_NOT_FOUND');
    });
  });

  describe('GET /api/coverage/5g', () => {
    test('should return 5G availability for supported location', async () => {
      const response = await request(app)
        .get('/api/coverage/5g')
        .query({ pinCode: '110001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data['5g'].available).toBe(true);
      expect(response.body.data['5g'].message).toContain('5G is available');
    });

    test('should return 5G not available for unsupported location', async () => {
      const response = await request(app)
        .get('/api/coverage/5g')
        .query({ pinCode: '600001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data['5g'].available).toBe(false);
    });
  });

  describe('GET /api/coverage/4g', () => {
    test('should return 4G availability', async () => {
      const response = await request(app)
        .get('/api/coverage/4g')
        .query({ pinCode: '110001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data['4g'].available).toBe(true);
    });
  });

  describe('GET /api/coverage/locations', () => {
    test('should return list of supported locations', async () => {
      const response = await request(app).get('/api/coverage/locations');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data.pinCodes)).toBe(true);
      expect(response.body.data.pinCodes).toContain('110001');
    });
  });
});
