const {
  getCoverageByCoordinates,
  getCoverageByPinCode,
  getAllPinCodes
} = require('../models/coverageData');

/**
 * Coverage Service
 * Handles business logic for coverage-related operations
 */
class CoverageService {
  /**
   * Get coverage information by location
   * @param {Object} params - Location parameters
   * @param {string} params.pinCode - 6-digit pin code
   * @param {number} params.lat - Latitude
   * @param {number} params.lng - Longitude
   * @param {string} params.address - Address string (for future geocoding)
   * @returns {Object} Coverage information
   */
  getCoverage(params) {
    const { pinCode, lat, lng } = params;

    let coverageResult = null;

    // Try pin code first
    if (pinCode) {
      if (!this.isValidPinCode(pinCode)) {
        return {
          success: false,
          error: 'Invalid pin code format. Please provide a 6-digit pin code.',
          code: 'INVALID_PIN_CODE'
        };
      }
      coverageResult = getCoverageByPinCode(pinCode);
    }
    // Try coordinates
    else if (lat !== undefined && lng !== undefined) {
      if (!this.isValidCoordinates(lat, lng)) {
        return {
          success: false,
          error: 'Invalid coordinates. Latitude must be between -90 and 90, longitude between -180 and 180.',
          code: 'INVALID_COORDINATES'
        };
      }
      coverageResult = getCoverageByCoordinates(lat, lng);
    } else {
      return {
        success: false,
        error: 'Please provide either a pin code or coordinates (lat/lng).',
        code: 'MISSING_LOCATION'
      };
    }

    if (!coverageResult) {
      return {
        success: false,
        error: 'No coverage data found for the specified location.',
        code: 'COVERAGE_NOT_FOUND'
      };
    }

    return {
      success: true,
      data: coverageResult
    };
  }

  /**
   * Check 5G availability for a location
   * @param {Object} params - Location parameters
   * @returns {Object} 5G availability status
   */
  check5GAvailability(params) {
    const coverageResult = this.getCoverage(params);

    if (!coverageResult.success) {
      return coverageResult;
    }

    const coverage = coverageResult.data.coverage['5g'];
    return {
      success: true,
      data: {
        location: coverageResult.data.location,
        pinCode: coverageResult.data.pinCode,
        '5g': {
          available: coverage.available,
          strength: coverage.strength,
          speedMbps: coverage.speedMbps,
          message: coverage.available
            ? `5G is available in ${coverageResult.data.location} with ${coverage.strength} signal strength.`
            : `5G is not yet available in ${coverageResult.data.location}. 4G coverage is available.`
        }
      }
    };
  }

  /**
   * Check 4G availability for a location
   * @param {Object} params - Location parameters
   * @returns {Object} 4G availability status
   */
  check4GAvailability(params) {
    const coverageResult = this.getCoverage(params);

    if (!coverageResult.success) {
      return coverageResult;
    }

    const coverage = coverageResult.data.coverage['4g'];
    return {
      success: true,
      data: {
        location: coverageResult.data.location,
        pinCode: coverageResult.data.pinCode,
        '4g': {
          available: coverage.available,
          strength: coverage.strength,
          speedMbps: coverage.speedMbps,
          message: coverage.available
            ? `4G is available in ${coverageResult.data.location} with ${coverage.strength} signal strength.`
            : `4G coverage information is not available for ${coverageResult.data.location}.`
        }
      }
    };
  }

  /**
   * Get list of all supported pin codes
   * @returns {Object} List of supported pin codes
   */
  getSupportedLocations() {
    return {
      success: true,
      data: {
        pinCodes: getAllPinCodes(),
        message: 'These are the pin codes with available coverage data.'
      }
    };
  }

  /**
   * Validate pin code format
   * @param {string} pinCode - Pin code to validate
   * @returns {boolean} Is valid
   */
  isValidPinCode(pinCode) {
    return /^\d{6}$/.test(pinCode);
  }

  /**
   * Validate coordinates
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   * @returns {boolean} Are valid
   */
  isValidCoordinates(lat, lng) {
    return (
      typeof lat === 'number' &&
      typeof lng === 'number' &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    );
  }
}

module.exports = new CoverageService();
