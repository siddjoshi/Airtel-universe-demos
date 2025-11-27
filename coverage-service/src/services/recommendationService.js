const {
  getRecommendedPlans,
  getAllPlans,
  getPlanById,
  getPlansByNetworkType
} = require('../models/rechargePlans');
const coverageService = require('./coverageService');

/**
 * Recommendation Service
 * Handles business logic for plan recommendations based on coverage
 */
class RecommendationService {
  /**
   * Get personalized plan recommendations based on location
   * @param {Object} params - Location parameters
   * @param {string} params.pinCode - 6-digit pin code
   * @param {number} params.lat - Latitude
   * @param {number} params.lng - Longitude
   * @returns {Object} Recommended plans
   */
  getRecommendations(params) {
    const coverageResult = coverageService.getCoverage(params);

    if (!coverageResult.success) {
      return coverageResult;
    }

    const coverage = coverageResult.data.coverage;
    const recommendations = getRecommendedPlans(coverage);

    return {
      success: true,
      data: {
        location: {
          name: coverageResult.data.location,
          pinCode: coverageResult.data.pinCode,
          coordinates: coverageResult.data.coordinates
        },
        coverage: {
          '5g': coverage['5g'],
          '4g': coverage['4g']
        },
        recommendations: {
          primary: recommendations.primary,
          alternative: recommendations.alternative,
          boosters: recommendations.boosters
        },
        summary: this.generateSummary(coverage, recommendations)
      }
    };
  }

  /**
   * Get all available plans
   * @returns {Object} All plans organized by category
   */
  getAllPlans() {
    return {
      success: true,
      data: getAllPlans()
    };
  }

  /**
   * Get a specific plan by ID
   * @param {string} planId - Plan ID
   * @returns {Object} Plan details
   */
  getPlan(planId) {
    const plan = getPlanById(planId);

    if (!plan) {
      return {
        success: false,
        error: 'Plan not found.',
        code: 'PLAN_NOT_FOUND'
      };
    }

    return {
      success: true,
      data: plan
    };
  }

  /**
   * Get plans by network type
   * @param {string} networkType - '5g', '4g', or 'boosters'
   * @returns {Object} Plans for the network type
   */
  getPlansByNetwork(networkType) {
    const validTypes = ['5g', '4g', 'boosters'];

    if (!validTypes.includes(networkType)) {
      return {
        success: false,
        error: 'Invalid network type. Must be one of: 5g, 4g, boosters',
        code: 'INVALID_NETWORK_TYPE'
      };
    }

    return {
      success: true,
      data: getPlansByNetworkType(networkType)
    };
  }

  /**
   * Generate recommendation summary
   * @param {Object} coverage - Coverage data
   * @param {Object} recommendations - Recommended plans
   * @returns {string} Summary message
   */
  generateSummary(coverage, recommendations) {
    const has5g = coverage['5g'] && coverage['5g'].available;
    const has4g = coverage['4g'] && coverage['4g'].available;

    if (has5g && has4g) {
      const strength = coverage['5g'].strength;
      return `Great news! Your location has ${strength} 5G coverage. We recommend our 5G plans to enjoy speeds up to ${coverage['5g'].speedMbps} Mbps. ${recommendations.primary.length} plans are perfect for you.`;
    } else if (has4g) {
      const strength = coverage['4g'].strength;
      return `Your location has ${strength} 4G coverage with speeds up to ${coverage['4g'].speedMbps} Mbps. We have ${recommendations.primary.length} great 4G plans for you. 5G is coming soon to your area!`;
    }

    return 'Please check our available plans and coverage areas.';
  }
}

module.exports = new RecommendationService();
