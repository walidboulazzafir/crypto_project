const USD_TO_MAD = 10.2;  // 1 USD = 10.2 MAD (example)

export const formatPriceMAD = (priceInUSD) => {
  const priceInMAD = priceInUSD * USD_TO_MAD;

  if (priceInMAD < 0.01) {
    return priceInMAD.toFixed(8);
  }

  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceInMAD);
};

export const formatMarketCapMAD = (marketCap) => {
 const marketCapMAD = marketCap * USD_TO_MAD;
 if (marketCapMAD >=1e12) return (marketCapMAD / 1e12).toFixed(2) + ' T MAD';
 if (marketCapMAD >=1e9) return (marketCapMAD / 1e9).toFixed(2) + ' B MAD';
 if (marketCapMAD >=1e6) return (marketCapMAD / 1e6).toFixed(2) + ' M MAD';
 return marketCapMAD.toLocaleString('fr-MA') + ' MAD';
};