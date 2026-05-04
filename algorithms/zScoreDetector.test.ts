import { detectPriceDrop, calculateMean, calculateStdDev } from './zScoreDetector';

describe('ZScoreDetector', () => {
  test('detects a significant price drop', () => {
    const prices = [1000, 1000, 1000, 1000, 1000, 200];
    expect(detectPriceDrop(prices)).toBe(true);
  });

  test('does not flag stable prices', () => {
    const prices = [1000, 1010, 990, 1005, 995, 1000];
    expect(detectPriceDrop(prices)).toBe(false);
  });

  test('returns false when not enough data', () => {
    expect(detectPriceDrop([1000, 900])).toBe(false);
  });

  test('returns false when all prices are the same', () => {
    expect(detectPriceDrop([500, 500, 500, 500])).toBe(false);
  });

  test('calculateMean returns correct average', () => {
    expect(calculateMean([100, 200, 300])).toBe(200);
  });

  test('calculateStdDev returns 0 for identical values', () => {
    expect(calculateStdDev([5, 5, 5])).toBe(0);
  });
});