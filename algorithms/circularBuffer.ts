export class CircularBuffer {
  private buffer: number[];
  private timestamps: number[];
  private size: number;
  private head: number = 0;
  private count: number = 0;

  constructor(size: number) {
    this.size = size;
    this.buffer = new Array(size).fill(0);
    this.timestamps = new Array(size).fill(0);
  }

  // Add a new price to the buffer
  push(value: number, timestamp: number = Date.now()) {
    this.buffer[this.head] = value;
    this.timestamps[this.head] = timestamp;
    this.head = (this.head + 1) % this.size; // wrap around
    if (this.count < this.size) this.count++;
  }

  // Get all stored prices
  getAll(): number[] {
    return this.buffer.slice(0, this.count);
  }

  // Get prices within last N milliseconds
  getWithinTimeWindow(milliseconds: number): number[] {
    const now = Date.now();
    const result: number[] = [];
    for (let i = 0; i < this.count; i++) {
      if (now - this.timestamps[i] <= milliseconds) {
        result.push(this.buffer[i]);
      }
    }
    return result;
  }

  getCount(): number {
    return this.count;
  }
}