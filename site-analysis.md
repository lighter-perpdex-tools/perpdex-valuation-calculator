# ValuCalc Website Analysis

## Overview
The website is a Perpdex Valuation Calculator that forecasts token valuations using FDV/OI (Fully Diluted Valuation / Open Interest) ratio anchoring methodology.

## Main Sections
1. **Tab Navigation**
   - "🚀 Lighter Focus" - Default view focused on Lighter platform
   - "Custom Analysis" - Custom platform analysis section

2. **Custom Platform Analysis Section**
   - Input fields:
     - Platform Name
     - Open Interest ($)
     - 24h Volume ($)
     - TVL ($)
     - Trading Pairs
     - Max Leverage

3. **FDV/OI Ratio Selection**
   - Preset scenarios:
     - Conservative (0.57x)
     - Hyperliquid Parity (3.46x)
     - Orderbook Premium (3.72x)
     - Market Average (4.12x)
     - Innovation Premium (6.00x)
     - Bull Case (8.25x)
   - Custom ratio slider (0.1x to 35x)
   - Market statistics:
     - Market Range (0.57x - 31.19x)
     - Orderbook Average (3.72x)
     - Market Median (3.98x)

4. **Calculation Results**
   - Projected FDV
   - FDV/OI Ratio
   - Volume/OI Ratio
   - Scenario Analysis (showing different valuation scenarios)
   - Market Benchmarks (comparing with existing tokens)

5. **The Lighter Flywheel Effect**
   - Explanation of how zero fees create a self-reinforcing cycle of growth and value creation

## Functionality
- Users can input custom platform data
- Users can select predefined FDV/OI ratios or set a custom ratio
- Calculator computes projected FDV based on inputs and selected ratio
- Results are displayed with multiple valuation scenarios
- Market benchmarks are shown for comparison

## Enhancement Request
Add a new calculator under the Custom Analysis section with:
- % airdrop input (based off FDV)
- Total amount of points input
- Calculator to determine value of points at the moment
