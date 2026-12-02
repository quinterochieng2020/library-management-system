import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const due = new Date('2026-01-10T12:00:00Z');

  it('returns 0 for an on-time return', () => {
    expect(calculateFine(due, new Date('2026-01-09T08:00:00Z'), 0.5)).toBe(0);
  });

  it('returns 0 when returned exactly on the due date', () => {
    expect(calculateFine(due, due, 0.5)).toBe(0);
  });

  it('charges per day for a late return', () => {
    expect(calculateFine(due, new Date('2026-01-15T12:00:00Z'), 0.5)).toBe(2.5);
  });

  it('rounds a partial late day up to a full day', () => {
    expect(calculateFine(due, new Date('2026-01-10T13:00:00Z'), 2)).toBe(2);
  });

  it('rejects a negative rate', () => {
    expect(() => calculateFine(due, due, -1)).toThrow(RangeError);
  });
});
