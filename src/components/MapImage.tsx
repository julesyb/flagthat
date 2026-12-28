import { useState, useMemo, useEffect } from 'react';
import { StyleSheet, View, Text, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import ZoomControls from './ZoomControls';
import { fontSize, borderRadius, spacing, typography, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { boxOf, outlineOf, viewAround, viewBoxString } from '../utils/worldMap';

interface MapImageProps {
  countryCode: string;
  size?: 'small' | 'medium' | 'large' | 'hero';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /** Other countries to colour in, each with its own colour (Neighbours). The view widens to take in the close ones. */
  highlights?: { id: string; color: string }[];
  /** One highlighted country to single out; the rest of the highlights go quiet. */
  focusId?: string | null;
  /** Names the country on the map itself and gives it a strong outline, so it stands apart from the highlights. */
  countryLabel?: string;
}

/** Frame shape (width / height) per size. */
const ASPECT = { small: 1, medium: 1, large: 1.4, hero: 1.4 };
const FIXED = { small: 64, medium: 120, large: 280 };

/** How much of the world fits across the frame, in map units (the world is 1000 wide). */
const MIN_SPAN = 15;
const MAX_SPAN = WORLD_VIEWBOX.width;
const ZOOM_STEP = 2;

/**
 * How far around the country the opening view reaches for its highlights: map
 * units, or a share of the country's own size if that is more. Past it they run
 * off the edge, so Russia or an overseas border can't shrink the country to a speck.
 */
const REACH_MIN = 60;
const REACH_SHARE = 1.5;

/** A country this narrow on screen gets a ring so it can be found. */
const RING_BELOW = 0.04;

/** Room around a group of highlights, and how far it sits left of centre (a share of the frame) so the zoom buttons don't cover it. */
const GROUP_MARGIN = 1.35;
const GROUP_SHIFT = 0.07;
/** Highlights are tinted, with their edge in full colour, so the map stays calm. */
const HIGHLIGHT_OPACITY = 0.45;

/** The named country's outline, in hairlines, and how much of the country its name may cover. */
const OUTLINE_WEIGHT = 4;
const LABEL_FIT = 1.05;
/** The tip under a name that sits above its country, pointing at it. */
const TIP = spacing.sm;

const ids = Object.keys(COUNTRY_SHAPES);

/**
 * The country on a map of the world, drawn from bundled outlines (Natural
 * Earth), so it works offline, follows the theme and needs no map service.
 */
export default function MapImage({ countryCode, size = 'hero', style, accessibilityLabel, highlights, focusId, countryLabel }: MapImageProps) {
  const { colors, isDark } = useTheme();
  // Land a step off the sea in each theme
  const land = isDark ? colors.lineControl : colors.surfaceSecondary;
  const styles = useMemo(() => createStyles(colors), [colors]);
  const id = countryCode.toLowerCase();
  // Among highlights, only the main land counts: France without French Guiana
  const own = (highlights ? outlineOf(id)?.box : null) ?? boxOf(id);
  const aspect = ASPECT[size];
  const interactive = size === 'hero' || size === 'large';
  const colorOf = useMemo(() => new Map((highlights ?? []).map((h) => [h.id.toLowerCase(), h.color])), [highlights]);

  // The country plus its close highlights, so every neighbour starts in view
  const box = useMemo(() => {
    if (!own) return null;
    let minX = own.x, minY = own.y, maxX = own.x + own.w, maxY = own.y + own.h;
    const cx = own.x + own.w / 2, cy = own.y + own.h / 2;
    const reach = Math.max(REACH_MIN, Math.max(own.w, own.h) * REACH_SHARE);
    for (const h of colorOf.keys()) {
      const b = boxOf(h);
      if (!b) continue;
      const x0 = Math.max(b.x, cx - reach), x1 = Math.min(b.x + b.w, cx + reach);
      const y0 = Math.max(b.y, cy - reach), y1 = Math.min(b.y + b.h, cy + reach);
      if (x0 > x1 || y0 > y1) continue;
      minX = Math.min(minX, x0); minY = Math.min(minY, y0);
      maxX = Math.max(maxX, x1); maxY = Math.max(maxY, y1);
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
  const [labelSize, setLabelSize] = useState<{ w: number; h: number } | null>(null);
  const [frame, setFrame] = useState<{ w: number; h: number } | null>(null);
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

  // The name sits on the country where it fits, or just above it, pointing down, where it would hide it
  const labelAt = () => {
    if (!labelSize || !frame) return null;
    const scale = frame.w / view.w;
    const cx = (own.x + own.w / 2 - view.x) * scale;
    const cy = (own.y + own.h / 2 - view.y) * scale;
    const fits = labelSize.w < own.w * scale * LABEL_FIT && labelSize.h < own.h * scale * LABEL_FIT;
    const y = fits ? cy - labelSize.h / 2 : cy - Math.max((own.h * scale) / 2, needsRing || dot ? frame.w / 25 : 0) - labelSize.h - TIP / 2;
    const inside = (v: number, max: number) => Math.min(Math.max(v, spacing.xs), Math.max(spacing.xs, max - spacing.xs));
    return { left: inside(cx - labelSize.w / 2, frame.w - labelSize.w), top: inside(y, frame.h - labelSize.h), tip: !fits };
  };
  const labelPlace = labelAt();

  const canZoomIn = span > MIN_SPAN;
  const canZoomOut = span < MAX_SPAN;
  const zoomIn = () => setSpan((s) => Math.max(MIN_SPAN, s / ZOOM_STEP));
  const zoomOut = () => setSpan((s) => Math.min(MAX_SPAN, s * ZOOM_STEP));

  return (
    <View
      style={[styles.frame, frameSize, style]}
      onLayout={countryLabel ? (e) => setFrame({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height }) : undefined}
    >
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
          {/* Over its neighbours, so their edges can't cut into it */}
          {countryLabel && COUNTRY_SHAPES[id] ? (
            <Path d={COUNTRY_SHAPES[id]} fill={colors.accentBlock} stroke={colors.text} strokeWidth={stroke * OUTLINE_WEIGHT} strokeLinejoin="round" />
          ) : null}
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
              stroke={countryLabel ? colors.text : colors.accentMark}
              strokeWidth={stroke * 2.5}
            />
          ) : null}
        </Svg>
      </View>

      {countryLabel ? (
        <View
          style={[styles.label, labelPlace ? { left: labelPlace.left, top: labelPlace.top } : styles.labelUnplaced]}
          onLayout={(e) => setLabelSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
          pointerEvents="none"
        >
          {labelPlace?.tip ? <View style={styles.labelTip} /> : null}
          <Text style={styles.labelText} numberOfLines={1}>{countryLabel}</Text>
        </View>
      ) : null}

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
    label: {
      position: 'absolute',
      backgroundColor: colors.text,
      borderRadius: borderRadius.sm,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs / 2,
    },
    labelUnplaced: { left: 0, top: 0, opacity: 0 },
    labelTip: { position: 'absolute', bottom: -TIP / 2, alignSelf: 'center', width: TIP, height: TIP, backgroundColor: colors.text, transform: [{ rotate: '45deg' }] },
    labelText: { ...typography.captionBold, color: colors.background },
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
