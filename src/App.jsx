import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import './App.css'

function App() {
  // State for active tab
  const [activeTab, setActiveTab] = useState('lighter-focus')
  
  // State for custom platform data
  const [platformData, setPlatformData] = useState({
    name: 'Lighter',
    openInterest: 1386730262,
    volume24h: 8010444474,
    tvl: 707931141,
    tradingPairs: 89,
    maxLeverage: 50
  })
  
  // State for FDV/OI ratio
  const [fdvOiRatio, setFdvOiRatio] = useState(3.72)
  const [selectedRatioPreset, setSelectedRatioPreset] = useState('orderbook-premium')
  
  // State for calculation results
  const [calculationResults, setCalculationResults] = useState(null)
  
  // State for points calculator (new feature)
  const [pointsCalculator, setPointsCalculator] = useState({
    airdropPercentage: 10,
    totalPoints: 1000000
  })

  // Ratio presets
  const ratioPresets = [
    { id: 'conservative', name: 'Conservative', value: 0.57, color: 'conservative-bg' },
    { id: 'hyperliquid-parity', name: 'Hyperliquid Parity', value: 3.46, color: 'hyperliquid-bg' },
    { id: 'orderbook-premium', name: 'Orderbook Premium', value: 3.72, color: 'orderbook-bg' },
    { id: 'market-average', name: 'Market Average', value: 4.12, color: 'market-avg-bg' },
    { id: 'innovation-premium', name: 'Innovation Premium', value: 6.00, color: 'innovation-bg' },
    { id: 'bull-case', name: 'Bull Case', value: 8.25, color: 'bull-case-bg' }
  ]

  // Market benchmarks data - only including platforms with released tokens
  const marketBenchmarks = [
    {
      name: 'Hyperliquid',
      ticker: 'HYPE',
      fdv: 44900000000,
      oi: 12900000000,
      fdvOiRatio: 3.46,
      type: 'orderbook'
    },
    {
      name: 'Aster',
      ticker: 'ASTER',
      fdv: 15000000000,
      oi: 1300000000,
      fdvOiRatio: 11.69,
      type: 'hybrid'
    },
    {
      name: 'Jupiter',
      ticker: 'JUP',
      fdv: 3000000000,
      oi: 533000000,
      fdvOiRatio: 5.68,
      type: 'amm'
    },
    {
      name: 'GMX',
      ticker: 'GMX',
      fdv: 212400000,
      oi: 370000000,
      fdvOiRatio: 0.57,
      type: 'amm'
    },
    {
      name: 'dYdX',
      ticker: 'DYDX',
      fdv: 599400000,
      oi: 150600000,
      fdvOiRatio: 3.98,
      type: 'orderbook'
    },
    {
      name: 'Drift',
      ticker: 'DRIFT',
      fdv: 815000000,
      oi: 589500000,
      fdvOiRatio: 1.38,
      type: 'hybrid'
    },
    {
      name: 'Avantis',
      ticker: 'AVNT',
      fdv: 1100000000,
      oi: 34900000,
      fdvOiRatio: 31.19,
      type: 'amm'
    }
  ]

  // Handle ratio preset selection
  const handleRatioPresetSelect = (presetId) => {
    setSelectedRatioPreset(presetId)
    const preset = ratioPresets.find(p => p.id === presetId)
    if (preset) {
      setFdvOiRatio(preset.value)
    }
  }

  // Handle slider change
  const handleSliderChange = (value) => {
    setFdvOiRatio(value[0])
    setSelectedRatioPreset(null) // Deselect any preset
  }

  // Handle platform data change
  const handlePlatformDataChange = (field, value) => {
    setPlatformData({
      ...platformData,
      [field]: value
    })
  }

  // Handle points calculator change
  const handlePointsCalculatorChange = (field, value) => {
    setPointsCalculator({
      ...pointsCalculator,
      [field]: value
    })
  }

  // Format number as currency
  const formatCurrency = (value) => {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(1)}B`
    } else if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(1)}M`
    } else {
      return `$${value.toFixed(2)}`
    }
  }

  // Calculate FDV projection
  const calculateFDV = () => {
    const projectedFDV = platformData.openInterest * fdvOiRatio
    const volumeOiRatio = platformData.volume24h / platformData.openInterest
    
    // Calculate points value (new feature)
    const airdropValue = projectedFDV * (pointsCalculator.airdropPercentage / 100)
    const pointValue = pointsCalculator.totalPoints > 0 
      ? airdropValue / pointsCalculator.totalPoints 
      : 0
    
    setCalculationResults({
      projectedFDV,
      fdvOiRatio,
      volumeOiRatio,
      pointsValue: {
        airdropValue,
        pointValue,
        totalPoints: pointsCalculator.totalPoints
      },
      selectedPreset: selectedRatioPreset
    })
  }

  return (
    <div className="valucalc-container">
      <header className="valucalc-header">
        <h1>Perpdex FDV/OI Valuation Calculator</h1>
        <p>Forecast token valuations using FDV/OI ratio anchoring methodology</p>
      </header>

      <Tabs 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="valucalc-tabs"
      >
        <TabsList className="valucalc-tabs-list">
          <TabsTrigger value="lighter-focus" className="tab-lighter">🚀 Lighter Focus</TabsTrigger>
          <TabsTrigger value="custom-analysis" className="tab-custom">Custom Analysis</TabsTrigger>
        </TabsList>
        
        <TabsContent value="lighter-focus" className="valucalc-tab-content">
          <div className="lighter-info-section">
            <h2>⚡ Lighter - Zero-Fee Perpdex Leader</h2>
            <p>The only major perpdex with zero fees, positioned for explosive growth</p>
            
            <div className="feature-grid">
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Zero Fees</h3>
                <p>No maker or taker fees</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">👑</div>
                <h3>#2 Market Position</h3>
                <p>2nd largest OI & volume</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🌐</div>
                <h3>Institutional Focus</h3>
                <p>Built for professional traders</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⭐</div>
                <h3>Ethereum Native</h3>
                <p>Secure, established ecosystem</p>
              </div>
            </div>
            
            <div className="metrics-grid">
              <div className="metric-card">
                <h2>$1.4B</h2>
                <p>Open Interest (#2)</p>
              </div>
              <div className="metric-card">
                <h2>$8.0B</h2>
                <p>24h Volume (#2)</p>
              </div>
              <div className="metric-card">
                <h2>0%</h2>
                <p>Trading Fees (Unique)</p>
              </div>
            </div>
          </div>
          
          <div className="ratio-selection-section">
            <h3>FDV/OI Ratio Selection</h3>
            <p>Choose a valuation scenario or set custom ratio</p>
            
            <div className="ratio-buttons">
              {ratioPresets.map(preset => (
                <Button 
                  key={preset.id}
                  variant={selectedRatioPreset === preset.id ? "default" : "outline"}
                  onClick={() => handleRatioPresetSelect(preset.id)}
                  className={`ratio-button ${preset.color} ${selectedRatioPreset === preset.id ? 'active' : ''}`}
                >
                  {preset.name}<br/>{preset.value}x
                </Button>
              ))}
            </div>
            
            <div className="ratio-slider-container">
              <Label>Custom FDV/OI Ratio: {fdvOiRatio.toFixed(2)}x {selectedRatioPreset && `(${ratioPresets.find(p => p.id === selectedRatioPreset)?.name})`}</Label>
              <Slider
                defaultValue={[3.72]}
                max={35}
                min={0.1}
                step={0.01}
                value={[fdvOiRatio]}
                onValueChange={handleSliderChange}
              />
              <div className="slider-labels">
                <span>0.1x (Ultra Conservative)</span>
                <span>35x (Ultra Bullish)</span>
              </div>
            </div>
            
            <div className="market-stats">
              <div className="stat-card">
                <h4>Market Range</h4>
                <p>0.57x - 31.19x</p>
              </div>
              <div className="stat-card">
                <h4>Orderbook Average</h4>
                <p>3.72x</p>
              </div>
              <div className="stat-card">
                <h4>Market Median</h4>
                <p>3.98x</p>
              </div>
            </div>
            
            <Button onClick={calculateFDV} className="calculate-button">
              <span className="calculate-icon">📊</span> Calculate FDV Projection
            </Button>
          </div>
        </TabsContent>
        
        <TabsContent value="custom-analysis" className="valucalc-tab-content">
          <div className="custom-analysis-section">
            <h2>Custom Platform Analysis</h2>
            <p>Adjust any parameters for custom valuation analysis</p>
            
            <div className="input-grid">
              <div className="input-group">
                <Label htmlFor="platform-name">Platform Name</Label>
                <Input 
                  id="platform-name"
                  value={platformData.name}
                  onChange={(e) => handlePlatformDataChange('name', e.target.value)}
                  placeholder="Enter platform name"
                />
              </div>
              
              <div className="input-group">
                <Label htmlFor="open-interest">Open Interest ($)</Label>
                <Input 
                  id="open-interest"
                  type="number"
                  value={platformData.openInterest}
                  onChange={(e) => handlePlatformDataChange('openInterest', Number(e.target.value))}
                  placeholder="e.g., 1000000000"
                />
              </div>
              
              <div className="input-group">
                <Label htmlFor="volume-24h">24h Volume ($)</Label>
                <Input 
                  id="volume-24h"
                  type="number"
                  value={platformData.volume24h}
                  onChange={(e) => handlePlatformDataChange('volume24h', Number(e.target.value))}
                  placeholder="e.g., 500000000"
                />
              </div>
              
              <div className="input-group">
                <Label htmlFor="tvl">TVL ($)</Label>
                <Input 
                  id="tvl"
                  type="number"
                  value={platformData.tvl}
                  onChange={(e) => handlePlatformDataChange('tvl', Number(e.target.value))}
                  placeholder="e.g., 200000000"
                />
              </div>
              
              <div className="input-group">
                <Label htmlFor="trading-pairs">Trading Pairs</Label>
                <Input 
                  id="trading-pairs"
                  type="number"
                  value={platformData.tradingPairs}
                  onChange={(e) => handlePlatformDataChange('tradingPairs', Number(e.target.value))}
                  placeholder="e.g., 50"
                />
              </div>
              
              <div className="input-group">
                <Label htmlFor="max-leverage">Max Leverage</Label>
                <Input 
                  id="max-leverage"
                  type="number"
                  value={platformData.maxLeverage}
                  onChange={(e) => handlePlatformDataChange('maxLeverage', Number(e.target.value))}
                  placeholder="e.g., 100"
                />
              </div>
            </div>
            
            {/* Points Value Calculator (new feature) */}
            <div className="points-calculator-section">
              <h3>Points Value Calculator</h3>
              <p>Calculate the value of points based on projected FDV</p>
              
              <div className="input-grid">
                <div className="input-group">
                  <Label htmlFor="airdrop-percentage">% Airdrop (based off FDV)</Label>
                  <Input 
                    id="airdrop-percentage"
                    type="number"
                    value={pointsCalculator.airdropPercentage}
                    onChange={(e) => handlePointsCalculatorChange('airdropPercentage', Number(e.target.value))}
                    placeholder="e.g., 10"
                  />
                </div>
                
                <div className="input-group">
                  <Label htmlFor="total-points">Total Amount of Points</Label>
                  <Input 
                    id="total-points"
                    type="number"
                    value={pointsCalculator.totalPoints}
                    onChange={(e) => handlePointsCalculatorChange('totalPoints', Number(e.target.value))}
                    placeholder="e.g., 1000000"
                  />
                </div>
              </div>
            </div>
            
            {/* Ratio selection section (same as in Lighter Focus tab) */}
            <div className="ratio-selection-section">
              <h3>FDV/OI Ratio Selection</h3>
              <p>Choose a valuation scenario or set custom ratio</p>
              
              <div className="ratio-buttons">
                {ratioPresets.map(preset => (
                  <Button 
                    key={preset.id}
                    variant={selectedRatioPreset === preset.id ? "default" : "outline"}
                    onClick={() => handleRatioPresetSelect(preset.id)}
                    className={`ratio-button ${preset.color} ${selectedRatioPreset === preset.id ? 'active' : ''}`}
                  >
                    {preset.name}<br/>{preset.value}x
                  </Button>
                ))}
              </div>
              
              <div className="ratio-slider-container">
                <Label>Custom FDV/OI Ratio: {fdvOiRatio.toFixed(2)}x {selectedRatioPreset && `(${ratioPresets.find(p => p.id === selectedRatioPreset)?.name})`}</Label>
                <Slider
                  defaultValue={[3.72]}
                  max={35}
                  min={0.1}
                  step={0.01}
                  value={[fdvOiRatio]}
                  onValueChange={handleSliderChange}
                />
                <div className="slider-labels">
                  <span>0.1x (Ultra Conservative)</span>
                  <span>35x (Ultra Bullish)</span>
                </div>
              </div>
              
              <div className="market-stats">
                <div className="stat-card">
                  <h4>Market Range</h4>
                  <p>0.57x - 31.19x</p>
                </div>
                <div className="stat-card">
                  <h4>Orderbook Average</h4>
                  <p>3.72x</p>
                </div>
                <div className="stat-card">
                  <h4>Market Median</h4>
                  <p>3.98x</p>
                </div>
              </div>
              
              <Button onClick={calculateFDV} className="calculate-button">
                <span className="calculate-icon">📊</span> Calculate FDV Projection
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Results section (appears after calculation) */}
      {calculationResults && (
        <div className="results-section">
          <h2>📈 Valuation Results for {platformData.name}</h2>
          <p>Based on FDV/OI ratio of {calculationResults.fdvOiRatio.toFixed(2)}x</p>
          
          <div className="results-grid">
            <div className="result-card">
              <h2>{formatCurrency(calculationResults.projectedFDV)}</h2>
              <p>Projected FDV</p>
            </div>
            <div className="result-card">
              <h2>{calculationResults.fdvOiRatio.toFixed(2)}x</h2>
              <p>FDV/OI Ratio</p>
            </div>
            <div className="result-card">
              <h2>{calculationResults.volumeOiRatio.toFixed(1)}x</h2>
              <p>Volume/OI Ratio</p>
            </div>
          </div>
          
          {/* Points Value Calculator Results (new feature) */}
          <div className="points-results-section">
            <h3>💰 Points Value Results</h3>
            
            <div className="results-grid">
              <div className="result-card">
                <h2>{formatCurrency(calculationResults.pointsValue.airdropValue)}</h2>
                <p>Total Airdrop Value ({pointsCalculator.airdropPercentage}% of FDV)</p>
              </div>
              <div className="result-card">
                <h2>{calculationResults.pointsValue.totalPoints.toLocaleString()}</h2>
                <p>Total Points</p>
              </div>
              <div className="result-card">
                <h2>${calculationResults.pointsValue.pointValue.toFixed(2)}</h2>
                <p>Value per Point</p>
              </div>
            </div>
          </div>
          
          <div className="scenario-analysis-section">
            <h3>Scenario Analysis</h3>
            
            <div className="scenario-grid">
              <div className={`scenario-card ${calculationResults.selectedPreset === 'conservative' ? 'active' : ''}`}>
                <h4>Conservative</h4>
                <p className="scenario-subtitle">Lower bound using GMX ratio</p>
                
                <div className="scenario-value">
                  <h3>{formatCurrency(platformData.openInterest * 0.57)}</h3>
                  <p>0.57x ratio</p>
                </div>
                
                <ul className="scenario-points">
                  <li>Uses lowest market FDV/OI ratio (GMX)</li>
                  <li>Accounts for zero-fee model discount</li>
                  <li>Conservative market positioning</li>
                </ul>
              </div>
              
              <div className={`scenario-card ${calculationResults.selectedPreset === 'hyperliquid-parity' ? 'active' : ''}`}>
                <h4>Hyperliquid Parity</h4>
                <p className="scenario-subtitle">Match market leader ratio</p>
                
                <div className="scenario-value">
                  <h3>{formatCurrency(platformData.openInterest * 3.46)}</h3>
                  <p>3.46x ratio</p>
                </div>
                
                <ul className="scenario-points">
                  <li>Matches Hyperliquid's FDV/OI ratio</li>
                  <li>Assumes similar market position</li>
                  <li>Premium for zero-fee innovation</li>
                </ul>
              </div>
              
              <div className={`scenario-card ${calculationResults.selectedPreset === 'orderbook-premium' ? 'active' : ''}`}>
                <h4>Orderbook Premium</h4>
                <p className="scenario-subtitle">Category-specific orderbook premium</p>
                
                <div className="scenario-value">
                  <h3>{formatCurrency(platformData.openInterest * 3.72)}</h3>
                  <p>3.72x ratio</p>
                </div>
                
                <ul className="scenario-points">
                  <li>Uses orderbook category median</li>
                  <li>Reflects technology premium</li>
                  <li>Institutional appeal factor</li>
                </ul>
              </div>
              
              <div className={`scenario-card ${calculationResults.selectedPreset === 'market-average' ? 'active' : ''}`}>
                <h4>Market Average</h4>
                <p className="scenario-subtitle">Market average FDV/OI ratio</p>
                
                <div className="scenario-value">
                  <h3>{formatCurrency(platformData.openInterest * 4.12)}</h3>
                  <p>4.12x ratio</p>
                </div>
                
                <ul className="scenario-points">
                  <li>Uses weighted average FDV/OI ratio</li>
                  <li>Reflects current market conditions</li>
                  <li>Standard perpdex valuation</li>
                </ul>
              </div>
              
              <div className={`scenario-card ${calculationResults.selectedPreset === 'innovation-premium' ? 'active' : ''}`}>
                <h4>Innovation Premium</h4>
                <p className="scenario-subtitle">Premium for zero-fee model</p>
                
                <div className="scenario-value">
                  <h3>{formatCurrency(platformData.openInterest * 6.00)}</h3>
                  <p>6.00x ratio</p>
                </div>
                
                <ul className="scenario-points">
                  <li>50% premium over orderbook average</li>
                  <li>Values zero-fee innovation</li>
                  <li>Institutional adoption premium</li>
                </ul>
              </div>
              
              <div className={`scenario-card ${calculationResults.selectedPreset === 'bull-case' ? 'active' : ''}`}>
                <h4>Bull Case</h4>
                <p className="scenario-subtitle">High growth scenario</p>
                
                <div className="scenario-value">
                  <h3>{formatCurrency(platformData.openInterest * 8.25)}</h3>
                  <p>8.25x ratio</p>
                </div>
                
                <ul className="scenario-points">
                  <li>Uses overall market average</li>
                  <li>Assumes rapid adoption</li>
                  <li>Network effects premium</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="market-benchmarks-section">
            <h3>📊 Market Benchmarks (Existing Tokens)</h3>
            
            <div className="benchmarks-grid">
              {marketBenchmarks.map((benchmark, index) => (
                <div key={index} className="benchmark-card">
                  <div className="benchmark-header">
                    <h4>{benchmark.name}</h4>
                    <span className="benchmark-ticker">{benchmark.ticker}</span>
                  </div>
                  
                  <div className="benchmark-details">
                    <p>FDV: {formatCurrency(benchmark.fdv)}</p>
                    <p>OI: {formatCurrency(benchmark.oi)}</p>
                    <p>FDV/OI: {benchmark.fdvOiRatio.toFixed(2)}x</p>
                    <span className={`tag-type ${benchmark.type}`}>{benchmark.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flywheel-section">
            <h3>⚡ The Lighter Flywheel Effect</h3>
            <p>How zero fees create a self-reinforcing cycle of growth and value creation</p>
            
            <div className="flywheel-diagram">
              <div className="flywheel-title">The Zero-Fee Advantage Flywheel</div>
              
              <div className="flywheel-steps">
                <div className="flywheel-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Zero Fees</h4>
                    <p>Preferential orderbook for hedging activities</p>
                  </div>
                </div>
                
                <div className="flywheel-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Orderflow Aggregation</h4>
                    <p>Attracts institutional and retail volume</p>
                  </div>
                </div>
                
                <div className="flywheel-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>HFT Attraction</h4>
                    <p>Ideal environment for high-frequency trading</p>
                  </div>
                </div>
                
                <div className="flywheel-step highlight">
                  <div className="step-content">
                    <h4>💰 HFT Firms Pay for Premium Orderflow Access</h4>
                  </div>
                </div>
              </div>
              
              <div className="flywheel-details">
                <div className="flywheel-detail-section">
                  <h4>Hedging Hub Strategy</h4>
                  <ul>
                    <li><strong>Zero-cost hedging:</strong> Institutions use Lighter for risk management without fee drag</li>
                    <li><strong>Orderflow concentration:</strong> Natural aggregation point for institutional activity</li>
                    <li><strong>Liquidity depth:</strong> Concentrated volume creates better execution quality</li>
                    <li><strong>Market making incentive:</strong> Attractive environment for professional market makers</li>
                  </ul>
                </div>
                
                <div className="flywheel-detail-section">
                  <h4>HFT Monetization</h4>
                  <ul>
                    <li><strong>Premium access tiers:</strong> HFT firms pay for priority orderflow access</li>
                    <li><strong>Co-location services:</strong> Infrastructure monetization opportunities</li>
                    <li><strong>Data feeds:</strong> Real-time market data licensing revenue</li>
                    <li><strong>API access:</strong> Tiered pricing for high-frequency API usage</li>
                  </ul>
                </div>
                
                <div className="flywheel-detail-section">
                  <h4>Flywheel Value Creation</h4>
                  <div className="flywheel-metrics">
                    <div className="flywheel-metric">
                      <h3>$8.0B</h3>
                      <p>Daily Volume (#2)</p>
                      <span>Orderflow aggregation success</span>
                    </div>
                    
                    <div className="flywheel-metric">
                      <h3>5.8x</h3>
                      <p>Volume/OI Ratio</p>
                      <span>Exceptional trading efficiency</span>
                    </div>
                    
                    <div className="flywheel-metric">
                      <h3>0%</h3>
                      <p>Trading Fees</p>
                      <span>Unique competitive moat</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="why-outperform-section">
                <h4>Why Lighter Could Outperform</h4>
                
                <div className="outperform-columns">
                  <div className="outperform-column">
                    <h5>Unique Value Proposition</h5>
                    <ul>
                      <li><strong>Zero Fees:</strong> Only major perpdex with 0% maker/taker fees</li>
                      <li><strong>Market Position:</strong> #2 in both OI and volume</li>
                      <li><strong>Institutional Focus:</strong> Built for professional traders</li>
                    </ul>
                  </div>
                  
                  <div className="outperform-column">
                    <h5>Valuation Catalysts</h5>
                    <ul>
                      <li>Token launch could unlock massive value</li>
                      <li>Zero-fee model drives user acquisition</li>
                      <li>Ethereum ecosystem benefits</li>
                      <li>Institutional adoption potential</li>
                      <li>Network effects from volume leadership</li>
                    </ul>
                  </div>
                </div>
                
                <div className="potential-fdv">
                  <p>If Lighter achieves orderbook category average FDV/OI ratio:</p>
                  <h3>{formatCurrency(platformData.openInterest * 3.72)}</h3>
                  <p>Potential FDV at 3.72x ratio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
