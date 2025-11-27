const recommendationService = require('../../src/services/recommendationService');

describe('Recommendation Service', () => {
  describe('getRecommendations', () => {
    test('should return recommendations for valid pin code', () => {
      const result = recommendationService.getRecommendations({ pinCode: '110001' });
      expect(result.success).toBe(true);
      expect(result.data.location).toBeDefined();
      expect(result.data.coverage).toBeDefined();
      expect(result.data.recommendations).toBeDefined();
      expect(result.data.summary).toBeDefined();
    });

    test('should return 5G plans as primary for 5G area', () => {
      const result = recommendationService.getRecommendations({ pinCode: '110001' });
      expect(result.success).toBe(true);
      expect(result.data.recommendations.primary.length).toBeGreaterThan(0);
      expect(result.data.recommendations.primary[0].networkType).toBe('5g');
    });

    test('should return 4G plans as primary for non-5G area', () => {
      const result = recommendationService.getRecommendations({ pinCode: '600001' });
      expect(result.success).toBe(true);
      expect(result.data.recommendations.primary.length).toBeGreaterThan(0);
      expect(result.data.recommendations.primary[0].networkType).toBe('4g');
    });

    test('should return 4G plans as alternative for 5G area', () => {
      const result = recommendationService.getRecommendations({ pinCode: '110001' });
      expect(result.success).toBe(true);
      expect(result.data.recommendations.alternative.length).toBeGreaterThan(0);
      expect(result.data.recommendations.alternative[0].networkType).toBe('4g');
    });

    test('should return error for invalid location', () => {
      const result = recommendationService.getRecommendations({ pinCode: '999999' });
      expect(result.success).toBe(false);
    });

    test('should include coverage information in response', () => {
      const result = recommendationService.getRecommendations({ pinCode: '110001' });
      expect(result.data.coverage['5g']).toBeDefined();
      expect(result.data.coverage['4g']).toBeDefined();
    });

    test('should include boosters in recommendations', () => {
      const result = recommendationService.getRecommendations({ pinCode: '110001' });
      expect(Array.isArray(result.data.recommendations.boosters)).toBe(true);
    });
  });

  describe('getAllPlans', () => {
    test('should return all plans', () => {
      const result = recommendationService.getAllPlans();
      expect(result.success).toBe(true);
      expect(result.data['5g']).toBeDefined();
      expect(result.data['4g']).toBeDefined();
      expect(result.data.boosters).toBeDefined();
    });
  });

  describe('getPlan', () => {
    test('should return plan for valid ID', () => {
      const result = recommendationService.getPlan('5g-premium-999');
      expect(result.success).toBe(true);
      expect(result.data.id).toBe('5g-premium-999');
    });

    test('should return error for invalid ID', () => {
      const result = recommendationService.getPlan('invalid-id');
      expect(result.success).toBe(false);
      expect(result.code).toBe('PLAN_NOT_FOUND');
    });
  });

  describe('getPlansByNetwork', () => {
    test('should return 5G plans', () => {
      const result = recommendationService.getPlansByNetwork('5g');
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
      expect(result.data[0].networkType).toBe('5g');
    });

    test('should return 4G plans', () => {
      const result = recommendationService.getPlansByNetwork('4g');
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
      expect(result.data[0].networkType).toBe('4g');
    });

    test('should return error for invalid network type', () => {
      const result = recommendationService.getPlansByNetwork('invalid');
      expect(result.success).toBe(false);
      expect(result.code).toBe('INVALID_NETWORK_TYPE');
    });
  });

  describe('generateSummary', () => {
    test('should generate 5G summary for 5G coverage', () => {
      const coverage = {
        '5g': { available: true, strength: 'excellent', speedMbps: 500 },
        '4g': { available: true, strength: 'excellent', speedMbps: 100 }
      };
      const recommendations = { primary: [1, 2, 3], alternative: [] };
      const summary = recommendationService.generateSummary(coverage, recommendations);
      expect(summary).toContain('5G coverage');
      expect(summary).toContain('500 Mbps');
    });

    test('should generate 4G summary when no 5G coverage', () => {
      const coverage = {
        '5g': { available: false, strength: null, speedMbps: null },
        '4g': { available: true, strength: 'good', speedMbps: 80 }
      };
      const recommendations = { primary: [1, 2], alternative: [] };
      const summary = recommendationService.generateSummary(coverage, recommendations);
      expect(summary).toContain('4G coverage');
      expect(summary).toContain('5G is coming soon');
    });
  });
});
