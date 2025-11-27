const coverageService = require('../services/coverageService');

/**
 * Coverage Controller
 * Handles HTTP requests for coverage-related operations
 */
class CoverageController {
  /**
   * Get coverage information
   * GET /api/coverage
   * Query params: pinCode, lat, lng
   */
  getCoverage(req, res) {
    const { pinCode, lat, lng } = req.query;

    const params = {
      pinCode,
      lat: lat ? parseFloat(lat) : undefined,
      lng: lng ? parseFloat(lng) : undefined
    };

    const result = coverageService.getCoverage(params);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.json(result);
  }

  /**
   * Check 5G availability
   * GET /api/coverage/5g
   * Query params: pinCode, lat, lng
   */
  check5GAvailability(req, res) {
    const { pinCode, lat, lng } = req.query;

    const params = {
      pinCode,
      lat: lat ? parseFloat(lat) : undefined,
      lng: lng ? parseFloat(lng) : undefined
    };

    const result = coverageService.check5GAvailability(params);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.json(result);
  }

  /**
   * Check 4G availability
   * GET /api/coverage/4g
   * Query params: pinCode, lat, lng
   */
  check4GAvailability(req, res) {
    const { pinCode, lat, lng } = req.query;

    const params = {
      pinCode,
      lat: lat ? parseFloat(lat) : undefined,
      lng: lng ? parseFloat(lng) : undefined
    };

    const result = coverageService.check4GAvailability(params);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.json(result);
  }

  /**
   * Get supported locations
   * GET /api/coverage/locations
   */
  getSupportedLocations(req, res) {
    const result = coverageService.getSupportedLocations();
    return res.json(result);
  }
}

module.exports = new CoverageController();
