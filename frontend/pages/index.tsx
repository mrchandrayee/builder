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
      
      <ResponsiveContainer width="100%" height={500}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
      
      <button 
        onClick={fetchMarketData}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Refresh Data
      </button>
    </div>
  )
}