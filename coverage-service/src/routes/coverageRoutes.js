const express = require('express');
const coverageController = require('../controllers/coverageController');

const router = express.Router();

/**
 * @route GET /api/coverage
 * @description Get full coverage information for a location
 * @query {string} pinCode - 6-digit pin code (optional)
 * @query {number} lat - Latitude (optional, requires lng)
 * @query {number} lng - Longitude (optional, requires lat)
 */
router.get('/', coverageController.getCoverage);

/**
 * @route GET /api/coverage/5g
 * @description Check 5G availability for a location
 * @query {string} pinCode - 6-digit pin code (optional)
 * @query {number} lat - Latitude (optional, requires lng)
 * @query {number} lng - Longitude (optional, requires lat)
 */
router.get('/5g', coverageController.check5GAvailability);

/**
 * @route GET /api/coverage/4g
 * @description Check 4G availability for a location
 * @query {string} pinCode - 6-digit pin code (optional)
 * @query {number} lat - Latitude (optional, requires lng)
 * @query {number} lng - Longitude (optional, requires lat)
 */
router.get('/4g', coverageController.check4GAvailability);

/**
 * @route GET /api/coverage/locations
 * @description Get list of supported locations
 */
router.get('/locations', coverageController.getSupportedLocations);

module.exports = router;
