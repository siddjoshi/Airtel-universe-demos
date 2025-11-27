const express = require('express');
const recommendationController = require('../controllers/recommendationController');

const router = express.Router();

/**
 * @route GET /api/plans
 * @description Get all available plans
 */
router.get('/', recommendationController.getAllPlans);

/**
 * @route GET /api/plans/recommend
 * @description Get personalized plan recommendations based on location
 * @query {string} pinCode - 6-digit pin code (optional)
 * @query {number} lat - Latitude (optional, requires lng)
 * @query {number} lng - Longitude (optional, requires lat)
 */
router.get('/recommend', recommendationController.getRecommendations);

/**
 * @route GET /api/plans/network/:networkType
 * @description Get plans by network type (5g, 4g, boosters)
 * @param {string} networkType - Network type
 */
router.get('/network/:networkType', recommendationController.getPlansByNetwork);

/**
 * @route GET /api/plans/:planId
 * @description Get a specific plan by ID
 * @param {string} planId - Plan ID
 */
router.get('/:planId', recommendationController.getPlan);

module.exports = router;
