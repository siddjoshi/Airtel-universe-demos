const request = require('supertest');
const app = require('../../src/app');

describe('API General Integration Tests', () => {
  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('healthy');
      expect(response.body.service).toBe('Airtel Coverage Service');
      expect(response.body.version).toBe('1.0.0');
      expect(response.body.timestamp).toBeDefined();
    });
  });

  describe('GET /api', () => {
    test('should return API documentation', async () => {
      const response = await request(app).get('/api');

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Airtel 5G/4G Coverage Service API');
      expect(response.body.version).toBe('1.0.0');
      expect(response.body.endpoints).toBeDefined();
      expect(response.body.endpoints.coverage).toBeDefined();
      expect(response.body.endpoints.plans).toBeDefined();
      expect(response.body.queryParameters).toBeDefined();
      expect(response.body.examples).toBeDefined();
    });
  });

  describe('404 handling', () => {
    test('should return 404 for unknown endpoints', async () => {
      const response = await request(app).get('/unknown-endpoint');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.code).toBe('NOT_FOUND');
    });
  });
});
