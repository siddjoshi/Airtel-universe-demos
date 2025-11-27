const coverageService = require('../../src/services/coverageService');

describe('Coverage Service', () => {
  describe('getCoverage', () => {
    test('should return coverage for valid pin code', () => {
      const result = coverageService.getCoverage({ pinCode: '110001' });
      expect(result.success).toBe(true);
      expect(result.data.pinCode).toBe('110001');
      expect(result.data.coverage).toBeDefined();
    });

    test('should return coverage for valid coordinates', () => {
      const result = coverageService.getCoverage({ lat: 28.6315, lng: 77.2167 });
      expect(result.success).toBe(true);
      expect(result.data.coverage).toBeDefined();
    });

    test('should return error for invalid pin code format', () => {
      const result = coverageService.getCoverage({ pinCode: '123' });
      expect(result.success).toBe(false);
      expect(result.code).toBe('INVALID_PIN_CODE');
    });

    test('should return error for invalid coordinates', () => {
      const result = coverageService.getCoverage({ lat: 200, lng: 77.2167 });
      expect(result.success).toBe(false);
      expect(result.code).toBe('INVALID_COORDINATES');
    });

    test('should return error when no location provided', () => {
      const result = coverageService.getCoverage({});
      expect(result.success).toBe(false);
      expect(result.code).toBe('MISSING_LOCATION');
    });

    test('should return error for unknown location', () => {
      const result = coverageService.getCoverage({ pinCode: '999999' });
      expect(result.success).toBe(false);
      expect(result.code).toBe('COVERAGE_NOT_FOUND');
    });
  });

  describe('check5GAvailability', () => {
    test('should return 5G available for supported location', () => {
      const result = coverageService.check5GAvailability({ pinCode: '110001' });
      expect(result.success).toBe(true);
      expect(result.data['5g'].available).toBe(true);
      expect(result.data['5g'].message).toContain('5G is available');
    });

    test('should return 5G not available for unsupported location', () => {
      const result = coverageService.check5GAvailability({ pinCode: '600001' });
      expect(result.success).toBe(true);
      expect(result.data['5g'].available).toBe(false);
      expect(result.data['5g'].message).toContain('5G is not yet available');
    });
  });

  describe('check4GAvailability', () => {
    test('should return 4G available for supported location', () => {
      const result = coverageService.check4GAvailability({ pinCode: '110001' });
      expect(result.success).toBe(true);
      expect(result.data['4g'].available).toBe(true);
      expect(result.data['4g'].message).toContain('4G is available');
    });
  });

  describe('getSupportedLocations', () => {
    test('should return list of supported pin codes', () => {
      const result = coverageService.getSupportedLocations();
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data.pinCodes)).toBe(true);
      expect(result.data.pinCodes.length).toBeGreaterThan(0);
    });
  });

  describe('isValidPinCode', () => {
    test('should validate correct pin code', () => {
      expect(coverageService.isValidPinCode('110001')).toBe(true);
    });

    test('should reject short pin code', () => {
      expect(coverageService.isValidPinCode('12345')).toBe(false);
    });

    test('should reject non-numeric pin code', () => {
      expect(coverageService.isValidPinCode('abcdef')).toBe(false);
    });
  });

  describe('isValidCoordinates', () => {
    test('should validate correct coordinates', () => {
      expect(coverageService.isValidCoordinates(28.6315, 77.2167)).toBe(true);
    });

    test('should reject out of range latitude', () => {
      expect(coverageService.isValidCoordinates(100, 77.2167)).toBe(false);
    });

    test('should reject out of range longitude', () => {
      expect(coverageService.isValidCoordinates(28.6315, 200)).toBe(false);
    });

    test('should reject non-numeric values', () => {
      expect(coverageService.isValidCoordinates('28.6315', 77.2167)).toBe(false);
    });
  });
});
