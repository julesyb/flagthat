import { useState, useMemo, useEffect } from 'react';
import { StyleSheet, View, Text, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import ZoomControls from './ZoomControls';
import { fontSize, borderRadius, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { boxOf, viewAround, viewBoxString } from '../utils/worldMap';

interface MapImageProps {
  countryCode: string;
  size?: 'small' | 'medium' | 'large' | 'hero';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /** Other countries to colour in, each with its own colour (Neighbours). The view widens to take in the close ones. */
  highlights?: { id: string; color: string }[];
  /** One highlighted country to single out; the rest of the highlights go quiet. */
  focusId?: string | null;
}

/** Frame shape (width / height) per size. */
const ASPECT = { small: 1, medium: 1, large: 1.4, hero: 1.4 };
const FIXED = { small: 64, medium: 120, large: 280 };

/** How much of the world fits across the frame, in map units (the world is 1000 wide). */
const MIN_SPAN = 15;
const MAX_SPAN = WORLD_VIEWBOX.width;
const ZOOM_STEP = 2;

/** Highlights further than this from the country (in map units) don't stretch the view; zoom out to find them. */
const NEAR = 160;

/** A country this narrow on screen gets a ring so it can be found. */
const RING_BELOW = 0.04;

/** Room around a group of highlights, and how far it sits left of centre (a share of the frame) so the zoom buttons don't cover it. */
const GROUP_MARGIN = 1.35;
const GROUP_SHIFT = 0.07;
/** Highlights are tinted, with their edge in full colour, so the map stays calm. */
const HIGHLIGHT_OPACITY = 0.45;

const ids = Object.keys(COUNTRY_SHAPES);

/**
 * The country on a map of the world, drawn from bundled outlines (Natural
 * Earth), so it works offline, follows the theme and needs no map service.
 */
export default function MapImage({ countryCode, size = 'hero', style, accessibilityLabel, highlights, focusId }: MapImageProps) {
  const { colors, isDark } = useTheme();
  // Land a step off the sea in each theme
  const land = isDark ? colors.lineControl : colors.surfaceSecondary;
  const styles = useMemo(() => createStyles(colors), [colors]);
  const id = countryCode.toLowerCase();
  const own = boxOf(id);
  const aspect = ASPECT[size];
  const interactive = size === 'hero' || size === 'large';
  const colorOf = useMemo(() => new Map((highlights ?? []).map((h) => [h.id.toLowerCase(), h.color])), [highlights]);

  // The country plus its close highlights, so every neighbour starts in view
  const box = useMemo(() => {
    if (!own) return null;
    let minX = own.x, minY = own.y, maxX = own.x + own.w, maxY = own.y + own.h;
    const cx = own.x + own.w / 2, cy = own.y + own.h / 2;
    for (const h of colorOf.keys()) {
      const b = boxOf(h);
      if (!b || Math.hypot(b.x + b.w / 2 - cx, b.y + b.h / 2 - cy) > NEAR) continue;
      minX = Math.min(minX, b.x); minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.w); maxY = Math.max(maxY, b.y + b.h);
    }
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }, [own, colorOf]);

  // Start with the country taking about a third of the frame, or the whole group with a margin
  const startSpan = useMemo(() => {
    if (!box) return MAX_SPAN;
    const fit = Math.max(box.w, box.h * aspect) * (colorOf.size ? GROUP_MARGIN : 3.5);
    return Math.min(MAX_SPAN, Math.max(fit, 40));
  }, [box, aspect, colorOf]);
  const [span, setSpan] = useState(startSpan);
  useEffect(() => { setSpan(startSpan); }, [startSpan]);

  const label = accessibilityLabel ?? t('a11y.mapImage');
  const frameSize = size === 'hero'
    ? { width: '100%' as const, aspectRatio: aspect }
    : { width: FIXED[size], aspectRatio: aspect };

  if (!box || !own) {
    return (
      <View style={[styles.frame, styles.fallback, frameSize, style]} accessible accessibilityRole="image" accessibilityLabel={label}>
        <Text style={styles.fallbackText}>-</Text>
      </View>
    );
  }

  const view = viewAround(box.x + box.w / 2 + (colorOf.size ? span * GROUP_SHIFT : 0), box.y + box.h / 2, span, aspect);
  // Outlines stay hairline-thin at every zoom
  const stroke = span / 700;
  const needsRing = Math.max(own.w, own.h) / span < RING_BELOW;
  const highlightOf = (c: string) => (c !== id && (!focusId || focusId.toLowerCase() === c) ? colorOf.get(c) : undefined);
  const edge = isDark ? colors.surface : colors.line;
  // Tiny highlighted countries get a ring in their colour so they can be found
  const tinyHighlights = [...colorOf.entries()].filter(([c]) => {
    const b = boxOf(c);
    return b && (!focusId || focusId.toLowerCase() === c) && Math.max(b.w, b.h) / span < RING_BELOW;
  });
  const dot = COUNTRY_DOTS[id];

  const canZoomIn = span > MIN_SPAN;
  const canZoomOut = span < MAX_SPAN;
  const zoomIn = () => setSpan((s) => Math.max(MIN_SPAN, s / ZOOM_STEP));
  const zoomOut = () => setSpan((s) => Math.min(MAX_SPAN, s * ZOOM_STEP));

  return (
    <View style={[styles.frame, frameSize, style]}>
      <View style={StyleSheet.absoluteFill} accessible accessibilityRole="image" accessibilityLabel={label}>
        <Svg width="100%" height="100%" viewBox={viewBoxString(view)} preserveAspectRatio="xMidYMid slice">
          {ids.map((c) => {
            const highlight = highlightOf(c);
            return (
              <Path
                key={c}
                d={COUNTRY_SHAPES[c]}
                fill={c === id ? colors.accentBlock : highlight ?? land}
                fillOpacity={highlight ? HIGHLIGHT_OPACITY : 1}
                stroke={c === id ? colors.accentMark : highlight ?? edge}
                strokeWidth={highlight ? stroke * 2 : stroke}
              />
            );
          })}
          {dot ? (
            <Circle cx={dot[0]} cy={dot[1]} r={span / 120} fill={colors.accentBlock} />
          ) : null}
          {tinyHighlights.map(([c, color]) => {
            const b = boxOf(c)!;
            return (
              <Circle key={c} cx={b.x + b.w / 2} cy={b.y + b.h / 2} r={span / 40} fill="none" stroke={color} strokeWidth={stroke * 2.5} />
            );
          })}
          {needsRing || dot ? (
            <Circle
              cx={own.x + own.w / 2}
              cy={own.y + own.h / 2}
              r={span / 25}
              fill="none"
              stroke={colors.accentMark}
              strokeWidth={stroke * 2.5}
            />
          ) : null}
        </Svg>
      </View>

      {interactive ? (
        <ZoomControls canZoomIn={canZoomIn} canZoomOut={canZoomOut} onZoomIn={zoomIn} onZoomOut={zoomOut} />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => {
  return StyleSheet.create({
    frame: {
      overflow: 'hidden',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.md,
    },
    fallback: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    fallbackText: {
      fontSize: fontSize.body,
      color: colors.textTertiary,
    },
  });
};
