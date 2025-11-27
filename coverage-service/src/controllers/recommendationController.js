const recommendationService = require('../services/recommendationService');

/**
 * Recommendation Controller
 * Handles HTTP requests for plan recommendation operations
 */
class RecommendationController {
  /**
   * Get personalized plan recommendations based on location
   * GET /api/plans/recommend
   * Query params: pinCode, lat, lng
   */
  getRecommendations(req, res) {
    const { pinCode, lat, lng } = req.query;

    const params = {
      pinCode,
      lat: lat ? parseFloat(lat) : undefined,
      lng: lng ? parseFloat(lng) : undefined
    };

    const result = recommendationService.getRecommendations(params);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.json(result);
  }

  /**
   * Get all available plans
   * GET /api/plans
   */
  getAllPlans(req, res) {
    const result = recommendationService.getAllPlans();
    return res.json(result);
  }

  /**
   * Get a specific plan by ID
   * GET /api/plans/:planId
   */
  getPlan(req, res) {
    const { planId } = req.params;
    const result = recommendationService.getPlan(planId);

    if (!result.success) {
      return res.status(404).json(result);
    }

    return res.json(result);
  }

  /**
   * Get plans by network type
   * GET /api/plans/network/:networkType
   */
  getPlansByNetwork(req, res) {
    const { networkType } = req.params;
    const result = recommendationService.getPlansByNetwork(networkType);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.json(result);
  }
}

module.exports = new RecommendationController();
