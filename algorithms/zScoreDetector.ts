export function detectPriceDrop(prices: number[]): boolean {
  if (prices.length < 3) return false; // need enough data

  const mean = prices.reduce((a, b) => a + b, 0) / prices.length;

  const variance = prices.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / prices.length;

  const stdDev = Math.sqrt(variance);

  if (stdDev === 0) return false; // all prices are the same

  const latest = prices[prices.length - 1];
  const zScore = (latest - mean) / stdDev;

  return zScore < -1.5; // price dropped 1.5 std deviations below average
}

export function calculateMean(prices: number[]): number {
  return prices.reduce((a, b) => a + b, 0) / prices.length;
}

export function calculateStdDev(prices: number[]): number {
  const mean = calculateMean(prices);
  const variance = prices.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / prices.length;
  return Math.sqrt(variance);
}