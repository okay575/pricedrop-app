export function generateChartPoints(
  prices: number[],
  width: number,
  height: number
): string {
  if (prices.length < 2) return '';

  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);
  const range = maxPrice - minPrice || 1;

  const points = prices.map((price, i) => {
    const x = (i / (prices.length - 1)) * width;
    const y = height - ((price - minPrice) / range) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return points.join(' ');
}

export function generatePathD(
  prices: number[],
  width: number,
  height: number
): string {
  if (prices.length < 2) return '';

  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);
  const range = maxPrice - minPrice || 1;

  return prices.map((price, i) => {
    const x = (i / (prices.length - 1)) * width;
    const y = height - ((price - minPrice) / range) * height;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
}