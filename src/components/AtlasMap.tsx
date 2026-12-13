import { memo, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import ZoomControls from './ZoomControls';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, borderRadius } from '../utils/theme';
import { alpha } from '../utils/color';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { Box, viewBoxString, countryAt, regionView } from '../utils/worldMap';
import { useMapView } from '../hooks/useMapView';
import { CountryStanding } from '../utils/atlas';
import { RegionId } from '../types';

interface Props {
  standings: Record<string, { standing: CountryStanding }>;
  /** Zoom to one region, or show the whole world. */
  region: RegionId | 'all';
  selected?: string | null;
  /** A country tapped, or null for a tap on the sea. */
  onSelect?: (id: string | null) => void;
  /** What a screen reader says for the map as a whole. */
  label?: string;
  /**
   * A small picture of the whole world inside a card (Home): no frame, no
   * taps, cropped to the land so it reads at a glance.
   */
  preview?: boolean;
}

/** The preview's crop: the world without the empty polar strips. */
const PREVIEW_BOX: Box = { x: 0, y: 30, w: WORLD_VIEWBOX.width, h: 470 };

/** The map frame's shape on screen: taller than the world so regions fill it. */
const FRAME_ASPECT = 4 / 3;

/**
 * The atlas as a map: every country tinted by how well the player knows its
 * flag. Drawn from bundled outlines (Natural Earth), so it works offline and
 * follows the theme.
 *
 * The drawing takes no touches (like the Home preview). One handler on the
 * frame does it all (`useMapView`): a tap finds the country under the finger
 * from the outlines (`countryAt`), a drag moves, a pinch zooms.
 */
/** How near a tap must land to a dot country, in pixels. */
const DOT_REACH_PX = 14;

/**
 * One country, memoised so a drag or pinch, which only moves the view,
 * redraws none of them.
 */
const CountryShape = memo(function CountryShape({ d, fill, stroke, strokeWidth }: {
  d: string;
  fill: string;
  stroke: string;
  /** Only the picked country sets its own; the rest take the group's. */
  strokeWidth?: number;
}) {
  return <Path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
});

export default function AtlasMap({ standings, region, selected = null, onSelect, label, preview = false }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const base = useMemo(() => (preview ? PREVIEW_BOX : regionView(region, FRAME_ASPECT)), [region, preview]);
  const interactive = !preview && !!onSelect;
  const { view, unitsPerPx, frameRef, onLayout, panHandlers, canZoomIn, canZoomOut, zoomIn, zoomOut } = useMapView({
    base,
    fixed: preview,
    interactive,
    onTap: (p, upp) => onSelect?.(countryAt(p.x, p.y, DOT_REACH_PX * upp)),
  });
  const stroke = unitsPerPx * (preview ? 0.6 : 0.9);

  const learningFill = alpha(colors.accentBlock, 0.45);
  // Land a clear step off the sea, so borders between countries read
  const landFill = isDark ? colors.lineControl : colors.line;
  const ground = colors.surface;
  const fill = (id: string) => {
    const st = standings[id]?.standing ?? 'new';
    if (st === 'known') return colors.accentBlock;
    // A half-strength amber reads as "on the way" in both themes
    if (st === 'learning' || st === 'fading') return learningFill;
    return landFill;
  };
  const ids = Object.keys(COUNTRY_SHAPES);

  return (
    <View
      ref={frameRef}
      style={preview ? styles.preview : styles.frame}
      pointerEvents={preview ? 'none' : 'box-none'}
      importantForAccessibility={preview ? 'no-hide-descendants' : 'auto'}
      accessibilityElementsHidden={preview}
      onLayout={onLayout}
    >
      {/* The touch layer: the map under it is a picture */}
      <View
        style={StyleSheet.absoluteFill}
        accessible={!!label}
        accessibilityRole="image"
        accessibilityLabel={label}
        {...panHandlers}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox={viewBoxString(view)}
          preserveAspectRatio="xMidYMid meet"
          pointerEvents="none"
        >
          {/* The hairline is set once on the group, so zooming changes one prop, not every country */}
          <G strokeWidth={stroke}>
            {ids.map((id) => (
              <CountryShape
                key={id}
                d={COUNTRY_SHAPES[id]}
                fill={fill(id)}
                stroke={id === selected ? colors.text : ground}
                strokeWidth={id === selected ? stroke * 2.5 : undefined}
              />
            ))}
            {Object.entries(COUNTRY_DOTS).map(([id, [x, y]]) => (
              <Circle
                key={id}
                cx={x}
                cy={y}
                r={unitsPerPx * 4}
                fill={fill(id)}
                stroke={id === selected ? colors.text : colors.lineControl}
                strokeWidth={stroke}
              />
            ))}
          </G>
        </Svg>
      </View>
      {!preview && (
        <ZoomControls canZoomIn={canZoomIn} canZoomOut={canZoomOut} onZoomIn={zoomIn} onZoomOut={zoomOut} />
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    frame: {
      width: '100%',
      aspectRatio: FRAME_ASPECT,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
    },
    preview: {
      width: '100%',
      aspectRatio: PREVIEW_BOX.w / PREVIEW_BOX.h,
    },
  });
