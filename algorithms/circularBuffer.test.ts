import { CircularBuffer } from './circularBuffer';

describe('CircularBuffer', () => {
  test('stores values correctly', () => {
    const buffer = new CircularBuffer(5);
    buffer.push(100);
    buffer.push(200);
    expect(buffer.getAll()).toEqual([100, 200]);
  });

  test('overwrites oldest value when full', () => {
    const buffer = new CircularBuffer(3);
    buffer.push(1);
    buffer.push(2);
    buffer.push(3);
    buffer.push(4);
    expect(buffer.getAll().length).toBe(3);
    expect(buffer.getAll()).toContain(4);
  });

  test('getCount returns correct number', () => {
    const buffer = new CircularBuffer(5);
    buffer.push(10);
    buffer.push(20);
    expect(buffer.getCount()).toBe(2);
  });

  test('handles single item', () => {
    const buffer = new CircularBuffer(5);
    buffer.push(999);
    expect(buffer.getAll()).toEqual([999]);
  });

  test('getWithinTimeWindow returns only recent items', () => {
    const buffer = new CircularBuffer(5);
    const oldTime = Date.now() - 200000;
    buffer.push(100, oldTime);
    buffer.push(200, Date.now());
    const recent = buffer.getWithinTimeWindow(60000);
    expect(recent).toContain(200);
    expect(recent).not.toContain(100);
  });
});