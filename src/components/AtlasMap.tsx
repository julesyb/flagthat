import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, borderRadius } from '../utils/theme';
import { alpha } from '../utils/color';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { Box, WORLD_BOX, boxOf, fitAspect, viewBoxString } from '../utils/worldMap';
import { CountryStanding } from '../utils/atlas';
import { getFlagsForCategory } from '../data';
import { BaselineRegionId } from '../types';

interface Props {
  standings: Record<string, { standing: CountryStanding }>;
  /** Zoom to one region, or show the whole world. */
  region: BaselineRegionId | 'all';
  selected?: string | null;
  /** A country tapped, or null for a tap on the sea. */
  onSelect?: (id: string | null) => void;
  /** Countries named by the screen reader label on each shape. */
  labelFor?: (id: string) => string;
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
 * The view for a region: the middle of its countries' centres (trimmed so a
 * far-flung country such as Russia or an island chain doesn't flatten the
 * zoom), padded, kept to the map's shape.
 */
function regionView(region: BaselineRegionId | 'all'): Box {
  const world = WORLD_BOX;
  if (region === 'all') return fitAspect(world, FRAME_ASPECT);
  const centres = getFlagsForCategory(region)
    .map((f) => boxOf(f.id))
    .filter((b): b is Box => !!b)
    .map((b) => [b.x + b.w / 2, b.y + b.h / 2] as const);
  if (centres.length === 0) return world;
  const xs = centres.map((c) => c[0]).sort((a, b) => a - b);
  const ys = centres.map((c) => c[1]).sort((a, b) => a - b);
  const pick = (arr: number[], q: number) => arr[Math.min(arr.length - 1, Math.max(0, Math.round(q * (arr.length - 1))))];
  // Trim the outer 10% so Russia's far east or a distant island doesn't widen the view
  const x0 = pick(xs, 0.1), x1 = pick(xs, 0.9), y0 = pick(ys, 0.05), y1 = pick(ys, 0.95);
  const pad = 30;
  return fitAspect({ x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2 }, FRAME_ASPECT);
}

/**
 * The atlas as a map: every country tinted by how well the player knows its
 * flag. Drawn from bundled outlines (Natural Earth), so it works offline and
 * follows the theme.
 */
export default function AtlasMap({ standings, region, selected = null, onSelect, labelFor, preview = false }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const view = useMemo(() => (preview ? PREVIEW_BOX : regionView(region)), [region, preview]);
  const learningFill = alpha(colors.accentBlock, 0.45);
  // On a card the land needs a little more weight to read: the control edge in
  // dark mode, the hairline grey in light (the light control edge is too dark)
  const landFill = preview ? (isDark ? colors.lineControl : colors.line) : colors.surfaceSecondary;
  const ground = preview ? colors.surface : colors.background;
  const fill = (id: string) => {
    const s = standings[id]?.standing ?? 'new';
    if (s === 'known') return colors.accentBlock;
    // A half-strength amber reads as "on the way" in both themes
    if (s === 'learning' || s === 'fading') return learningFill;
    return landFill;
  };
  // Lines scale with the zoom so outlines stay hairline-thin
  const stroke = Math.max(0.3, view.w / WORLD_VIEWBOX.width) * 0.8;
  const ids = Object.keys(COUNTRY_SHAPES);

  return (
    <View
      style={preview ? styles.preview : styles.frame}
      pointerEvents={preview ? 'none' : 'auto'}
      importantForAccessibility={preview ? 'no-hide-descendants' : 'auto'}
      accessibilityElementsHidden={preview}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox={viewBoxString(view)}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* The sea: tapping it clears the picked country */}
        {onSelect && (
          <Rect x={view.x} y={view.y} width={view.w} height={view.h} fill="transparent" onPress={() => onSelect(null)} />
        )}
        <G>
          {ids.map((id) => (
            <Path
              key={id}
              d={COUNTRY_SHAPES[id]}
              fill={fill(id)}
              stroke={id === selected ? colors.text : ground}
              strokeWidth={id === selected ? stroke * 3 : stroke}
              onPress={onSelect ? () => onSelect(id) : undefined}
              accessibilityLabel={labelFor?.(id)}
            />
          ))}
          {Object.entries(COUNTRY_DOTS).map(([id, [x, y]]) => (
            <Circle
              key={id}
              cx={x}
              cy={y}
              r={stroke * 4}
              fill={fill(id)}
              stroke={id === selected ? colors.text : colors.lineControl}
              strokeWidth={stroke}
              onPress={onSelect ? () => onSelect(id) : undefined}
              accessibilityLabel={labelFor?.(id)}
            />
          ))}
        </G>
      </Svg>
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
