import { memo, useMemo } from 'react';
import { View, StyleSheet, Platform, type ViewStyle } from 'react-native';
import Svg, { Path, Circle, G, Line } from 'react-native-svg';
import ZoomControls from './ZoomControls';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, borderRadius } from '../utils/theme';
import { COUNTRY_SHAPES, COUNTRY_DOTS } from '../data/worldShapes';
import { Box, WORLD_BOX, fitAspect, viewBoxString } from '../utils/worldMap';
import { useMapView } from '../hooks/useMapView';

export type MapPoint = { x: number; y: number };

interface Props {
  /** What the map shows before any zoom, in map units. It is widened to the frame's shape. */
  base: Box;
  /** Draw the lines between countries. Without them the land is one piece (Where am I? on Medium). */
  borders?: boolean;
  /** The country picked, not yet guessed. */
  picked?: string | null;
  /** Countries guessed wrong. */
  missed?: readonly string[];
  /** The answer, once it is shown. */
  answer?: string | null;
  /** Where the player's pin is. */
  pin?: MapPoint | null;
  /** The place being looked for, once it is shown (a city). */
  target?: MapPoint | null;
  /** Draw a line from the pin to here (the answer). */
  lineTo?: MapPoint | null;
  /** A tap, as a point on the map, with how many map units a screen pixel covers. Leave out for a still map. */
  onTap?: (point: MapPoint, unitsPerPx: number) => void;
  /** What a screen reader says for the map. */
  label: string;
  /** The frame's width over its height. A phone's tall page takes a squarer map than the default. */
  aspect?: number;
}

/** The map frame's shape on screen. */
export const GUESS_MAP_ASPECT = 3 / 2;
/** The pin's size on screen, whatever the zoom: its path is drawn 18 wide and 28 tall. */
const PIN_SCALE = 1.15;
const PIN_PATH = 'M0 0 C -3 -8 -9 -12 -9 -19 A 9 9 0 1 1 9 -19 C 9 -12 3 -8 0 0 Z';

/** One country, memoised so a drag or pinch, which only moves the view, redraws none of them. */
const CountryShape = memo(function CountryShape({ d, fill, stroke, strokeWidth }: { d: string; fill: string; stroke: string; strokeWidth?: number }) {
  return <Path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
});

const ids = Object.keys(COUNTRY_SHAPES);

/**
 * A map to answer on: tap to pick a country or drop a pin, drag to move, pinch
 * to zoom (`useMapView`, as on the Atlas). The drawing is one picture with one
 * touch layer over it.
 */
export default function GuessMap({ base, borders = true, picked = null, missed, answer = null, pin, target, lineTo, onTap, label, aspect = GUESS_MAP_ASPECT }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const frameStyle = useMemo(() => [styles.frame, { aspectRatio: aspect }], [styles, aspect]);
  const fitted = useMemo(() => fitAspect(base, aspect), [base, aspect]);
  const { view, unitsPerPx, frameRef, onLayout, panHandlers, canZoomIn, canZoomOut, zoomIn, zoomOut } = useMapView({
    base: fitted,
    bounds: WORLD_BOX,
    interactive: !!onTap,
    holdTouch: true,
    onTap,
  });
  const stroke = unitsPerPx * 0.9;
  // Land a clear step off the sea, so borders between countries read
  const land = isDark ? colors.lineControl : colors.line;
  const ground = colors.surface;
  const missedSet = useMemo(() => new Set(missed ?? []), [missed]);
  const marked = (id: string) => id === answer || id === picked || missedSet.has(id);
  const fillOf = (id: string) => (id === answer ? colors.accentBlock : id === picked ? colors.accentSoft : missedSet.has(id) ? colors.track : land);
  const edgeOf = (id: string) => (id === answer || id === picked ? colors.accentMark : ground);
  const dotOf = (id: string): MapPoint | null => (COUNTRY_DOTS[id] ? { x: COUNTRY_DOTS[id][0], y: COUNTRY_DOTS[id][1] } : null);

  return (
    <View ref={frameRef} style={frameStyle} onLayout={onLayout} pointerEvents="box-none">
      {/* The touch layer: the map under it is a picture */}
      <View style={[StyleSheet.absoluteFill, onTap ? styles.touchLayer : null]} accessible accessibilityRole="image" accessibilityLabel={label} {...panHandlers}>
        <Svg width="100%" height="100%" viewBox={viewBoxString(view)} preserveAspectRatio="xMidYMid meet" pointerEvents="none">
          {/* The hairline is set once on the group, so zooming changes one prop, not every country */}
          <G strokeWidth={stroke}>
            {ids.map((id) => (
              // With no borders the edge takes the land's colour, which also closes the seams between countries
              <CountryShape key={id} d={COUNTRY_SHAPES[id]} fill={marked(id) ? fillOf(id) : land} stroke={borders ? ground : land} />
            ))}
            {/* Marked countries again on top, so a neighbour drawn later can't cover their edge */}
            {ids.filter(marked).map((id) => (
              <CountryShape key={`on-${id}`} d={COUNTRY_SHAPES[id]} fill={fillOf(id)} stroke={edgeOf(id)} strokeWidth={id === answer || id === picked ? stroke * 2 : undefined} />
            ))}
            {Object.keys(COUNTRY_DOTS).map((id) => {
              const dot = dotOf(id)!;
              return <Circle key={id} cx={dot.x} cy={dot.y} r={unitsPerPx * (marked(id) ? 5 : 3)} fill={fillOf(id)} stroke={marked(id) ? edgeOf(id) : borders ? colors.lineControl : land} />;
            })}
          </G>
          {pin && lineTo ? (
            <Line x1={pin.x} y1={pin.y} x2={lineTo.x} y2={lineTo.y} stroke={colors.text} strokeWidth={unitsPerPx * 1.5} strokeDasharray={`${unitsPerPx * 5} ${unitsPerPx * 4}`} />
          ) : null}
          {target ? (
            <Circle cx={target.x} cy={target.y} r={unitsPerPx * 6} fill={colors.accentBlock} stroke={colors.text} strokeWidth={unitsPerPx * 1.5} />
          ) : null}
          {pin ? (
            <G transform={`translate(${pin.x} ${pin.y}) scale(${unitsPerPx * PIN_SCALE})`}>
              <Path d={PIN_PATH} fill={colors.text} stroke={ground} strokeWidth={1.5} />
              <Circle cx={0} cy={-19} r={3.4} fill={ground} />
            </G>
          ) : null}
        </Svg>
      </View>
      {onTap ? <ZoomControls canZoomIn={canZoomIn} canZoomOut={canZoomOut} onZoomIn={zoomIn} onZoomOut={zoomOut} /> : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    // On the web a finger on the map is the map's, never the page's scroll
    touchLayer: Platform.OS === 'web' ? ({ touchAction: 'none' } as ViewStyle) : {},
    frame: {
      width: '100%',
      aspectRatio: GUESS_MAP_ASPECT,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
    },
  });
