import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface MarketDataPoint {
  timestamp: string
  price: number
  sma_5: number | null
  sma_10: number | null
  ribbon_color: string | null
}

export default function Dashboard() {
  const [data, setData] = useState<MarketDataPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [ribbonColor, setRibbonColor] = useState<string>('#0ebb23')
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    fetchMarketData()
  }, [])

  const fetchMarketData = async () => {
    try {
      const response = await fetch('http://localhost:8000/market-data?steps=50')
      const marketData = await response.json()
      setData(marketData)
      
      // Set ribbon color from latest data point with both MAs
      const latestWithColor = marketData.reverse().find((point: MarketDataPoint) => point.ribbon_color)
      if (latestWithColor) {
        setRibbonColor(latestWithColor.ribbon_color)
      }
      
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch market data:', error)
      setLoading(false)
    }
  }

  const simulatePayment = () => {
    setIsPremium(true)
  }

  // Get the data to display based on premium status
  const getDisplayData = () => {
    if (isPremium || data.length <= 20) {
      return data
    }
    // Show only the first (length - 20) data points for free users
    return data.slice(0, data.length - 20)
  }

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Market Dashboard</h1>
        <p>Loading market data...</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Market Dashboard</h1>
      <div style={{ 
        padding: '10px', 
        marginBottom: '20px', 
        backgroundColor: ribbonColor, 
        color: 'white', 
        borderRadius: '5px',
        textAlign: 'center'
      }}>
        <strong>Ribbon Status: {ribbonColor === '#0ebb23' ? 'BULLISH' : 'BEARISH'}</strong>
      </div>
      
      <div style={{ position: 'relative' }}>
        <ResponsiveContainer width="100%" height={500}>
          <LineChart data={getDisplayData()} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={(value) => new Date(value).toLocaleTimeString()}
            />
            <YAxis />
            <Tooltip 
              labelFormatter={(value) => new Date(value).toLocaleString()}
              formatter={(value: number, name: string) => [value?.toFixed(2), name]}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#8884d8" 
              strokeWidth={2}
              name="Price"
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="sma_5" 
              stroke="#82ca9d" 
              strokeWidth={2}
              name="SMA 5"
              dot={false}
              connectNulls={false}
            />
            <Line 
              type="monotone" 
              dataKey="sma_10" 
              stroke="#ffc658" 
              strokeWidth={2}
              name="SMA 10"
              dot={false}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
        
        {/* Locked overlay */}
        {!isPremium && data.length > 20 && (
          <div style={{
            position: 'absolute',
            right: '30px',
            top: '5px',
            bottom: '5px',
            width: '40%',
            backgroundColor: 'rgba(255,255,255,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10
          }}>
            <div style={{ textAlign: 'center' }}>
              <div>Last 20 data points locked</div>
              <button
                onClick={simulatePayment}
                style={{
                  marginTop: '10px',
                  padding: '10px 20px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Subscribe to Unlock
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={fetchMarketData}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Refresh Data
        </button>
        
        {!isPremium && data.length > 20 && (
          <button
            onClick={simulatePayment}
            style={{
              marginLeft: '10px',
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Simulate Payment
          </button>
        )}
      </div>
    </div>
  )
}