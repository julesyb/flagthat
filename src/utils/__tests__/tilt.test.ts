import { TILT_START, TILT_REST, TILT_TRIGGER, TiltState, Tilt, facingFromZ, tiltStep } from '../tilt';

/** Feed a run of readings, collecting every tilt. */
function run(readings: number[], from: TiltState = TILT_START): { state: TiltState; tilts: Tilt[] } {
  let state = from;
  const tilts: Tilt[] = [];
  for (const facing of readings) {
    const step = tiltStep(state, facing);
    state = step.state;
    if (step.tilt) tilts.push(step.tilt);
  }
  return { state, tilts };
}

const hold = (facing: number, readings = 12) => Array<number>(readings).fill(facing);

describe('facingFromZ', () => {
  it('reads a phone lying face up as facing the ceiling on both platforms', () => {
    expect(facingFromZ(1, 'android')).toBe(1);
    expect(facingFromZ(-1, 'ios')).toBe(1);
  });

  it('reads a phone lying face down as facing the floor on both platforms', () => {
    expect(facingFromZ(-1, 'android')).toBe(-1);
    expect(facingFromZ(1, 'ios')).toBe(-1);
  });
});

describe('tiltStep', () => {
  it('counts a tip forward as down and a tip back as up', () => {
    expect(run([...hold(0), ...hold(-1)]).tilts).toEqual(['down']);
    expect(run([...hold(0), ...hold(1)]).tilts).toEqual(['up']);
  });

  it('counts one tilt however long the phone is held there', () => {
    expect(run([...hold(0), ...hold(-1, 100)]).tilts).toEqual(['down']);
  });

  it('needs the phone upright again before the next tilt', () => {
    const { tilts } = run([...hold(0), ...hold(-1), ...hold(0), ...hold(-1), ...hold(0), ...hold(1)]);
    expect(tilts).toEqual(['down', 'down', 'up']);
  });

  it('does not count going straight from down to up without stopping upright', () => {
    expect(run([...hold(0), ...hold(-1), ...hold(1)]).tilts).toEqual(['down']);
  });

  it('ignores a phone that starts lying flat until it has been held upright', () => {
    expect(run(hold(1, 50)).tilts).toEqual([]);
    expect(run([...hold(1, 50), ...hold(0), ...hold(1)]).tilts).toEqual(['up']);
  });

  it('ignores a single jolt', () => {
    expect(run([...hold(0), -1.5, ...hold(0)]).tilts).toEqual([]);
  });

  it('ignores a lean that stops short', () => {
    const lean = (TILT_REST + TILT_TRIGGER) / 2;
    expect(run([...hold(0), ...hold(-lean, 50), ...hold(lean, 50)]).tilts).toEqual([]);
  });
});
