import { ComponentRef, useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Animated, AccessibilityInfo, Platform } from 'react-native';
import { prefersReducedMotion } from '../hooks/useReduceMotion';
import PressableScale from './PressableScale';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing, borderRadius, fontFamily, fontSize, typography, buildButtons } from '../utils/theme';
import { FlagItem } from '../types';
import { getFlagByName } from '../data';
import { getFlagAspect } from '../data/flagAssets';
import { flagName } from '../data/countryNames';
import { hapticTap } from '../utils/feedback';
import { t } from '../utils/i18n';
import FlagImage from './FlagImage';
import { useKeyShortcuts } from '../hooks/useKeyShortcuts';
import { useSwipe } from '../hooks/useSwipe';
import { useLayout } from '../utils/useLayout';
import { isContinueKey } from '../utils/shortcuts';
import { NATIVE_DRIVER } from '../utils/motion';
import { focusFirstWithin } from '../utils/webInput';

/** DOM ids on web: the sheet (a modal dialog) and the title that names it. */
const SHEET_ID = 'learn-card';
const TITLE_ID = 'learn-card-title';

interface Props {
  /** What the player answered: a country name (English) or free text in hard mode. */
  picked: string;
  /** The flag they should have named. */
  answer: FlagItem;
  onDone: () => void;
}

/**
 * Shown after a wrong answer: the flag the player picked next to the right one,
 * so they can see the difference while it still matters. One tap to move on,
 * or swipe the sheet down (or left) on touch screens.
 * A modal dialog: focus starts inside it ("Got it" on web, the title for screen
 * readers). The screen behind is the caller's to hide while it is up.
 */
export default function LearnCard({ picked, answer, onDone }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const btn = useMemo(() => buildButtons(colors), [colors]);
  // Keep the sheet as wide as the game column, not the whole window
  const { screenWidth, gameWidth } = useLayout();
  const sideInset = Math.max(0, (screenWidth - gameWidth) / 2);
  const pickedFlag = getFlagByName(picked);
  const slide = useRef(new Animated.Value(0)).current;
  // How far the sheet is dragged down by a finger
  const drag = useRef(new Animated.Value(0)).current;
  const titleRef = useRef<ComponentRef<typeof Text>>(null);

  // Focus moves into the card as it opens
  useEffect(() => {
    if (Platform.OS === 'web') focusFirstWithin(SHEET_ID);
    else if (titleRef.current) AccessibilityInfo.sendAccessibilityEvent(titleRef.current, 'focus');
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) slide.setValue(1);
    else Animated.spring(slide, { toValue: 1, useNativeDriver: NATIVE_DRIVER, tension: 90, friction: 12 }).start();
  }, [slide]);

  const handleDone = () => {
    hapticTap();
    onDone();
  };

  // Web: Enter, Space or Esc continues. Allowed from the (now locked) hard-mode text field too.
  useKeyShortcuts((key) => {
    if (!isContinueKey(key) && key !== 'Escape') return false;
    handleDone();
    return true;
  }, { allowInInputs: true, dialogId: SHEET_ID });

  const sheetSwipe = useSwipe({
    axis: 'both',
    onDrag: (_, dy) => drag.setValue(Math.max(0, dy)),
    onSwipe: (direction) => {
      if (direction !== 'down' && direction !== 'left') return false;
      handleDone();
      return true;
    },
    onEnd: (used) => {
      if (!used) Animated.spring(drag, { toValue: 0, useNativeDriver: NATIVE_DRIVER, tension: 120, friction: 12 }).start();
    },
  });

  // A sentence above each flag, e.g. "You picked Argentina", with the country in bold
  const column = (flag: FlagItem, labelKey: string) => {
    const name = flagName(flag);
    const sentence = t(labelKey, { name });
    const at = sentence.indexOf(name);
    return (
      <View style={styles.col}>
        <Text style={styles.label} numberOfLines={3}>
          {at < 0 ? sentence : (
            <>
              {sentence.slice(0, at)}
              <Text style={styles.name}>{name}</Text>
              {sentence.slice(at + name.length)}
            </>
          )}
        </Text>
        {/* Box matches the flag's real shape, so flags of the same shape look the same size */}
        <View style={[styles.flagBox, { aspectRatio: getFlagAspect(flag.id) }]}>
          <FlagImage countryCode={flag.id} size="medium" fill hideLabel transition={0} />
        </View>
      </View>
    );
  };

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View style={styles.scrim} />
      <Animated.View
        style={[
          styles.sheet,
          { left: sideInset, right: sideInset },
          {
            transform: [{
              translateY: Animated.add(slide.interpolate({ inputRange: [0, 1], outputRange: [320, 0] }), drag),
            }],
          },
        ]}
        {...sheetSwipe}
        nativeID={SHEET_ID}
        role="dialog"
        aria-modal
        aria-labelledby={TITLE_ID}
        accessibilityLiveRegion="polite"
      >
        <Text ref={titleRef} nativeID={TITLE_ID} style={styles.title} accessibilityRole="header">{t('game.learnTitle')}</Text>
        <View style={styles.row}>
          {pickedFlag && pickedFlag.id !== answer.id && column(pickedFlag, 'game.youPicked')}
          {column(answer, 'game.answer')}
        </View>
        <PressableScale
          style={[btn.primary, styles.button]}
          onPress={handleDone}
          accessibilityRole="button"
          accessibilityLabel={t('game.gotIt')}
        >
          <Text style={btn.primaryText}>{t('game.gotIt')}</Text>
        </PressableScale>
      </Animated.View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    scrim: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.overlay,
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.surface,
      borderTopWidth: 1,
      borderColor: colors.border,
      borderTopLeftRadius: borderRadius.xl,
      borderTopRightRadius: borderRadius.xl,
      paddingHorizontal: spacing.md,
      paddingTop: spacing.lg,
      paddingBottom: spacing.xl,
    },
    title: {
      ...typography.title,
      fontSize: fontSize.lg + 2,
      color: colors.text,
    },
    row: {
      flexDirection: 'row',
      gap: spacing.md,
      marginTop: spacing.md,
    },
    col: {
      flex: 1,
    },
    flagBox: {
      width: '100%',
      borderRadius: borderRadius.sm,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: 'hidden',
    },
    label: {
      fontFamily: fontFamily.body,
      fontSize: fontSize.body,
      color: colors.textSecondary,
      lineHeight: spacing.lg,
      // Room for two lines, so both flags stay level when one label wraps
      minHeight: spacing.lg * 2,
      marginBottom: spacing.xs,
    },
    name: {
      fontFamily: fontFamily.bodyBold,
      fontSize: fontSize.body,
      color: colors.text,
    },
    button: {
      marginTop: spacing.lg,
    },
  });
