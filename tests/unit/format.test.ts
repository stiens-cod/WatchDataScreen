import { describe, expect, it } from 'vitest';
import { formatCompactNumber, formatDateTime, formatPercent } from '../../src/utils/format';

describe('format utilities', () => {
  it('formats compact numbers', () => {
    expect(formatCompactNumber(286540)).toContain('万');
  });

  it('formats percentages with one decimal place', () => {
    expect(formatPercent(12.34)).toBe('12.3%');
  });

  it('formats datetime in zh-CN locale style', () => {
    const formatted = formatDateTime(new Date('2026-07-07T08:30:45'));
    expect(formatted).toContain('2026');
    expect(formatted).toContain('08:30:45');
  });
});
