import { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, KeyboardAvoidingView, Keyboard, Platform, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PressableScale from '../components/PressableScale';
import GameTopBar from '../components/GameTopBar';
import ScreenContainer from '../components/ScreenContainer';
import FlagImage from '../components/FlagImage';
import ElapsedTime from '../components/ElapsedTime';
import { CrossIcon } from '../components/Icons';
import { RootStackParamList } from '../types/navigation';
import { GameConfig, GameResult } from '../types';
import { countries } from '../data/countries';
import { flagName } from '../data/countryNames';
import { spacing, typography, fontFamily, fontSize, buildButtons, borderRadius, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticCorrect, hapticWrong } from '../utils/feedback';
import { useGameControls } from '../hooks/useGameControls';
import { useGameExit, useAdvanceTimer } from '../hooks/useGameExit';
import { confirmAction } from '../utils/confirm';
import { buildList, guessList, listGaps, pickList, specFromCode, GameList } from '../utils/listGame';

type Props = NativeStackScreenProps<RootStackParamList, 'ListGame'>;

const byId = new Map(countries.map((c) => [c.id, c]));
/** A short pause on the full list before Results. */
const FULL_LIST_MS = 900;
/** Lists played this session, so the next one is a different list. */
const recentLists: number[] = [];
const RECENT_KEEP = 20;

function listFor(config: GameConfig, challengeIds?: string[]): GameList | null {
  if (config.seed !== undefined) {
    const spec = specFromCode(config.seed);
    return spec ? buildList(spec, challengeIds) : null;
  }
  return pickList(config.listKind ?? 'all', recentLists);
}

/**
 * Name them all: one list, typed from memory. A name counts as soon as it is
 * spelled out (or on Enter, which also forgives a small slip). Give up (after
 * a confirm, so a stray tap doesn't end the round) shows the ones still
 * missing on this same screen, then See results. Naming the last one goes
 * straight to Results, which shows every country on the list.
 */
export default function ListGameScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { config, challenge, playerName } = route.params;
  // Picked once for the life of the screen
  const [list] = useState(() => listFor(config, challenge?.flagIds));
  const playConfig = useMemo<GameConfig>(() => ({ ...config, ...(list && { seed: list.code }) }), [config, list]);
  const [found, setFound] = useState<string[]>([]);
  const foundAt = useRef(new Map<string, number>());
  const [text, setText] = useState('');
  const [note, setNote] = useState<'notOnList' | 'already' | null>(null);
  const startedAt = useRef(Date.now());
  // The clock stops on the last name
  const [stoppedAt, setStoppedAt] = useState<number>();
  const finishedRef = useRef(false);
  // Gave up: the missing countries show here before Results
  const [revealed, setRevealed] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);
  useEffect(() => {
    if (revealed) scrollRef.current?.scrollToEnd({ animated: true });
  }, [revealed]);

  useEffect(() => {
    if (!list || challenge) return;
    recentLists.push(list.code);
    if (recentLists.length > RECENT_KEEP) recentLists.shift();
  }, [list, challenge]);

  // Every country on the list, in the list's order: named or missed
  const buildResults = useCallback((): GameResult[] => {
    if (!list) return [];
    // Times add up to when the last name was found
    const gaps = listGaps(foundAt.current, startedAt.current);
    return list.answers.map((id) => {
      const flag = byId.get(id)!;
      const gap = gaps.get(id);
      return {
        question: { flag, options: [] },
        userAnswer: gap !== undefined ? flagName(flag) : '',
        correct: gap !== undefined,
        timeTaken: gap ?? 0,
      };
    });
  }, [list]);

  const { exit, finish, asking } = useGameExit({
    navigation,
    config: playConfig,
    challenge,
    playerName,
    // Nothing named yet: leaving needs no question
    getResults: () => (foundAt.current.size > 0 ? buildResults() : []),
    questionTotal: list?.answers.length,
    onLeave: () => doneTimer.clear(),
  });
  // The pause after the last name holds while "End this round?" is up
  const doneTimer = useAdvanceTimer(asking);

  const end = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    finish(buildResults());
  }, [finish, buildResults]);

  // Give up sits under the keyboard, so a stray tap asks before ending the round
  const confirming = useRef(false);
  const giveUp = useCallback(async () => {
    if (finishedRef.current || confirming.current || !list) return;
    confirming.current = true;
    const ok = await confirmAction({
      title: t('list.giveUpTitle'),
      message: t('list.giveUpBody', { found: foundAt.current.size, total: list.answers.length }),
      confirmLabel: t('list.giveUp'),
      cancelLabel: t('list.keepPlaying'),
      destructive: true,
    });
    confirming.current = false;
    if (!ok) return;
    Keyboard.dismiss();
    setStoppedAt(Date.now());
    setRevealed(true);
  }, [list]);

  // Typing owns the keys; Esc still leaves through the top bar
  const controls = useGameControls({ canPick: false, canContinue: false, canSwipe: false });

  const accept = (id: string) => {
    if (!list) return;
    const at = Date.now();
    foundAt.current.set(id, at);
    const next = [...found, id];
    setFound(next);
    setText('');
    setNote(null);
    hapticCorrect();
    if (next.length === list.answers.length) {
      setStoppedAt(at);
      doneTimer.schedule(end, FULL_LIST_MS);
    }
  };

  const onChange = (value: string) => {
    setText(value);
    if (note) setNote(null);
    if (!list) return;
    // Spelled out in full: counts straight away
    const outcome = guessList(list, new Set(found), value, true);
    if (outcome?.status === 'found') accept(outcome.id);
  };

  const onSubmit = () => {
    if (!list || !text.trim()) return;
    const outcome = guessList(list, new Set(found), text);
    if (!outcome) return;
    if (outcome.status === 'found') { accept(outcome.id); return; }
    hapticWrong();
    setNote(outcome.status);
  };

  if (!list) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>{t('list.noList')}</Text>
          <PressableScale style={styles.secondary} onPress={exit} accessibilityRole="button" accessibilityLabel={t('common.goBack')}>
            <Text style={styles.secondaryText}>{t('common.goBack')}</Text>
          </PressableScale>
        </View>
      </SafeAreaView>
    );
  }

  const total = list.answers.length;
  const complete = found.length === total;
  const counter = t('list.found', { found: found.length, total });
  const missing = list.answers.filter((id) => !found.includes(id));

  return (
    <SafeAreaView style={styles.container} {...controls}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScreenContainer flex game>
          <GameTopBar
            onExit={exit}
            center={<Text style={styles.counter} accessibilityLiveRegion="polite">{counter}</Text>}
            right={<ElapsedTime startedAt={startedAt.current} stoppedAt={stoppedAt} />}
          />
          <ScrollView ref={scrollRef} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <Text style={styles.prompt} accessibilityRole="header">{list.prompt}</Text>

            <TextInput
              style={styles.input}
              value={text}
              onChangeText={onChange}
              onSubmitEditing={onSubmit}
              placeholder={t('list.placeholder')}
              placeholderTextColor={colors.textTertiary}
              autoFocus
              autoCapitalize="words"
              autoCorrect={false}
              spellCheck={false}
              autoComplete="off"
              textContentType="none"
              returnKeyType="done"
              blurOnSubmit={false}
              editable={!complete && !revealed}
              accessibilityLabel={t('list.placeholder')}
            />
            <Text style={[styles.note, note === 'notOnList' && styles.noteWrong]} accessibilityLiveRegion="polite">
              {note ? t(`list.${note}`) : ' '}
            </Text>

            {/* Named so far, newest first, then a blank slot for each one left. After giving up the
                missing ones follow the named ones, and the page scrolls down to them */}
            <View style={styles.grid}>
              {[...found].reverse().map((id) => {
                const flag = byId.get(id)!;
                return (
                  <View key={id} style={[styles.slot, styles.slotFound]} accessibilityLabel={flagName(flag)}>
                    <FlagImage countryCode={id} size="small" />
                    <Text style={styles.slotName} numberOfLines={2}>{flagName(flag)}</Text>
                  </View>
                );
              })}
              {revealed && missing.map((id) => {
                const flag = byId.get(id)!;
                return (
                  <View key={id} style={[styles.slot, styles.slotMissed]} accessibilityLabel={`${flagName(flag)}, ${t('list.missed')}`}>
                    <FlagImage countryCode={id} size="small" />
                    <Text style={styles.slotName} numberOfLines={2}>{flagName(flag)}</Text>
                    <View style={styles.missedRow} importantForAccessibility="no-hide-descendants">
                      <CrossIcon size={13} color={colors.errorText} />
                      <Text style={styles.missedText}>{t('list.missed')}</Text>
                    </View>
                  </View>
                );
              })}
              {!revealed && Array.from({ length: total - found.length }, (_, i) => (
                <View key={`empty-${i}`} style={styles.slot} accessible={false} />
              ))}
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            {revealed ? (
              <PressableScale style={styles.primary} onPress={end} accessibilityRole="button" accessibilityLabel={t('common.seeResults')}>
                <Text style={styles.primaryText}>{t('common.seeResults')}</Text>
              </PressableScale>
            ) : (
              <PressableScale
                style={styles.secondary}
                onPress={giveUp}
                disabled={complete}
                accessibilityRole="button"
                accessibilityLabel={t('list.giveUp')}
              >
                <Text style={styles.secondaryText}>{t('list.giveUp')}</Text>
              </PressableScale>
            )}
          </View>
        </ScreenContainer>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1 },
    counter: { fontFamily: fontFamily.display, fontSize: fontSize.lg + 2, fontVariant: ['tabular-nums'], color: colors.text },
    content: { padding: spacing.lg, paddingBottom: spacing.xxl },
    prompt: { ...typography.heading, color: colors.text, textAlign: 'center', marginBottom: spacing.lg },
    input: {
      outlineWidth: 0,
      outlineStyle: 'solid',
      backgroundColor: colors.surface,
      padding: spacing.lg,
      ...typography.body,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.lineControl,
      borderRadius: borderRadius.md,
      textAlign: 'center',
    },
    note: { ...typography.caption, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm, marginBottom: spacing.md },
    noteWrong: { color: colors.errorText },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    slot: {
      width: '31%',
      flexGrow: 1,
      minHeight: spacing.xxl + spacing.lg,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.surfaceSecondary,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.sm,
      gap: spacing.xs,
    },
    slotFound: { backgroundColor: colors.surface, borderColor: colors.lineControl },
    slotMissed: { backgroundColor: colors.errorBg, borderColor: colors.error },
    missedRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    missedText: { fontFamily: fontFamily.uiLabel, fontSize: fontSize.xs, color: colors.errorText },
    slotName: { ...typography.caption, color: colors.text, textAlign: 'center' },
    bottomBar: {
      padding: spacing.lg,
      paddingBottom: spacing.xl,
      borderTopWidth: 1,
      borderTopColor: colors.line,
      backgroundColor: colors.background,
    },
    primary: { ...btn.primary },
    primaryText: { ...btn.primaryText },
    secondary: { ...btn.secondary },
    secondaryText: { ...btn.secondaryText },
    empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl, gap: spacing.lg },
    emptyTitle: { ...typography.heading, color: colors.text, textAlign: 'center' },
  });
};
