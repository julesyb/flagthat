import { useState, useMemo, useEffect } from 'react';
import { StyleSheet, View, Text, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import ZoomControls from './ZoomControls';
import { fontSize, borderRadius, spacing, fontFamily, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { type Box, boxOf, countryAt, outlineOf, viewAround, viewBoxString } from '../utils/worldMap';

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

/** The named country's outline, in hairlines. */
const OUTLINE_WEIGHT = 2.5;
/** The thin line from a name down to its country, when the country is too small to hold it. */
const LEADER = spacing.sm;
const LABEL_LINE = 16;
/** Rough width of one letter of the name, to tell whether it fits: Chinese characters are full width. */
const letterWidth = (ch: string) => (ch.charCodeAt(0) > 0x2e80 ? fontSize.xs : fontSize.xs * 0.6);
const textWidth = (text: string) => [...text].reduce((sum, ch) => sum + letterWidth(ch), 0);

/** The name on one line, then split at the space nearest its middle. */
function labelLines(name: string): string[][] {
  const spaces = [...name].flatMap((ch, i) => (ch === ' ' ? [i] : []));
  if (!spaces.length) return [[name]];
  const mid = spaces.reduce((a, b) => (Math.abs(b - name.length / 2) < Math.abs(a - name.length / 2) ? b : a));
  return [[name], [name.slice(0, mid), name.slice(mid + 1)]];
}

/** The spot nearest the country's middle where text of this size (map units) lies wholly on its land. */
function roomFor(id: string, box: Box, w: number, h: number): { x: number; y: number } | null {
  if (w > box.w || h > box.h) return null;
  const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
  const steps = Array.from({ length: 17 }, (_, i) => (i - 8) / 20);
  const spots = steps.flatMap((i) => steps.map((j) => ({ x: cx + i * box.w, y: cy + j * box.h })))
    .sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy));
  const across = [-0.5, -0.375, -0.25, -0.125, 0, 0.125, 0.25, 0.375, 0.5];
  return spots.find((s) => [-0.5, 0, 0.5].every((v) => across.every((u) => countryAt(s.x + u * w, s.y + v * h) === id))) ?? null;
}

/** Whether the country's own land lies under the middle of its top edge. */
const landBelow = (id: string, box: Box) =>
  [0.1, 0.2, 0.3, 0.4, 0.5].some((v) => countryAt(box.x + box.w / 2, box.y + v * box.h) === id);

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
  const [frameWidth, setFrameWidth] = useState(0);
  // The name goes on the country itself where there is land enough for it
  const onLand = useMemo(() => {
    if (!countryLabel || !own || !frameWidth) return null;
    const unit = span / frameWidth;
    for (const lines of labelLines(countryLabel)) {
      const spot = roomFor(id, own, Math.max(...lines.map(textWidth)) * unit, lines.length * LABEL_LINE * unit);
      if (spot) return { ...spot, lines };
    }
    return null;
  }, [countryLabel, own, frameWidth, span, id]);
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

  // Too small for its name: just above it, joined by a thin line
  const labelLayout = () => {
    if (!countryLabel || !frameWidth) return null;
    const scale = frameWidth / view.w;
    const lines = onLand?.lines ?? [countryLabel];
    const width = Math.max(...lines.map(textWidth)) + spacing.lg;
    const height = lines.length * LABEL_LINE;
    const x = ((onLand?.x ?? own.x + own.w / 2) - view.x) * scale;
    const ring = needsRing || dot ? span / 25 : 0;
    const top = onLand
      ? (onLand.y - view.y) * scale - height / 2
      : (own.y + own.h / 2 - Math.max(own.h / 2, ring) - view.y) * scale - LEADER - height;
    return { text: lines.join('\n'), box: { left: x - width / 2, top, width } };
  };
  const nameTag = labelLayout();
  // Land in two parts (Malaysia) has sea under the middle of its name: no line then
  const leads = !!nameTag && !onLand && (!!dot || needsRing || landBelow(id, own));

  const canZoomIn = span > MIN_SPAN;
  const canZoomOut = span < MAX_SPAN;
  const zoomIn = () => setSpan((s) => Math.max(MIN_SPAN, s / ZOOM_STEP));
  const zoomOut = () => setSpan((s) => Math.min(MAX_SPAN, s * ZOOM_STEP));

  return (
    <View
      style={[styles.frame, frameSize, style]}
      onLayout={countryLabel ? (e) => setFrameWidth(e.nativeEvent.layout.width) : undefined}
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

      {nameTag ? (
        <View style={[styles.label, nameTag.box]} pointerEvents="none">
          <Text style={[styles.labelText, onLand && styles.labelOnLand]}>{nameTag.text}</Text>
          {leads ? <View style={styles.leader} /> : null}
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
    label: { position: 'absolute', alignItems: 'center' },
    labelText: { fontFamily: fontFamily.uiLabel, fontSize: fontSize.xs, lineHeight: LABEL_LINE, color: colors.text, textAlign: 'center' },
    labelOnLand: { color: colors.accentInk },
    leader: { width: 1, height: LEADER, backgroundColor: colors.text },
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
