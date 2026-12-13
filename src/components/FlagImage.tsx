import { useState, useMemo, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, ActivityIndicator, Pressable, useWindowDimensions, StyleProp, ViewStyle, TextStyle, ImageStyle, LayoutChangeEvent } from 'react-native';
import { Image, ImageProps } from 'expo-image';
import { fontFamily, fontSize, borderRadius, spacing, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticTap } from '../utils/feedback';
import { FLAG_ASSETS, FLAG_THUMBS, getFlagAspect } from '../data/flagAssets';
import { getFlagById } from '../data';
import { flagName } from '../data/countryNames';

/** The country's name in the current language, for screen readers. */
function countryLabel(code: string): string {
  const flag = getFlagById(code);
  return t('common.flagOf', { country: flag ? flagName(flag) : code.toUpperCase() });
}

interface FlagImageProps {
  countryCode: string;
  size?: 'small' | 'medium' | 'large' | 'hero';
  /** When true, the image fills its parent container (use for grids/flexible layouts). */
  fill?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /** Image crossfade duration in ms. Set to 0 when parent handles fade animation. */
  transition?: number;
  /**
   * Hide the country-code text on a failed load. Use for gameplay question flags
   * where showing the code would reveal the answer; the placeholder shows a neutral
   * retry prompt instead.
   */
  hideLabel?: boolean;
  /**
   * Show the flag like a framed print: a white mat round it with a hairline
   * edge. For the one flag a screen is about (the question flag), not lists.
   */
  framed?: boolean;
}

/** Width of the mat round a framed flag. */
export const FLAG_MAT = spacing.sm;
const MAT = FLAG_MAT;

const SIZE_MAP = {
  small: { width: 64, height: 43 },
  medium: { width: 120, height: 80 },
  large: { width: 240, height: 160 },
};

/** Flags that aren't rectangles get no edge. */
const UNBOXED_FLAGS = new Set(['np']);

// flagcdn.com serves PNGs at these fixed widths
const CDN_WIDTHS = [20, 40, 80, 160, 320, 640, 1280, 2560];

// Widest request (in pixels) served from the 320px copies in assets/flags-small
const THUMB_MAX_REQUEST = 320;

// Number of automatic retries before falling back to a manual retry prompt.
const MAX_RETRIES = 3;

function nearestCdnWidth(desired: number): number {
  return CDN_WIDTHS.find((w) => w >= desired) ?? 2560;
}

/**
 * Flags are bundled with the app (see src/data/flagAssets.ts), so they load
 * offline and never depend on a third-party server. The CDN is only a backup
 * for a code we don't ship.
 */
function getFlagSource(code: string, width: number, attempt: number): ImageProps['source'] {
  const lower = code.toLowerCase();
  // Up to 320px drawn, the small copy is sharp enough even at 3x on a list
  // cell, and decodes at a fraction of the memory of the 800px original
  const bundled = (width <= THUMB_MAX_REQUEST && FLAG_THUMBS[lower]) || FLAG_ASSETS[lower];
  if (bundled) return bundled;
  return { uri: getFlagUrl(code, width, attempt) };
}

function getFlagUrl(code: string, width: number, attempt: number): string {
  const base = `https://flagcdn.com/w${nearestCdnWidth(width)}/${code.toLowerCase()}.png`;
  // Cache-bust on retries so expo-image and the CDN re-fetch instead of replaying the failure.
  return attempt > 0 ? `${base}?retry=${attempt}` : base;
}

/**
 * Manages flag image loading with automatic backoff retries for transient
 * network failures, plus a manual retry escape hatch once retries are exhausted.
 */
function useFlagLoader(countryCode: string) {
  const [loaded, setLoaded] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [errored, setErrored] = useState(false);

  // Reset loading state when the flag changes so stale images don't linger.
  useEffect(() => {
    setLoaded(false);
    setAttempt(0);
    setErrored(false);
  }, [countryCode]);

  // Auto-retry transient failures with a short backoff before giving up.
  useEffect(() => {
    if (!errored || attempt >= MAX_RETRIES) return;
    const id = setTimeout(() => {
      setErrored(false);
      setAttempt((a) => a + 1);
    }, 400 * (attempt + 1));
    return () => clearTimeout(id);
  }, [errored, attempt]);

  const handleLoad = useCallback(() => {
    setErrored(false);
    setLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setLoaded(false);
    setErrored(true);
  }, []);

  const retry = useCallback(() => {
    setLoaded(false);
    setErrored(false);
    setAttempt((a) => a + 1);
  }, []);

  const exhausted = errored && attempt >= MAX_RETRIES;
  return { loaded, attempt, exhausted, handleLoad, handleError, retry };
}

interface FlagPictureProps {
  countryCode: string;
  requestWidth: number;
  containerStyle: StyleProp<ViewStyle>;
  imageStyle: StyleProp<ImageStyle>;
  placeholderStyle: StyleProp<ViewStyle>;
  transition: number;
  priority?: 'low' | 'normal' | 'high';
  hideLabel?: boolean;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel: string;
  /** Width / height of the frame the flag sits in, so the flag can be fitted inside it. */
  frameAspect: number;
  framed?: boolean;
}

/** Shared flag renderer: placeholder + image with loading/retry handling. */
function FlagPicture({
  countryCode,
  requestWidth,
  containerStyle,
  imageStyle,
  placeholderStyle,
  transition,
  priority,
  hideLabel,
  labelStyle,
  accessibilityLabel,
  frameAspect,
  framed,
}: FlagPictureProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { loaded, attempt, exhausted, handleLoad, handleError, retry } = useFlagLoader(countryCode);

  const onRetryPress = useCallback(() => {
    hapticTap();
    retry();
  }, [retry]);

  const fallbackText = hideLabel ? t('common.tapToRetry') : countryCode.toUpperCase();
  const bundled = !!FLAG_ASSETS[countryCode.toLowerCase()];
  // The flag at its true shape, fitted inside the frame, with a hairline edge
  // so a black or white stripe never melts into a ground of the same colour
  const aspect = getFlagAspect(countryCode);
  // Nepal's flag isn't a rectangle, so a box round it would show
  const edged = !UNBOXED_FLAGS.has(countryCode.toLowerCase());
  const fitted: ViewStyle = aspect >= frameAspect
    ? { width: '100%', aspectRatio: aspect }
    : { height: '100%', aspectRatio: aspect };

  // A framed flag keeps its true shape inside the mat, so the mat is sized in
  // pixels from the space it was given (percentages can't fit both ways at once)
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const onBox = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBox((b) => (b && b.w === width && b.h === height ? b : { w: width, h: height }));
  }, []);
  const flagW = box ? Math.max(0, Math.min(box.w - 2 * MAT, (box.h - 2 * MAT) * aspect)) : 0;
  const matSize: ViewStyle = { width: flagW + 2 * MAT, height: flagW / aspect + 2 * MAT };

  const picture = (
    <Image
      source={getFlagSource(countryCode, requestWidth, attempt)}
      style={[imageStyle, styles.fill]}
      contentFit="cover"
      transition={transition}
      priority={priority}
      cachePolicy="memory-disk"
      onLoad={handleLoad}
      onError={handleError}
    />
  );

  return (
    <View
      style={[containerStyle, styles.centre]}
      onLayout={framed ? onBox : undefined}
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
    >
      {!loaded && (
        exhausted ? (
          <Pressable
            style={placeholderStyle}
            onPress={onRetryPress}
            accessibilityRole="button"
            accessibilityLabel={t('common.tapToRetry')}
          >
            <Text style={[styles.errorText, labelStyle]} numberOfLines={1}>{fallbackText}</Text>
          </Pressable>
        ) : bundled ? null : (
          // Flags that ship with the app appear at once; only a network fallback shows a spinner
          <View style={placeholderStyle}>
            <ActivityIndicator size="small" color={colors.textTertiary} />
          </View>
        )
      )}
      {framed ? (
        flagW > 0 ? (
          <View style={[styles.mat, matSize]}>
            <View style={[styles.fill, loaded && edged && styles.edge]}>{picture}</View>
          </View>
        ) : null
      ) : (
        <View style={[fitted, loaded && edged && styles.edge]}>{picture}</View>
      )}
    </View>
  );
}

export default function FlagImage({ countryCode, size = 'large', fill, style, accessibilityLabel, transition: transitionProp, hideLabel, framed }: FlagImageProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { width: screenWidth } = useWindowDimensions();
  const transitionMs = transitionProp ?? 200;

  // A flag the player is guessing never says its own name
  const a11yLabel = accessibilityLabel || (hideLabel ? t('a11y.flagToIdentify') : countryLabel(countryCode));

  const fill100 = { width: '100%' as const, height: '100%' as const };
  // Hero fills parent width via aspectRatio; sized uses fixed pixels (or fills when `fill`).
  const innerSize = size === 'hero' ? fill100 : fill ? fill100 : SIZE_MAP[size];
  const containerSize = size === 'hero' ? { width: '100%' as const, aspectRatio: 3 / 2 } : innerSize;
  const requestWidth = (size === 'hero' ? Math.min(screenWidth, 500) : SIZE_MAP[size].width) * 2;

  return (
    <FlagPicture
      countryCode={countryCode}
      requestWidth={requestWidth}
      containerStyle={[styles.container, containerSize, style]}
      imageStyle={[styles.image, innerSize]}
      placeholderStyle={[styles.placeholder, innerSize]}
      transition={transitionMs}
      priority={size === 'hero' ? 'high' : undefined}
      hideLabel={hideLabel}
      accessibilityLabel={a11yLabel}
      frameAspect={size === 'hero' || fill ? 3 / 2 : SIZE_MAP[size].width / SIZE_MAP[size].height}
      framed={framed}
    />
  );
}

export function FlagImageSmall({ countryCode }: { countryCode: string }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <FlagPicture
      countryCode={countryCode}
      requestWidth={112}
      containerStyle={styles.smallContainer}
      imageStyle={styles.smallImage}
      placeholderStyle={[styles.placeholder, { width: 56, height: 37 }]}
      transition={150}
      labelStyle={{ fontSize: fontSize.xs }}
      accessibilityLabel={countryLabel(countryCode)}
      frameAspect={56 / 37}
    />
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  image: {
    backgroundColor: 'transparent',
  },
  centre: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fill: {
    width: '100%',
    height: '100%',
  },
  edge: {
    borderWidth: 1,
    borderColor: colors.flagEdge,
  },
  // The mat of a framed flag: its hairline counts towards the mat's width
  mat: {
    padding: MAT - 1,
    borderWidth: 1,
    borderColor: colors.flagEdge,
    backgroundColor: colors.flagMat,
  },
  placeholder: {
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: borderRadius.sm,
  },
  errorText: {
    fontFamily: fontFamily.uiLabelMedium,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.textTertiary,
    textAlign: 'center',
    paddingHorizontal: spacing.xs,
  },
  smallContainer: {
    width: 56,
    height: 37,
    overflow: 'hidden',
  },
  smallImage: {
    width: 56,
    height: 37,
    backgroundColor: 'transparent',
  },
});
