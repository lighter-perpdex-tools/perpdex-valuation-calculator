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
  const [fdvOiRatio, setFdvOiRatio] = useState(3.46)
  const [selectedRatioPreset, setSelectedRatioPreset] = useState('hyperliquid-parity')
  
  // State for calculation results
  const [calculationResults, setCalculationResults] = useState(null)
  
  // State for points calculator (new feature)
  const [pointsCalculator, setPointsCalculator] = useState({
    airdropPercentage: 10,
    totalPoints: 1000000
  })

  // Ratio presets
  const ratioPresets = [
    { id: 'conservative', name: 'Conservative', value: 0.57 },
    { id: 'hyperliquid-parity', name: 'Hyperliquid Parity', value: 3.46 },
    { id: 'orderbook-premium', name: 'Orderbook Premium', value: 3.72 },
    { id: 'market-average', name: 'Market Average', value: 4.12 },
    { id: 'innovation-premium', name: 'Innovation Premium', value: 6.00 },
    { id: 'bull-case', name: 'Bull Case', value: 8.25 }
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
      }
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
          <TabsTrigger value="lighter-focus">🚀 Lighter Focus</TabsTrigger>
          <TabsTrigger value="custom-analysis">Custom Analysis</TabsTrigger>
        </TabsList>
        
        <TabsContent value="lighter-focus" className="valucalc-tab-content">
          <div className="lighter-info-section">
            <h2>Lighter - Zero-Fee Perpdex Leader</h2>
            <p>The only major perpdex with zero fees, positioned for explosive growth</p>
            
            <div className="feature-grid">
              <div className="feature-card">
                <h3>Zero Fees</h3>
                <p>No maker or taker fees</p>
              </div>
              <div className="feature-card">
                <h3>#2 Market Position</h3>
                <p>2nd largest OI & volume</p>
              </div>
              <div className="feature-card">
                <h3>Institutional Focus</h3>
                <p>Built for professional traders</p>
              </div>
              <div className="feature-card">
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
          
          {/* Platform comparison section would go here */}
          
          <div className="ratio-selection-section">
            <h3>FDV/OI Ratio Selection</h3>
            <p>Choose a valuation scenario or set custom ratio</p>
            
            <div className="ratio-buttons">
              {ratioPresets.map(preset => (
                <Button 
                  key={preset.id}
                  variant={selectedRatioPreset === preset.id ? "default" : "outline"}
                  onClick={() => handleRatioPresetSelect(preset.id)}
                  className="ratio-button"
                >
                  {preset.name}<br/>{preset.value}x
                </Button>
              ))}
            </div>
            
            <div className="ratio-slider-container">
              <Label>Custom FDV/OI Ratio: {fdvOiRatio.toFixed(2)}x</Label>
              <Slider
                defaultValue={[3.46]}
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
              Calculate FDV Projection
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
                    className="ratio-button"
                  >
                    {preset.name}<br/>{preset.value}x
                  </Button>
                ))}
              </div>
              
              <div className="ratio-slider-container">
                <Label>Custom FDV/OI Ratio: {fdvOiRatio.toFixed(2)}x</Label>
                <Slider
                  defaultValue={[3.46]}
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
                Calculate FDV Projection
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Results section (appears after calculation) */}
      {calculationResults && (
        <div className="results-section">
          <h2>Valuation Results for {platformData.name}</h2>
          <p>Based on FDV/OI ratio of {calculationResults.fdvOiRatio.toFixed(2)}x</p>
          
          <div className="results-grid">
            <div className="result-card">
              <h2>${(calculationResults.projectedFDV / 1e9).toFixed(1)}B</h2>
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
            <h3>Points Value Results</h3>
            
            <div className="results-grid">
              <div className="result-card">
                <h2>${(calculationResults.pointsValue.airdropValue / 1e6).toFixed(1)}M</h2>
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
          
          {/* Scenario Analysis and other results sections would go here */}
        </div>
      )}
    </div>
  )
}

export default App
