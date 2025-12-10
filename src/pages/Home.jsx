import { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import CryptoCard from '../components/CryptoCard';
export default function Home() {

    const [cryptoList, setCryptoList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('market_cap_rank');
    const [searchQuery, setSearchQuery] = useState('');


    useEffect(() => {
        axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false')
            .then(response => {
                setCryptoList(response.data);

            })
            .catch(error => {
                console.error('Error fetching data:', error);
            })
            .finally(() => { setIsLoading(false); });
    }, []);


    const filteredList = useMemo(() => {
        const q = searchQuery.toLowerCase();
        let filtered = cryptoList.filter((crypto) =>
            crypto.name.toLowerCase().includes(q) ||
            crypto.symbol.toLowerCase().includes(q)
        );

        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'price':
                    return a.current_price - b.current_price;
                case 'price_desc':
                    return b.current_price - a.current_price;
                case 'change':
                    return b.price_change_percentage_24h - a.price_change_percentage_24h;
                case 'market_cap':
                    return a.market_cap - b.market_cap;
                default:
                    return a.market_cap_rank - b.market_cap_rank;
            }
        });
        return filtered;
    }, [cryptoList, sortBy, searchQuery]);






    return <div className="app">

        <header className='header'>
            <div className='header-content'>
                <div className='logo-section'>
                    <h1>🚀Crypto Dashboard</h1>\
                    <p>Real-time cryptocurrency prices and market data</p>
                </div>
                <div className='search-section'>
                    <input type='text' placeholder='Search crypto....' className='search-input' onChange={(e) => setSearchQuery(e.target.value)} value={searchQuery} />
                </div>
            </div>
        </header>

        <div className='controls'>
            <div className='filter-group'>
                <label>Sort by:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="market_cap_rank">Rank</option>
                    <option value="name">Name</option>
                    <option value="price">Price(low to high)</option>
                    <option value="price_desc">Price (high to low)</option>
                    <option value="change">24h change</option>
                    <option value="market_cap">Market Cap</option>
                </select>
            </div>
            <div className='view-toggle'>
                <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}>Grid</button>
                <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}>List</button>
            </div>

        </div>

        {isLoading ? (
            <div className='loading'>
                <div className='spinner' />
                <p>Loading crypto data...</p>
            </div>) : (
            <div className={`crypto-container ${viewMode}`}>
                {filteredList.map((crypto) => (
                    <CryptoCard key={crypto.id} crypto={crypto} />
                ))}
            </div>
        )}</div>
};  