import { useEffect, useMemo, useState, useId } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Path, Rect, G, ClipPath, Defs } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';

/*
 * The app icon, drawn live so its flags can wave. Same geometry as
 * scripts/generate-brand-assets.js ("The Hand": three waving flags held like
 * cards, a cross on the front one). Keep the two in step.
 */

const W = 400, H = 272, ANGLE = 24, DX = 150, DY = 72;
const X = 512 - W / 2, Y = 512 - H / 2 - 24, CY = Y + H / 2;
const REST_WAVE = 70;
/** How far the wave swings either side of rest while it settles. */
const SWING = 38;
const WAVE_MS = 3100;
/** Gusts of wind over the wave, each one a little weaker. */
const GUSTS = 3;

// A waving edge: an S-curve with amplitude a
const edge = (x: number, y: number, w: number, a: number, back?: boolean) =>
  back
    ? `C ${x + (2 * w) / 3} ${y + a} ${x + w / 3} ${y - a} ${x} ${y}`
    : `C ${x + w / 3} ${y - a} ${x + (2 * w) / 3} ${y + a} ${x + w} ${y}`;
const flagPath = (x: number, y: number, w: number, h: number, a: number) =>
  `M ${x} ${y} ${edge(x, y, w, a)} L ${x + w} ${y + h} ${edge(x, y + h, w, a, true)} Z`;

interface Props {
  size: number;
  /** Change to wave again (each time Home is shown). */
  waveKey?: number;
}

/**
 * The icon at any size. On mount (and whenever waveKey changes) the flags
 * catch a little wind, then settle into the icon's shape. Still with Reduce Motion.
 */
export default function BrandMark({ size, waveKey = 0 }: Props) {
  const { colors } = useTheme();
  const reduceMotion = useReduceMotion();
  const clipId = `mark${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [wave, setWave] = useState(REST_WAVE);

  useEffect(() => {
    if (reduceMotion) { setWave(REST_WAVE); return; }
    // A damped swing: a few gusts that die away to the resting wave.
    // The path itself changes, so this runs on JS; it is short and small.
    const t = new Animated.Value(0);
    const id = t.addListener(({ value }) => {
      setWave(REST_WAVE + SWING * Math.sin(value * Math.PI * 2 * GUSTS) * (1 - value));
    });
    const run = Animated.timing(t, { toValue: 1, duration: WAVE_MS, easing: Easing.linear, useNativeDriver: false });
    run.start(() => setWave(REST_WAVE));
    return () => { run.stop(); t.removeListener(id); };
  }, [waveKey, reduceMotion]);

  const tile = colors.accentBlock;
  const ink = colors.accentInk;
  const shapes = useMemo(() => {
    const d = flagPath(X, Y, W, H, wave);
    const tBand = H * 0.22;
    const band = `M ${X - 40} ${CY - tBand / 2} ${edge(X - 40, CY - tBand / 2, W + 80, wave)} L ${X + W + 40} ${CY + tBand / 2} ${edge(X - 40, CY + tBand / 2, W + 80, wave, true)} Z`;
    return { d, band, tBand };
  }, [wave]);

  const body = (d: string) => (
    <>
      <Path d={d} fill="none" stroke={tile} strokeWidth={60} strokeLinejoin="round" />
      <Path d={d} fill={ink} stroke={ink} strokeWidth={28} strokeLinejoin="round" />
    </>
  );

  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024">
      <Defs>
        <ClipPath id={clipId}><Path d={shapes.d} /></ClipPath>
      </Defs>
      <Rect width={1024} height={1024} rx={229} fill={tile} />
      {[-1, 1].map((s) => (
        <G key={s} transform={`translate(${s * DX} ${DY}) rotate(${s * ANGLE} 512 ${CY})`}>
          {body(shapes.d)}
        </G>
      ))}
      {body(shapes.d)}
      <G clipPath={`url(#${clipId})`}>
        <Path d={shapes.band} fill={tile} />
        <Rect x={X + W * 0.3} y={Y - 100} width={shapes.tBand} height={H + 200} fill={tile} />
      </G>
    </Svg>
  );
}
