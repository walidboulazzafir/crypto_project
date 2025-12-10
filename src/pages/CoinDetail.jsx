import axios from "axios";
import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { formatMarketCapMAD } from "../utils/formater";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function CoinDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coin, setCoin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    axios
      .get(
        `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
      )
      .then(response => {
        setCoin(response.data);

      })
      .catch(error => {
        console.error('Error fetching data:', error);
      })

    axios
      .get(
        `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7&interval=daily`
      )
      .then(response => {
        setChartData(response.data.prices.map((price) => ({
          time: new Date(
            price[0]).toLocaleDateString("fr-MA", {
              month: "short",
              day: "numeric"
            }),
          price: price[1].toFixed(2),
        })));
      })
      .catch(error => {
        console.error('Error fetching chart data:', error);
      })
      .finally(() => { setIsLoading(false); });
  }, [id]);

  if (isLoading) {
    return <div className="app">
      <div className="loading">
        <div className="spinner" />
        <p>Loading coin data...</p>
      </div>
    </div>;
  }

  if (!coin) {
    return <div className="app">
      <div className="no-results">
        <p>No coin data available.</p>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    </div>;
  }

  const priceChange = coin.market_data.price_change_percentage_24h || 0;
  const isPositive = priceChange >= 0;

  return (
    <div className="app">
      <div className='header'>
        <div className='header-content'>
          <div className='logo-section'>
            <h1>🚀Crypto Dashboard</h1>\
            <p>Real-time cryptocurrency prices and market data</p>
          </div>
          <button className="back-button" onClick={() => navigate("/")}>← Back to List</button>
        </div>
        <div className="coin-detail">
          <div className="coin-header">
            <div className="coin-title">
              <img src={coin.image.large} alt={coin.name} />
              <div>
                <h1>{coin.name} </h1>
                <p className="symbol">({coin.symbol.toUpperCase()})</p>
              </div>
            </div>
            <span className="rank">Rank # {coin.market_data.market_cap_rank}</span>
          </div>

          <div className="coin-price-section">
            <div className="current-price">
              <h2>{formatMarketCapMAD(coin.market_data.current_price.usd)}</h2>
              <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
                {isPositive ? '↑' : '↓'}{" "}
                {Math.abs(priceChange).toFixed(2)}%
              </span>
            </div>

            <div className="price-ranges">

              <div className="price-range">
                <span className="range-label">24h Low</span>
                <span className="range-value">{formatMarketCapMAD(coin.market_data.low_24h.usd)}</span>
              </div>
              <div className="price-range">
                <span className="range-label">24h High</span>
                <span className="range-value">{formatMarketCapMAD(coin.market_data.high_24h.usd)}</span>
              </div>
            </div>
          </div>

          <div className="chart-section">
            <h3>Price Chart (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} domain={['auto', 'auto']} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderRadius: '8px', border: 'none', color: "#e0e0e0" }} />
                <Line type="monotone" strokeWidth={2} dataKey="price" stroke="#ADD8E6" dot={false} />
              </LineChart>
            </ResponsiveContainer>

          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Market Cap</span>
              <span className="stat-value">{formatMarketCapMAD(coin.market_data.market_cap.usd)}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Volume (24h)</span>
              <span className="stat-value">{formatMarketCapMAD(coin.market_data.total_volume.usd)}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Cirlculting Supply</span>
              <span className="stat-value">{coin.market_data.circulating_supply?.toLocaleString("fr-MA")}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Supply</span>
              <span className="stat-value">{coin.market_data.total_supply?.toLocaleString("fr-MA")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
