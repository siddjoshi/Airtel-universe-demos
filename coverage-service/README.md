# Airtel 5G/4G Coverage Service

A lightweight service that provides network coverage information and personalized recharge plan recommendations based on user location.

## Features

- **Coverage Check by Location**: Get 5G/4G coverage availability for any location
- **Multiple Input Formats**: Support for pin codes and coordinates
- **Coverage Quality Metrics**: Signal strength and speed information
- **Plan Recommendations**: Personalized recharge plan suggestions based on coverage

## Quick Start

### Installation

```bash
cd coverage-service
npm install
```

### Running the Service

```bash
npm start
```

The service will start on port 3000 (or the port specified in the `PORT` environment variable).

### Running Tests

```bash
# Run all tests
npm test

# Run unit tests only
npm run test:unit

# Run integration tests only
npm run test:integration
```

## API Endpoints

### Health Check

```
GET /health
```

Returns the service health status.

### API Documentation

```
GET /api
```

Returns complete API documentation with examples.

### Coverage Endpoints

#### Get Full Coverage Information

```
GET /api/coverage?pinCode=110001
GET /api/coverage?lat=28.6315&lng=77.2167
```

Returns complete coverage data including 5G and 4G availability.

#### Check 5G Availability

```
GET /api/coverage/5g?pinCode=110001
```

Returns 5G availability status and signal strength.

#### Check 4G Availability

```
GET /api/coverage/4g?pinCode=110001
```

Returns 4G availability status and signal strength.

#### Get Supported Locations

```
GET /api/coverage/locations
```

Returns list of all supported pin codes.

### Plan Endpoints

#### Get All Plans

```
GET /api/plans
```

Returns all available recharge plans categorized by network type.

#### Get Personalized Recommendations

```
GET /api/plans/recommend?pinCode=110001
```

Returns plan recommendations based on coverage at the specified location.

#### Get Plans by Network Type

```
GET /api/plans/network/5g
GET /api/plans/network/4g
GET /api/plans/network/boosters
```

Returns plans filtered by network type.

#### Get Specific Plan

```
GET /api/plans/5g-premium-999
```

Returns details for a specific plan by ID.

## API Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

## Supported Locations

The service currently supports coverage data for the following locations:

| Pin Code | Location |
|----------|----------|
| 110001 | Connaught Place, New Delhi |
| 110002 | Darya Ganj, New Delhi |
| 400001 | Fort, Mumbai |
| 560001 | MG Road, Bangalore |
| 600001 | George Town, Chennai |
| 700001 | BBD Bagh, Kolkata |
| 380001 | Lal Darwaja, Ahmedabad |
| 411001 | Shivaji Nagar, Pune |
| 500001 | Secunderabad, Hyderabad |
| 141001 | Civil Lines, Ludhiana |

## Coverage Strength Levels

- **excellent**: Best coverage with maximum speeds
- **good**: Strong coverage with high speeds
- **fair**: Adequate coverage with moderate speeds

## Plan Categories

### 5G Plans
- Premium unlimited plans for areas with excellent/good 5G coverage
- Basic plans for areas with fair 5G coverage

### 4G Plans
- Multiple tiers from lite to premium
- Recommendations based on 4G signal strength

### Data Boosters
- Additional data packs for both 5G and 4G networks

## Project Structure

```
coverage-service/
├── src/
│   ├── controllers/
│   │   ├── coverageController.js
│   │   └── recommendationController.js
│   ├── models/
│   │   ├── coverageData.js
│   │   └── rechargePlans.js
│   ├── routes/
│   │   ├── coverageRoutes.js
│   │   └── planRoutes.js
│   ├── services/
│   │   ├── coverageService.js
│   │   └── recommendationService.js
│   ├── app.js
│   └── index.js
├── tests/
│   ├── unit/
│   └── integration/
├── package.json
└── README.md
```

## License

ISC
