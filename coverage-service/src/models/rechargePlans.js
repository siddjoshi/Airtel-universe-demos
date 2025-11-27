/**
 * Recharge plans database
 * Plans are categorized by network type and data requirements
 */
const rechargePlans = {
  // 5G specific plans
  '5g': [
    {
      id: '5g-premium-999',
      name: 'Airtel 5G Premium Unlimited',
      price: 999,
      validity: 84,
      data: 'Unlimited 5G',
      dataLimit: null,
      speed: '500 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Disney+ Hotstar Mobile', 'Amazon Prime Video Mobile'],
      networkType: '5g',
      recommended: ['excellent', 'good']
    },
    {
      id: '5g-ultra-799',
      name: 'Airtel 5G Ultra',
      price: 799,
      validity: 56,
      data: 'Unlimited 5G',
      dataLimit: null,
      speed: '400 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Disney+ Hotstar Mobile'],
      networkType: '5g',
      recommended: ['excellent', 'good']
    },
    {
      id: '5g-basic-599',
      name: 'Airtel 5G Basic',
      price: 599,
      validity: 28,
      data: '75 GB',
      dataLimit: 75,
      speed: '300 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Wynk Music'],
      networkType: '5g',
      recommended: ['excellent', 'good', 'fair']
    },
    {
      id: '5g-starter-399',
      name: 'Airtel 5G Starter',
      price: 399,
      validity: 28,
      data: '50 GB',
      dataLimit: 50,
      speed: '200 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Wynk Music'],
      networkType: '5g',
      recommended: ['fair']
    }
  ],
  // 4G plans
  '4g': [
    {
      id: '4g-premium-839',
      name: 'Airtel 4G Premium',
      price: 839,
      validity: 84,
      data: '2 GB/day',
      dataLimit: 168,
      speed: '100 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Disney+ Hotstar Mobile', 'Wynk Music'],
      networkType: '4g',
      recommended: ['excellent', 'good']
    },
    {
      id: '4g-advance-719',
      name: 'Airtel 4G Advance',
      price: 719,
      validity: 84,
      data: '1.5 GB/day',
      dataLimit: 126,
      speed: '100 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Wynk Music'],
      networkType: '4g',
      recommended: ['excellent', 'good']
    },
    {
      id: '4g-standard-479',
      name: 'Airtel 4G Standard',
      price: 479,
      validity: 56,
      data: '1.5 GB/day',
      dataLimit: 84,
      speed: '80 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: ['Wynk Music'],
      networkType: '4g',
      recommended: ['excellent', 'good', 'fair']
    },
    {
      id: '4g-basic-299',
      name: 'Airtel 4G Basic',
      price: 299,
      validity: 28,
      data: '1 GB/day',
      dataLimit: 28,
      speed: '60 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: [],
      networkType: '4g',
      recommended: ['excellent', 'good', 'fair']
    },
    {
      id: '4g-lite-199',
      name: 'Airtel 4G Lite',
      price: 199,
      validity: 28,
      data: '500 MB/day',
      dataLimit: 14,
      speed: '40 Mbps',
      calls: 'Unlimited',
      sms: 100,
      benefits: [],
      networkType: '4g',
      recommended: ['fair']
    }
  ],
  // Data booster packs
  boosters: [
    {
      id: 'booster-5g-299',
      name: '5G Data Booster',
      price: 299,
      validity: 28,
      data: '30 GB',
      dataLimit: 30,
      speed: '300 Mbps',
      networkType: '5g',
      recommended: ['excellent', 'good']
    },
    {
      id: 'booster-4g-149',
      name: '4G Data Booster',
      price: 149,
      validity: 28,
      data: '12 GB',
      dataLimit: 12,
      speed: '80 Mbps',
      networkType: '4g',
      recommended: ['excellent', 'good', 'fair']
    }
  ]
};

/**
 * Get all plans for a specific network type
 * @param {string} networkType - '5g', '4g', or 'boosters'
 * @returns {Array} Array of plans
 */
function getPlansByNetworkType(networkType) {
  return rechargePlans[networkType] || [];
}

/**
 * Get a specific plan by ID
 * @param {string} planId - Plan ID
 * @returns {Object|null} Plan details
 */
function getPlanById(planId) {
  const allPlans = [
    ...rechargePlans['5g'],
    ...rechargePlans['4g'],
    ...rechargePlans.boosters
  ];
  return allPlans.find((plan) => plan.id === planId) || null;
}

/**
 * Get recommended plans based on coverage
 * @param {Object} coverage - Coverage data with 5g and 4g availability
 * @returns {Object} Recommended plans categorized by type
 */
function getRecommendedPlans(coverage) {
  const recommendations = {
    primary: [],
    alternative: [],
    boosters: []
  };

  const has5g = coverage['5g'] && coverage['5g'].available;
  const strength5g = has5g ? coverage['5g'].strength : null;
  const has4g = coverage['4g'] && coverage['4g'].available;
  const strength4g = has4g ? coverage['4g'].strength : null;

  // Recommend 5G plans if 5G is available
  if (has5g) {
    const recommended5gPlans = rechargePlans['5g'].filter((plan) =>
      plan.recommended.includes(strength5g)
    );
    recommendations.primary.push(...recommended5gPlans);

    const recommended5gBoosters = rechargePlans.boosters.filter(
      (booster) =>
        booster.networkType === '5g' && booster.recommended.includes(strength5g)
    );
    recommendations.boosters.push(...recommended5gBoosters);
  }

  // Always recommend 4G plans as alternative or primary
  if (has4g) {
    const recommended4gPlans = rechargePlans['4g'].filter((plan) =>
      plan.recommended.includes(strength4g)
    );

    if (has5g) {
      recommendations.alternative.push(...recommended4gPlans);
    } else {
      recommendations.primary.push(...recommended4gPlans);
    }

    const recommended4gBoosters = rechargePlans.boosters.filter(
      (booster) =>
        booster.networkType === '4g' && booster.recommended.includes(strength4g)
    );
    recommendations.boosters.push(...recommended4gBoosters);
  }

  return recommendations;
}

/**
 * Get all available plans
 * @returns {Object} All plans organized by category
 */
function getAllPlans() {
  return rechargePlans;
}

module.exports = {
  rechargePlans,
  getPlansByNetworkType,
  getPlanById,
  getRecommendedPlans,
  getAllPlans
};
