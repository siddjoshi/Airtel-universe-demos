/**
 * Mock coverage data for different locations
 * In production, this would be replaced with a real database
 */
const coverageData = {
  // Coverage by pin code
  pinCodes: {
    '110001': {
      pinCode: '110001',
      location: 'Connaught Place, New Delhi',
      coordinates: { lat: 28.6315, lng: 77.2167 },
      coverage: {
        '5g': { available: true, strength: 'excellent', speedMbps: 500 },
        '4g': { available: true, strength: 'excellent', speedMbps: 100 }
      }
    },
    '110002': {
      pinCode: '110002',
      location: 'Darya Ganj, New Delhi',
      coordinates: { lat: 28.6516, lng: 77.2419 },
      coverage: {
        '5g': { available: true, strength: 'good', speedMbps: 300 },
        '4g': { available: true, strength: 'excellent', speedMbps: 100 }
      }
    },
    '400001': {
      pinCode: '400001',
      location: 'Fort, Mumbai',
      coordinates: { lat: 18.9328, lng: 72.8353 },
      coverage: {
        '5g': { available: true, strength: 'excellent', speedMbps: 550 },
        '4g': { available: true, strength: 'excellent', speedMbps: 120 }
      }
    },
    '560001': {
      pinCode: '560001',
      location: 'MG Road, Bangalore',
      coordinates: { lat: 12.9767, lng: 77.5713 },
      coverage: {
        '5g': { available: true, strength: 'good', speedMbps: 350 },
        '4g': { available: true, strength: 'excellent', speedMbps: 110 }
      }
    },
    '600001': {
      pinCode: '600001',
      location: 'George Town, Chennai',
      coordinates: { lat: 13.0878, lng: 80.2785 },
      coverage: {
        '5g': { available: false, strength: null, speedMbps: null },
        '4g': { available: true, strength: 'excellent', speedMbps: 100 }
      }
    },
    '700001': {
      pinCode: '700001',
      location: 'BBD Bagh, Kolkata',
      coordinates: { lat: 22.5726, lng: 88.3639 },
      coverage: {
        '5g': { available: false, strength: null, speedMbps: null },
        '4g': { available: true, strength: 'good', speedMbps: 80 }
      }
    },
    '380001': {
      pinCode: '380001',
      location: 'Lal Darwaja, Ahmedabad',
      coordinates: { lat: 23.0247, lng: 72.5791 },
      coverage: {
        '5g': { available: true, strength: 'fair', speedMbps: 200 },
        '4g': { available: true, strength: 'good', speedMbps: 90 }
      }
    },
    '411001': {
      pinCode: '411001',
      location: 'Shivaji Nagar, Pune',
      coordinates: { lat: 18.5350, lng: 73.8483 },
      coverage: {
        '5g': { available: true, strength: 'good', speedMbps: 320 },
        '4g': { available: true, strength: 'excellent', speedMbps: 105 }
      }
    },
    '500001': {
      pinCode: '500001',
      location: 'Secunderabad, Hyderabad',
      coordinates: { lat: 17.4399, lng: 78.4983 },
      coverage: {
        '5g': { available: true, strength: 'excellent', speedMbps: 480 },
        '4g': { available: true, strength: 'excellent', speedMbps: 115 }
      }
    },
    '141001': {
      pinCode: '141001',
      location: 'Civil Lines, Ludhiana',
      coordinates: { lat: 30.9123, lng: 75.8573 },
      coverage: {
        '5g': { available: false, strength: null, speedMbps: null },
        '4g': { available: true, strength: 'fair', speedMbps: 60 }
      }
    }
  }
};

/**
 * Calculate coverage from coordinates using distance-based lookup
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Object|null} Coverage data for the location
 */
function getCoverageByCoordinates(lat, lng) {
  // Find nearest pin code based on coordinates
  let nearestLocation = null;
  let minDistance = Infinity;

  for (const [pinCode, data] of Object.entries(coverageData.pinCodes)) {
    const distance = calculateDistance(
      lat,
      lng,
      data.coordinates.lat,
      data.coordinates.lng
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearestLocation = data;
    }
  }

  // Return coverage if within reasonable range (50km)
  if (nearestLocation && minDistance <= 50) {
    return {
      ...nearestLocation,
      distanceKm: Math.round(minDistance * 10) / 10
    };
  }

  return null;
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - First latitude
 * @param {number} lng1 - First longitude
 * @param {number} lat2 - Second latitude
 * @param {number} lng2 - Second longitude
 * @returns {number} Distance in kilometers
 */
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * Get coverage by pin code
 * @param {string} pinCode - 6-digit Indian pin code
 * @returns {Object|null} Coverage data for the pin code
 */
function getCoverageByPinCode(pinCode) {
  return coverageData.pinCodes[pinCode] || null;
}

/**
 * Get all available pin codes
 * @returns {string[]} Array of pin codes
 */
function getAllPinCodes() {
  return Object.keys(coverageData.pinCodes);
}

module.exports = {
  coverageData,
  getCoverageByCoordinates,
  getCoverageByPinCode,
  getAllPinCodes,
  calculateDistance
};
