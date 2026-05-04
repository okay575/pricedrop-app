import { generateChartPoints, generatePathD } from './svgChart';

describe('SVG Chart Generator', () => {
  test('generates correct number of points', () => {
    const prices = [100, 200, 150];
    const points = generateChartPoints(prices, 300, 100);
    expect(points.split(' ').length).toBe(3);
  });

  test('first point starts at x=0', () => {
    const prices = [100, 200, 300];
    const points = generateChartPoints(prices, 300, 100);
    expect(points.startsWith('0.0')).toBe(true);
  });

  test('returns empty string for less than 2 prices', () => {
    expect(generateChartPoints([100], 300, 100)).toBe('');
    expect(generatePathD([100], 300, 100)).toBe('');
  });
});