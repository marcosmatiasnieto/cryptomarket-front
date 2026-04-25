import { useEffect, useState } from "react";
import { getSymbolsPrice } from "../services/CryptoMarketService"

const CryptoDashboard = () => {
    const [prices, setPrices] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPrices = async () => {
        try {
            // Fetching a broader range of symbols for a better dashboard feel
            const data = await getSymbolsPrice("bitcoin,ethereum,solana,cardano,polkadot,ripple");
            // Ensure data is an array before setting
            setPrices(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching prices:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let isMounted = true;

        const loadData = async () => {
            if (!isMounted) return;
            await fetchPrices();
        };

        loadData();
        
        // Auto-refresh every 60 seconds
        const interval = setInterval(() => {
            if (isMounted) fetchPrices();
        }, 60000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Market Overview</h1>
                <p>Real-time cryptocurrency insights.</p>
            </header>

            {loading && prices.length === 0 ? (
                <div className="loading">Initializing market data...</div>
            ) : (
                <div className="crypto-grid">
                    {prices.map((crypto) => (
                        <div key={crypto.name} className="crypto-card">
                            <div className="crypto-info">
                                <span className="crypto-name">{crypto.name || 'Cryptocurrency'}</span>
                                <span className="crypto-symbol">{(crypto.name || '').toUpperCase()}</span>
                            </div>
                            <div className="crypto-price-section">
                                <span className="crypto-price">
                                    ${(crypto.usdPrice || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default CryptoDashboard;
