const {
  getCoverageByCoordinates,
  getCoverageByPinCode,
  getAllPinCodes,
  calculateDistance
} = require('../../src/models/coverageData');

describe('Coverage Data Model', () => {
  describe('getCoverageByPinCode', () => {
    test('should return coverage data for valid pin code', () => {
      const result = getCoverageByPinCode('110001');
      expect(result).toBeDefined();
      expect(result.pinCode).toBe('110001');
      expect(result.location).toBe('Connaught Place, New Delhi');
      expect(result.coverage['5g'].available).toBe(true);
      expect(result.coverage['4g'].available).toBe(true);
    });

    test('should return null for unknown pin code', () => {
      const result = getCoverageByPinCode('999999');
      expect(result).toBeNull();
    });

    test('should return correct 5G data structure', () => {
      const result = getCoverageByPinCode('110001');
      expect(result.coverage['5g']).toHaveProperty('available');
      expect(result.coverage['5g']).toHaveProperty('strength');
      expect(result.coverage['5g']).toHaveProperty('speedMbps');
    });

    test('should return correct 4G data structure', () => {
      const result = getCoverageByPinCode('110001');
      expect(result.coverage['4g']).toHaveProperty('available');
      expect(result.coverage['4g']).toHaveProperty('strength');
      expect(result.coverage['4g']).toHaveProperty('speedMbps');
    });
  });

  describe('getCoverageByCoordinates', () => {
    test('should return coverage data for coordinates near known location', () => {
      // Coordinates near Connaught Place, New Delhi
      const result = getCoverageByCoordinates(28.6315, 77.2167);
      expect(result).toBeDefined();
      expect(result.pinCode).toBe('110001');
    });

    test('should return null for coordinates far from any known location', () => {
      // Coordinates in the middle of the ocean
      const result = getCoverageByCoordinates(0, 0);
      expect(result).toBeNull();
    });

    test('should include distance in result', () => {
      const result = getCoverageByCoordinates(28.6315, 77.2167);
      expect(result).toHaveProperty('distanceKm');
      expect(typeof result.distanceKm).toBe('number');
    });
  });

  describe('getAllPinCodes', () => {
    test('should return array of pin codes', () => {
      const result = getAllPinCodes();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    test('should include known pin codes', () => {
      const result = getAllPinCodes();
      expect(result).toContain('110001');
      expect(result).toContain('400001');
      expect(result).toContain('560001');
    });
  });

  describe('calculateDistance', () => {
    test('should return 0 for same coordinates', () => {
      const result = calculateDistance(28.6315, 77.2167, 28.6315, 77.2167);
      expect(result).toBe(0);
    });

    test('should calculate distance correctly', () => {
      // Delhi to Mumbai is approximately 1150 km
      const result = calculateDistance(28.6315, 77.2167, 18.9328, 72.8353);
      expect(result).toBeGreaterThan(1100);
      expect(result).toBeLessThan(1200);
    });
  });
});
