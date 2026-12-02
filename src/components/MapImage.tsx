import { useState, useMemo, useEffect } from 'react';
import { StyleSheet, View, Text, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import PressableScale from './PressableScale';
import { fontFamily, fontSize, borderRadius, spacing, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { boxOf, viewAround, viewBoxString } from '../utils/worldMap';

interface MapImageProps {
  countryCode: string;
  size?: 'small' | 'medium' | 'large' | 'hero';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** Frame shape (width / height) per size. */
const ASPECT = { small: 1, medium: 1, large: 1.4, hero: 1.4 };
const FIXED = { small: 64, medium: 120, large: 280 };

/** How much of the world fits across the frame, in map units (the world is 1000 wide). */
const MIN_SPAN = 15;
const MAX_SPAN = WORLD_VIEWBOX.width;
const ZOOM_STEP = 2;

/** A country this narrow on screen gets a ring so it can be found. */
const RING_BELOW = 0.04;

const ids = Object.keys(COUNTRY_SHAPES);

/**
 * The country on a map of the world, drawn from bundled outlines (Natural
 * Earth), so it works offline, follows the theme and needs no map service.
 */
export default function MapImage({ countryCode, size = 'hero', style, accessibilityLabel }: MapImageProps) {
  const { colors, isDark } = useTheme();
  // Land a step off the sea in each theme
  const land = isDark ? colors.lineControl : colors.surfaceSecondary;
  const styles = useMemo(() => createStyles(colors), [colors]);
  const id = countryCode.toLowerCase();
  const box = boxOf(id);
  const aspect = ASPECT[size];
  const interactive = size === 'hero' || size === 'large';

  // Start with the country taking about a third of the frame
  const startSpan = useMemo(() => {
    if (!box) return MAX_SPAN;
    const fit = Math.max(box.w, box.h * aspect) * 3.5;
    return Math.min(MAX_SPAN, Math.max(fit, 40));
  }, [box, aspect]);
  const [span, setSpan] = useState(startSpan);
  useEffect(() => { setSpan(startSpan); }, [startSpan]);

  const label = accessibilityLabel ?? t('a11y.mapImage');
  const frameSize = size === 'hero'
    ? { width: '100%' as const, aspectRatio: aspect }
    : { width: FIXED[size], aspectRatio: aspect };

  if (!box) {
    return (
      <View style={[styles.frame, styles.fallback, frameSize, style]} accessible accessibilityRole="image" accessibilityLabel={label}>
        <Text style={styles.fallbackText}>-</Text>
      </View>
    );
  }

  const view = viewAround(box.x + box.w / 2, box.y + box.h / 2, span, aspect);
  // Outlines stay hairline-thin at every zoom
  const stroke = span / 700;
  const needsRing = Math.max(box.w, box.h) / span < RING_BELOW;
  const dot = COUNTRY_DOTS[id];

  const canZoomIn = span > MIN_SPAN;
  const canZoomOut = span < MAX_SPAN;
  const zoomIn = () => setSpan((s) => Math.max(MIN_SPAN, s / ZOOM_STEP));
  const zoomOut = () => setSpan((s) => Math.min(MAX_SPAN, s * ZOOM_STEP));

  return (
    <View style={[styles.frame, frameSize, style]}>
      <View style={StyleSheet.absoluteFill} accessible accessibilityRole="image" accessibilityLabel={label}>
        <Svg width="100%" height="100%" viewBox={viewBoxString(view)} preserveAspectRatio="xMidYMid slice">
          {ids.map((c) => (
            <Path
              key={c}
              d={COUNTRY_SHAPES[c]}
              fill={c === id ? colors.accentBlock : land}
              stroke={c === id ? colors.accentMark : isDark ? colors.surface : colors.line}
              strokeWidth={stroke}
            />
          ))}
          {dot ? (
            <Circle cx={dot[0]} cy={dot[1]} r={span / 120} fill={colors.accentBlock} />
          ) : null}
          {needsRing || dot ? (
            <Circle
              cx={box.x + box.w / 2}
              cy={box.y + box.h / 2}
              r={span / 25}
              fill="none"
              stroke={colors.accentMark}
              strokeWidth={stroke * 2.5}
            />
          ) : null}
        </Svg>
      </View>

      {interactive ? (
        <View style={styles.zoomControls}>
          <ZoomButton label="+" a11y={t('a11y.zoomIn')} enabled={canZoomIn} onPress={zoomIn} styles={styles} />
          <ZoomButton label="-" a11y={t('a11y.zoomOut')} enabled={canZoomOut} onPress={zoomOut} styles={styles} />
        </View>
      ) : null}
    </View>
  );
}

function ZoomButton({ label, a11y, enabled, onPress, styles }: {
  label: string; a11y: string; enabled: boolean; onPress: () => void; styles: ReturnType<typeof createStyles>;
}) {
  return (
    <PressableScale
      style={[styles.zoomButton, !enabled && styles.zoomButtonDisabled]}
      onPress={onPress}
      disabled={!enabled}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      accessibilityState={{ disabled: !enabled }}
    >
      <Text style={[styles.zoomText, !enabled && styles.zoomTextDisabled]}>{label}</Text>
    </PressableScale>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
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
    zoomControls: {
      position: 'absolute',
      bottom: spacing.sm,
      right: spacing.sm,
      gap: spacing.sm,
    },
    zoomButton: {
      ...btn.secondary,
      width: 40,
      height: 40,
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
    zoomText: {
      fontFamily: fontFamily.uiLabel,
      fontSize: fontSize.lg,
      color: colors.text,
      lineHeight: 22,
    },
    zoomButtonDisabled: {
      ...btn.disabled,
      width: 40,
      height: 40,
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
    zoomTextDisabled: {
      color: btn.disabledText.color,
    },
  });
};
