import { getTimeString, getTimeDiff } from '../src/formatters';
import { expect } from 'chai';

// Prop#12342
describe('formatters', () => {
  it('formats time strings', () => {
    expect(getTimeString(new Date(2019, 11, 3, 16, 4, 42, 10))).to.eql(
      '2019-12-03 16:04:42',
    );
  });
  it('Creates human readable times differences', () => {
    const startTimeInMsSinceEpoch = 1575410562487;
    const startTime = new Date(startTimeInMsSinceEpoch);
    expect(
      getTimeDiff(new Date(startTimeInMsSinceEpoch + 17), startTime),
    ).to.eql('17ms');
    expect(
      getTimeDiff(new Date(startTimeInMsSinceEpoch + 132), startTime),
    ).to.eql('132ms');
    expect(
      getTimeDiff(new Date(startTimeInMsSinceEpoch + 1024), startTime),
    ).to.eql('1.02s');
    expect(
      getTimeDiff(
        new Date(startTimeInMsSinceEpoch + 60 * 1000 * 2 + 1821),
        startTime,
      ),
    ).to.eql('2m 1.82s');
    expect(
      getTimeDiff(
        new Date(startTimeInMsSinceEpoch + 60 * 60 * 1000 * 2 + 1821),
        startTime,
      ),
    ).to.eql('2h 0m 2s');
    expect(
      getTimeDiff(
        new Date(
          startTimeInMsSinceEpoch +
            24 * 60 * 60 * 1000 +
            60 * 60 * 1000 * 2 +
            60 * 1000 * 18,
        ),
        startTime,
      ),
    ).to.eql('1d 2h 18m');
  });
  it('carries rounded seconds into the next unit', () => {
    const start = new Date(1575410562487);
    const after = (ms: number) =>
      getTimeDiff(new Date(start.getTime() + ms), start);
    expect(after(59999)).to.eql('1m 0.00s');
    expect(after(60 * 1000 + 59999)).to.eql('2m 0.00s');
    expect(after(60 * 60 * 1000 - 1)).to.eql('1h 0m 0s');
    expect(after(60 * 60 * 1000 + 59600)).to.eql('1h 1m 0s');
    expect(after(24 * 60 * 60 * 1000 - 1)).to.eql('1d 0h 0m');
  });
});
