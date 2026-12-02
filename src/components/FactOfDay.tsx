import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import PressableScale from './PressableScale';
import { fontFamily, fontSize, spacing, borderRadius, typography, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticCorrect, hapticWrong, playWrongSound } from '../utils/feedback';
import { getFactCard, pickFreshFact, DailyFactView, FACT_POOL } from '../data/facts';
import { getSeenFacts, saveSeenFacts } from '../utils/storage';
import { GlobeIcon, CheckIcon, ChevronRightIcon } from './Icons';
import { buildButtons } from '../utils/theme';
import FlagImage from './FlagImage';
import { NATIVE_DRIVER } from '../utils/motion';

/**
 * A quick fact on Home: a curated geography or flag question, new each time
 * Home comes into view and never one already shown until all have been.
 * Picking an option reveals the answer and a takeaway.
 */
export default function FactOfDay({ onMore }: { onMore?: () => void }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  // Home remounts the card each time it comes into view, so each visit draws a new fact
  const [fact, setFact] = useState<DailyFactView | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const optAnims = useRef([0, 1, 2, 3].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    let active = true;
    getSeenFacts().then((seenList) => {
      if (!active) return;
      // Once every fact has been shown, start the round again
      const seen = new Set(seenList.length >= FACT_POOL.length ? [] : seenList);
      const next = pickFreshFact(seen);
      setFact(getFactCard(next));
      saveSeenFacts([...seen, next.id]).catch(() => {});
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  // Pop the options in once the fact is there
  useEffect(() => {
    if (!fact) return;
    const timer = setTimeout(() => {
      Animated.stagger(
        80,
        optAnims.map((a) => Animated.spring(a, { toValue: 1, useNativeDriver: NATIVE_DRIVER, tension: 120, friction: 10 })),
      ).start();
    }, 300);
    return () => clearTimeout(timer);
  }, [fact?.id]);

  if (!fact) return null;

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === fact.answerIndex) {
      hapticCorrect();
    } else {
      hapticWrong();
      playWrongSound();
    }
  };

  const answered = picked !== null;

  const renderOption = (label: string, idx: number) => {
    const isCorrect = idx === fact.answerIndex;
    const isSelected = picked === idx;
    const showCorrect = answered && isCorrect;
    const showWrong = isSelected && !isCorrect;
    return (
      <Animated.View
        key={idx}
        style={[
          styles.optWrap,
          { opacity: optAnims[idx], transform: [{ scale: optAnims[idx].interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] },
        ]}
      >
        <PressableScale
          style={[styles.optBtn, showCorrect && styles.optCorrect, showWrong && styles.optWrong]}
          onPress={() => handlePick(idx)}
          disabled={answered}
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ disabled: answered, selected: isSelected }}
        >
          <Text
            style={[styles.optText, showCorrect && styles.optTextCorrect, showWrong && styles.optTextWrong]}
            numberOfLines={3}
            adjustsFontSizeToFit
            minimumFontScale={0.7}
          >
            {label}
          </Text>
        </PressableScale>
      </Animated.View>
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <GlobeIcon size={14} color={colors.goldText} />
        <Text style={styles.eyebrow}>{t('setup.geoFacts')}</Text>
      </View>

      {fact.flagId && (
        <View style={styles.flagWrap}>
          <FlagImage countryCode={fact.flagId} size="medium" fill style={styles.flag} hideLabel={!answered} />
        </View>
      )}

      <Text style={styles.question}>{fact.question}</Text>

      <View style={styles.optsGrid}>
        <View style={styles.optsRow}>{fact.options.slice(0, 2).map((opt, i) => renderOption(opt, i))}</View>
        <View style={styles.optsRow}>{fact.options.slice(2, 4).map((opt, i) => renderOption(opt, i + 2))}</View>
      </View>

      {answered && (
        <View style={styles.reveal} accessibilityLiveRegion="polite">
          <View style={styles.revealHead}>
            <CheckIcon size={12} color={colors.goldText} />
            <Text style={styles.revealLabel}>{t('home.factDidYouKnow')}</Text>
          </View>
          <Text style={styles.revealText}>{fact.fact}</Text>
        </View>
      )}

      {/* Once answered, point to where the next fact is */}
      {answered && onMore && (
        <PressableScale
          style={styles.more}
          onPress={onMore}
          accessibilityRole="button"
          accessibilityLabel={t('home.moreFacts')}
        >
          <Text style={styles.moreText}>{t('home.moreFacts')}</Text>
          <ChevronRightIcon size={16} color={colors.onButton} />
        </PressableScale>
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  more: {
    ...buildButtons(colors).primary,
    marginTop: spacing.md,
  },
  moreText: {
    ...buildButtons(colors).primaryText,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  eyebrow: {
    ...typography.eyebrow,
    color: colors.goldText,
  },
  flagWrap: {
    alignSelf: 'center',
    width: 120,
    aspectRatio: 3 / 2,
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
    marginTop: spacing.xxs,
  },
  flag: {
    borderRadius: borderRadius.sm,
  },
  question: {
    ...typography.bodyBold,
    color: colors.ink,
    marginTop: spacing.xxs,
  },

  // Options 2x2
  optsGrid: {
    gap: spacing.sm,
    marginTop: spacing.xxs,
  },
  optsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  optWrap: {
    flex: 1,
  },
  optBtn: {
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    minHeight: 52,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optCorrect: {
    backgroundColor: colors.successBg,
    borderColor: colors.success,
  },
  optWrong: {
    backgroundColor: colors.errorBg,
    borderColor: colors.error,
  },
  optText: {
    ...typography.label,
    color: colors.ink,
    textAlign: 'center',
  },
  optTextCorrect: {
    color: colors.successText,
  },
  optTextWrong: {
    color: colors.errorText,
  },

  // Reveal block
  reveal: {
    backgroundColor: colors.goldAlpha15,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    gap: spacing.xs,
    marginTop: spacing.xxs,
  },
  revealHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  revealLabel: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.goldText,
  },
  revealText: {
    ...typography.caption,
    color: colors.ink,
    lineHeight: 19,
  },
});
