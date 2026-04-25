---
name: cryptomarket-react-integration
description: Expert guidance for consuming the Cryptomarket Spring Boot API from a React application using Vite and Axios.
---

# Cryptomarket React Integration Skill

Expert guidance for consuming the Cryptomarket Spring Boot API from a React application using Vite and Axios.

## Prerequisites
- React 18+ (Vite recommended)
- Axios (`npm install axios`)
- Access to the Cryptomarket API and its `X-API-KEY`.

## Instructions

### 1. Environment Configuration
Store your API key and base URL in a `.env` file to keep them secure and configurable.
```env
VITE_CRYPTOMARKET_API_URL=http://localhost:8080/api
VITE_CRYPTOMARKET_API_KEY=my-secret-api-key
```

### 2. Axios Instance Setup
Create a centralized Axios instance to automatically include the `X-API-KEY` header and handle base URLs.

```typescript
// src/api/cryptoClient.ts
import axios from 'axios';

const cryptoClient = axios.create({
  baseURL: import.meta.env.VITE_CRYPTOMARKET_API_URL,
  headers: {
    'X-API-KEY': import.meta.env.VITE_CRYPTOMARKET_API_KEY,
    'Content-Type': 'application/json',
  },
});

export default cryptoClient;
export { cryptoClient };
```

### 3. API Service Methods
Implement methods for both single and batch price fetching.

```typescript
// src/services/cryptoService.ts
import { cryptoClient } from '../api/cryptoClient';

export interface CryptoPrice {
  name: string;
  usdPrice: number;
  arsPrice: number;
}

export const getPrice = async (symbol: string): Promise<CryptoPrice> => {
  const response = await cryptoClient.get<CryptoPrice>('/price', {
    params: { symbol },
  });
  return response.data;
};

export const getPrices = async (symbols: string[]): Promise<CryptoPrice[]> => {
  const response = await cryptoClient.get<CryptoPrice[]>('/prices', {
    params: { symbols: symbols.join(',') },
  });
  return response.data;
};
```

### 4. Implementation in Components
Use hooks to manage the state and fetch data.

```tsx
import { useEffect, useState } from 'react';
import { getPrices, CryptoPrice } from './services/cryptoService';

export const CryptoDashboard = () => {
  const [prices, setPrices] = useState<CryptoPrice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const data = await getPrices(['bitcoin', 'ethereum', 'tether']);
        setPrices(data);
      } catch (error) {
        console.error('Failed to fetch crypto prices', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
  }, []);

  if (loading) return <div>Loading prices...</div>;

  return (
    <div className="crypto-grid">
      {prices.map(price => (
        <div key={price.name} className="crypto-card">
          <h3>{price.name.toUpperCase()}</h3>
          <p>Price USD: ${price.usdPrice.toFixed(2)}</p>
          <p>Price ARS: ${price.arsPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
      ))}
    </div>
  );
};
```

## Best Practices
- **Batching**: Always prefer the `/api/prices` endpoint when displaying lists to minimize network requests and optimize USD/ARS conversion overhead.
- **Error Handling**: Implement global Axios interceptors for handling `401 Unauthorized` errors (invalid API key).
- **CORS**: Ensure the Spring Boot backend allows the origin (e.g., `http://localhost:5173`) in its `SecurityConfig`.
