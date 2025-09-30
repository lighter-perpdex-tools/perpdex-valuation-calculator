# ValuCalc Clone Project Structure

## Overview
This document outlines the structure and components needed to clone the ValuCalc website with an additional points value calculator feature.

## Component Structure

### 1. App Layout
- Header with title "Perpdex FDV/OI Valuation Calculator"
- Subtitle "Forecast token valuations using FDV/OI ratio anchoring methodology"
- Tab navigation between "🚀 Lighter Focus" and "Custom Analysis"

### 2. Lighter Focus Tab
- Platform information section
  - Title "Lighter - Zero-Fee Perpdex Leader"
  - Subtitle "The only major perpdex with zero fees, positioned for explosive growth"
  - Feature highlights (Zero Fees, #2 Market Position, Institutional Focus, Ethereum Native)
  - Key metrics ($1.4B Open Interest, $8.0B 24h Volume, 0% Trading Fees)
- Platform comparison section
  - Title "Compare Other Platforms"
  - Platform cards (Lighter, edgeX, Backpack, Paradex)
  - Each card shows OI, Volume, and Fees
- FDV/OI Ratio Selection section
  - Preset ratio buttons (Conservative, Hyperliquid Parity, etc.)
  - Custom ratio slider
  - Market statistics (Range, Average, Median)
  - Calculate button

### 3. Custom Analysis Tab
- Custom Platform Analysis section
  - Input fields for platform data:
    - Platform Name
    - Open Interest ($)
    - 24h Volume ($)
    - TVL ($)
    - Trading Pairs
    - Max Leverage
- FDV/OI Ratio Selection section (same as in Lighter Focus tab)
- Calculate button

### 4. Results Section (appears after calculation)
- Valuation Results header with platform name
- Key metrics (Projected FDV, FDV/OI Ratio, Volume/OI Ratio)
- Scenario Analysis section with multiple valuation scenarios
- Market Benchmarks section showing existing tokens
- The Flywheel Effect section explaining value creation

### 5. New Points Value Calculator (to be added)
- Title "Points Value Calculator"
- Input fields:
  - % Airdrop (based off FDV)
  - Total Amount of Points
- Output:
  - Value per point
  - Total airdrop value
  - Additional metrics as needed

## Data Structure

### 1. Platform Data
```javascript
const platformData = {
  name: "Lighter",
  openInterest: 1400000000, // $1.4B
  volume24h: 8000000000, // $8.0B
  tvl: 707931141, // $707.9M
  tradingPairs: 89,
  maxLeverage: 50,
  fees: "Zero"
};
```

### 2. FDV/OI Ratio Presets
```javascript
const ratioPresets = [
  { name: "Conservative", value: 0.57, description: "Lower bound using GMX ratio" },
  { name: "Hyperliquid Parity", value: 3.46, description: "Match market leader ratio" },
  { name: "Orderbook Premium", value: 3.72, description: "Category-specific orderbook premium" },
  { name: "Market Average", value: 4.12, description: "Market average FDV/OI ratio" },
  { name: "Innovation Premium", value: 6.00, description: "Premium for zero-fee model" },
  { name: "Bull Case", value: 8.25, description: "High growth scenario" }
];
```

### 3. Market Benchmarks
```javascript
const marketBenchmarks = [
  {
    name: "Hyperliquid",
    ticker: "HYPE",
    fdv: 44900000000, // $44.9B
    oi: 12900000000, // $12.9B
    fdvOiRatio: 3.46,
    type: "orderbook"
  },
  // Other benchmarks...
];
```

### 4. Points Calculator Data (new feature)
```javascript
const pointsCalculatorData = {
  airdropPercentage: 10, // Default 10% of FDV
  totalPoints: 1000000, // Default 1M points
  fdv: 0, // Will be populated from the main calculator
};
```

## State Management
- Use React state hooks to manage form inputs and calculation results
- Create separate state for the points calculator feature
- Implement tab switching logic

## Calculation Logic

### 1. FDV Projection
```javascript
function calculateFDV(openInterest, fdvOiRatio) {
  return openInterest * fdvOiRatio;
}
```

### 2. Points Value Calculation (new feature)
```javascript
function calculatePointsValue(fdv, airdropPercentage, totalPoints) {
  const airdropValue = fdv * (airdropPercentage / 100);
  const pointValue = airdropValue / totalPoints;
  return {
    pointValue,
    airdropValue,
    fdv
  };
}
```

## UI/UX Considerations
- Maintain the same color scheme and styling as the original
- Ensure responsive design for different screen sizes
- Add clear labels and tooltips for the new points calculator
- Implement smooth transitions between tabs and sections

## Implementation Plan
1. Set up the basic React project structure
2. Implement the tab navigation system
3. Create the Lighter Focus tab components
4. Create the Custom Analysis tab components
5. Implement the calculation logic and results display
6. Add the new points value calculator feature
7. Style the application to match the original
8. Test all functionality and fix any issues
9. Deploy the application
