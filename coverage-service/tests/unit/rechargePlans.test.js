const {
  getPlansByNetworkType,
  getPlanById,
  getRecommendedPlans,
  getAllPlans
} = require('../../src/models/rechargePlans');

describe('Recharge Plans Model', () => {
  describe('getAllPlans', () => {
    test('should return all plan categories', () => {
      const result = getAllPlans();
      expect(result).toHaveProperty('5g');
      expect(result).toHaveProperty('4g');
      expect(result).toHaveProperty('boosters');
    });

    test('should have plans in each category', () => {
      const result = getAllPlans();
      expect(result['5g'].length).toBeGreaterThan(0);
      expect(result['4g'].length).toBeGreaterThan(0);
      expect(result.boosters.length).toBeGreaterThan(0);
    });
  });

  describe('getPlansByNetworkType', () => {
    test('should return 5G plans', () => {
      const result = getPlansByNetworkType('5g');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      expect(result[0].networkType).toBe('5g');
    });

    test('should return 4G plans', () => {
      const result = getPlansByNetworkType('4g');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      expect(result[0].networkType).toBe('4g');
    });

    test('should return boosters', () => {
      const result = getPlansByNetworkType('boosters');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    test('should return empty array for invalid network type', () => {
      const result = getPlansByNetworkType('invalid');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });
  });

  describe('getPlanById', () => {
    test('should return plan for valid ID', () => {
      const result = getPlanById('5g-premium-999');
      expect(result).toBeDefined();
      expect(result.id).toBe('5g-premium-999');
      expect(result.price).toBe(999);
    });

    test('should return null for invalid ID', () => {
      const result = getPlanById('invalid-plan-id');
      expect(result).toBeNull();
    });

    test('should return correct plan structure', () => {
      const result = getPlanById('4g-basic-299');
      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('name');
      expect(result).toHaveProperty('price');
      expect(result).toHaveProperty('validity');
      expect(result).toHaveProperty('data');
      expect(result).toHaveProperty('calls');
      expect(result).toHaveProperty('networkType');
    });
  });

  describe('getRecommendedPlans', () => {
    test('should recommend 5G plans for 5G coverage', () => {
      const coverage = {
        '5g': { available: true, strength: 'excellent', speedMbps: 500 },
        '4g': { available: true, strength: 'excellent', speedMbps: 100 }
      };
      const result = getRecommendedPlans(coverage);
      
      expect(result.primary.length).toBeGreaterThan(0);
      expect(result.primary[0].networkType).toBe('5g');
      expect(result.alternative.length).toBeGreaterThan(0);
      expect(result.alternative[0].networkType).toBe('4g');
    });

    test('should recommend 4G plans when 5G not available', () => {
      const coverage = {
        '5g': { available: false, strength: null, speedMbps: null },
        '4g': { available: true, strength: 'good', speedMbps: 80 }
      };
      const result = getRecommendedPlans(coverage);
      
      expect(result.primary.length).toBeGreaterThan(0);
      expect(result.primary[0].networkType).toBe('4g');
      expect(result.alternative.length).toBe(0);
    });

    test('should include boosters in recommendations', () => {
      const coverage = {
        '5g': { available: true, strength: 'good', speedMbps: 300 },
        '4g': { available: true, strength: 'excellent', speedMbps: 100 }
      };
      const result = getRecommendedPlans(coverage);
      
      expect(result.boosters.length).toBeGreaterThan(0);
    });

    test('should filter plans based on coverage strength', () => {
      const coverage = {
        '5g': { available: true, strength: 'fair', speedMbps: 200 },
        '4g': { available: true, strength: 'fair', speedMbps: 60 }
      };
      const result = getRecommendedPlans(coverage);
      
      // All recommended plans should have 'fair' in their recommended array
      result.primary.forEach(plan => {
        expect(plan.recommended).toContain('fair');
      });
    });
  });
});
