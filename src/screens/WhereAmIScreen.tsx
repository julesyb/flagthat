import { useEffect, useMemo, useRef, useState } from 'react';
import { getAskedSync, recordAsked } from '../utils/storage';
import { View, Text, StyleSheet, ScrollView, Animated, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PressableScale from '../components/PressableScale';
import GameTopBar from '../components/GameTopBar';
import ScreenContainer from '../components/ScreenContainer';
import CornerFrame from '../components/CornerFrame';
import CountryOutline from '../components/CountryOutline';
import FlagImage from '../components/FlagImage';
import GuessMap, { MapPoint } from '../components/GuessMap';
import { ArrowUpIcon, CheckIcon, CrossIcon } from '../components/Icons';
import { spacing, typography, fontFamily, fontSize, borderRadius, buildButtons, ThemeColors, layout } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticSelect, hapticCorrect, hapticWrong, playWrongSound } from '../utils/feedback';
import { flagName } from '../data/countryNames';
import { placeName } from '../data/placeNames';
import { getFlagById } from '../data';
import { RootStackParamList } from '../types/navigation';
import { FlagItem, GameResult, REGION_IDS, RegionId } from '../types';
import { useGameControls } from '../hooks/useGameControls';
import { useLayout } from '../utils/useLayout';
import { useGameExit } from '../hooks/useGameExit';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { NATIVE_DRIVER } from '../utils/motion';
import { Box, WORLD_BOX, boxOf, boxAround, countryAt, mapKm } from '../utils/worldMap';
import {
  WhereLevel, WhereQuestion, WHERE_TRIES, WHERE_RIGHT_KM, dealWhereRound, whereId, tryPoints, cityPoints, missOf, landsOn, factsOf, regionOf, regionBox, roundKm,
} from '../utils/whereAmI';

type Props = NativeStackScreenProps<RootStackParamList, 'WhereAmI'>;

/** How near a tap must land to a dot country (Easy), in pixels. */
const DOT_REACH_PX = 12;
/**
 * How far outside a country a pin still counts, in pixels: none. The answer view zooms in on the
 * country, so even a few pixels off at the zoom it was played at shows as a pin well outside it.
 */
const PIN_REACH_PX = 0;
const SHAPE_SIZE = 92;
const FRAME_WIDTH = 188;
const FRAME_HEIGHT = 116;
/** The map's shape: squarer on a phone, where the page is tall and a wide map would leave it empty. */
const PHONE_MAP_ASPECT = 1;
const WIDE_MAP_ASPECT = 3 / 2;
/** The answer view: room round the country and the pin, and never closer than this many map units across. */
const REVEAL_PAD = 12;
const REVEAL_MIN_WIDTH = 60;

interface Miss {
  /** The country the guess landed on, if any. */
  flag?: FlagItem;
  km: number;
  /** Which way the answer is, in degrees clockwise from up the map. */
  angle: number;
}

interface Pick {
  point: MapPoint;
  /** Easy: the country tapped. */
  id?: string;
  /** How far outside a country the pin still counts, in map units. */
  reach: number;
}

interface Reveal {
  points: number;
  correct: boolean;
  /** Hard: how far the pin was. */
  km?: number;
}

const TRY_KEYS = ['whereami.foundFirst', 'whereami.foundSecond', 'whereami.foundThird'];

/** The map's view while guessing: the region asked for, else the country's continent on Easy, else the world. */
function playView(level: WhereLevel, category: string, question: WhereQuestion): Box {
  // Hard always starts from the whole world: its cities include countries whose outline is never asked
  if (level === 'hard') return WORLD_BOX;
  if ((REGION_IDS as readonly string[]).includes(category)) return regionBox(category as RegionId);
  const region = level === 'easy' ? regionOf(question.country) : undefined;
  return region ? regionBox(region) : WORLD_BOX;
}

export default function WhereAmIScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const reduceMotion = useReduceMotion();
  const { isTablet } = useLayout();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const { config } = route.params;
  const level: WhereLevel = config.difficulty ?? 'medium';
  // Shapes (Easy and Medium) and cities (Hard) each keep their own list of what was asked
  const asked = level === 'hard' ? 'whereCity' : 'whereShape';
  const round = useMemo(
    () => dealWhereRound(config.category, level, config.questionCount, getAskedSync(asked)),
    [config.category, level, config.questionCount, asked],
  );

  const [index, setIndex] = useState(0);
  // Each place goes to the back of the list once it is shown
  useEffect(() => {
    const q = round[index];
    if (q) recordAsked(asked, [whereId(q)]);
  }, [round, index, asked]);
  const [results, setResults] = useState<GameResult[]>([]);
  const [misses, setMisses] = useState<Miss[]>([]);
  const [pick, setPick] = useState<Pick | null>(null);
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const startTime = useRef(Date.now());
  // Blocks a second Next (key, swipe or tap) while the question fades out
  const advancingRef = useRef(false);

  const { exit, finish } = useGameExit({
    navigation, config,
    getResults: () => results,
    questionTotal: round.length,
  });

  const question: WhereQuestion | undefined = round[index];
  const target = question?.country;
  const city = question?.city;
  const missedIds = useMemo(() => misses.flatMap((m) => (m.flag ? [m.flag.id] : [])), [misses]);

  // The view starts again only when the question or its answer changes, not on every tap
  const base = useMemo<Box>(() => {
    if (!question) return WORLD_BOX;
    if (!reveal) return playView(level, config.category, question);
    const box = boxOf(question.country.id);
    const points: MapPoint[] = question.city
      ? [question.city]
      : box ? [{ x: box.x, y: box.y }, { x: box.x + box.w, y: box.y + box.h }] : [];
    if (pick) points.push(pick.point);
    return points.length ? boxAround(points, REVEAL_PAD, REVEAL_MIN_WIDTH) : WORLD_BOX;
    // `pick` is read as it stood when the answer came up
  }, [question, reveal, level, config.category]);

  const gameSwipe = useGameControls({
    canContinue: !!question && (!!reveal || !!pick),
    onContinue: () => (reveal ? next() : guess()),
    // The map takes drags while guessing, so a swipe only moves on from the answer
    canSwipe: !!reveal,
  });

  if (!question || !target) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>{t('whereami.empty')}</Text>
          <PressableScale style={styles.emptyButton} onPress={exit} accessibilityRole="button" accessibilityLabel={t('common.goBack')}>
            <Text style={styles.emptyButtonText}>{t('common.goBack')}</Text>
          </PressableScale>
        </View>
      </SafeAreaView>
    );
  }

  const total = results.reduce((sum, r) => sum + (r.points ?? 0), 0);
  const isLast = index >= round.length - 1;
  const isEasy = level === 'easy';
  const isHard = level === 'hard';
  const facts = isEasy ? factsOf(target) : null;

  const onTap = (point: MapPoint, unitsPerPx: number) => {
    if (reveal) return;
    const reach = (isEasy ? DOT_REACH_PX : PIN_REACH_PX) * unitsPerPx;
    if (!isEasy) { hapticSelect(); setPick({ point, reach }); return; }
    // Easy picks a whole country; the sea, a place not in the game or a country already tried picks nothing
    const id = countryAt(point.x, point.y, reach);
    if (!id || !getFlagById(id) || missedIds.includes(id)) { setPick(null); return; }
    hapticSelect();
    setPick({ point, id, reach });
  };

  const show = (points: number, correct: boolean, lastMiss?: Miss, km?: number) => {
    if (correct) hapticCorrect();
    else { hapticWrong(); playWrongSound(); }
    setReveal({ points, correct, km });
    setResults((prev) => [...prev, {
      question: { flag: target, options: [] },
      userAnswer: !correct && lastMiss?.flag ? lastMiss.flag.name : '',
      correct,
      timeTaken: Date.now() - startTime.current,
      points,
      ...(city && { place: city.name, km }),
    }]);
    scrollRef.current?.scrollTo({ y: 0, animated: !reduceMotion });
  };

  const guess = () => {
    if (!pick || reveal) return;
    if (city) {
      const km = roundKm(mapKm(pick.point, city));
      show(cityPoints(km), km <= WHERE_RIGHT_KM, undefined, km);
      return;
    }
    const found = isEasy ? pick.id === target.id : landsOn(target.id, pick.point, pick.reach);
    if (found) { show(tryPoints(misses.length), true); return; }
    const hit = isEasy ? pick.id : countryAt(pick.point.x, pick.point.y, pick.reach);
    const flag = hit ? getFlagById(hit) : undefined;
    const { km, angle } = missOf(target.id, pick.point);
    const miss: Miss = { flag, km: roundKm(km), angle };
    const all = [...misses, miss];
    setMisses(all);
    if (all.length >= WHERE_TRIES) { show(0, false, miss); return; }
    hapticWrong();
    setPick(null);
  };

  const next = () => {
    if (!reveal || advancingRef.current) return;
    if (isLast) { finish(results); return; }
    advancingRef.current = true;
    const advance = () => {
      setIndex((i) => i + 1);
      setMisses([]);
      setPick(null);
      setReveal(null);
      scrollRef.current?.scrollTo({ y: 0, animated: false });
      startTime.current = Date.now();
      advancingRef.current = false;
    };
    // Reduce Motion: the next question just shows
    if (reduceMotion) { fadeAnim.setValue(1); advance(); return; }
    Animated.timing(fadeAnim, { toValue: 0, duration: 120, useNativeDriver: NATIVE_DRIVER }).start(() => {
      advance();
      Animated.timing(fadeAnim, { toValue: 1, duration: 180, useNativeDriver: NATIVE_DRIVER }).start();
    });
  };

  const cityLabel = city ? placeName(city.name) : '';
  const missRow = (miss: Miss, i: number) => (
    <View key={i} style={styles.row}>
      {miss.flag ? <FlagImage countryCode={miss.flag.id} size="small" /> : null}
      <Text style={styles.missName} numberOfLines={1}>{miss.flag ? flagName(miss.flag) : t('whereami.noCountry')}</Text>
      <Text style={styles.missKm}>{t('whereami.km', { km: miss.km })}</Text>
      <View style={{ transform: [{ rotate: `${miss.angle}deg` }] }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <ArrowUpIcon size={18} color={colors.text} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} {...gameSwipe}>
      <ScreenContainer flex game>
        <GameTopBar
          onExit={exit}
          center={
            <View style={styles.centerInfo}>
              <Text style={styles.counter}>{t('game.questionOf', { current: index + 1, total: round.length })}</Text>
              <Text style={styles.total}>{t('whereami.pointsCount', { count: total })}</Text>
            </View>
          }
        />

        <ScrollView ref={scrollRef} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Animated.View style={{ opacity: fadeAnim }}>
            {!reveal && (
              <CornerFrame arm={spacing.lg} style={styles.frame}>
                {city ? (
                  <Text style={styles.city} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.5} accessibilityRole="header">{cityLabel}</Text>
                ) : (
                  <View accessible accessibilityRole="image" accessibilityLabel={t('whereami.shapeLabel')}>
                    <CountryOutline id={target.id} size={SHAPE_SIZE} color={colors.text} />
                  </View>
                )}
              </CornerFrame>
            )}

            <GuessMap
              base={base}
              borders={level !== 'medium' || !!reveal}
              picked={reveal ? null : pick?.id}
              missed={missedIds}
              answer={reveal ? target.id : null}
              pin={pick && !pick.id ? pick.point : null}
              target={reveal && city ? city : null}
              lineTo={reveal && city ? city : null}
              onTap={reveal ? undefined : onTap}
              label={t('whereami.mapLabel')}
              aspect={isTablet ? WIDE_MAP_ASPECT : PHONE_MAP_ASPECT}
            />

            {reveal ? (
              <View style={styles.reveal}>
                <FlagImage countryCode={target.id} size="medium" />
                <Text style={styles.answerName} accessibilityRole="header">{city ? cityLabel : flagName(target)}</Text>
                {city ? (
                  <Text style={styles.answerMeta}>{flagName(target)} · {t('whereami.kmAway', { km: reveal.km ?? 0 })}</Text>
                ) : (
                  <View style={styles.markRow}>
                    {reveal.correct ? <CheckIcon size={16} color={colors.successText} /> : <CrossIcon size={16} color={colors.errorText} />}
                    <Text style={[styles.markText, { color: reveal.correct ? colors.successText : colors.errorText }]}>
                      {reveal.correct ? t(TRY_KEYS[misses.length] ?? TRY_KEYS[0]) : t('whereami.notFound')}
                    </Text>
                  </View>
                )}
                <Text style={styles.points}>{t('whereami.plus', { points: reveal.points })}</Text>
                <Text style={styles.pointsLabel}>{t('whereami.points')}</Text>
              </View>
            ) : (
              <>
                {!pick && misses.length === 0 && (
                  <Text style={styles.help}>{t(isEasy ? 'whereami.tapCountry' : 'whereami.tapPlace')}</Text>
                )}
                {!isHard && (misses.length > 0 || !!pick) && (
                  <View style={styles.card}>
                    <View style={styles.cardHead}>
                      <Text style={styles.cardHeadText}>{t('whereami.tryOf', { n: misses.length + 1, total: WHERE_TRIES })}</Text>
                      <Text style={styles.worth}>{t('whereami.worth', { points: tryPoints(misses.length) })}</Text>
                    </View>
                    {misses.map(missRow)}
                  </View>
                )}
                {facts && (
                  <View style={styles.card}>
                    {facts.region && (
                      <View style={[styles.row, styles.rowFirst]}>
                        <Text style={styles.factLabel}>{t('whereami.continent')}</Text>
                        <Text style={styles.factValue}>{t(`categories.${facts.region}`)}</Text>
                      </View>
                    )}
                    {facts.capital && (
                      <View style={[styles.row, !facts.region && styles.rowFirst]}>
                        <Text style={styles.factLabel}>{t('whereami.capital')}</Text>
                        <Text style={styles.factValue}>{placeName(facts.capital)}</Text>
                      </View>
                    )}
                    {facts.neighbors.length > 0 && (
                      <View style={[styles.row, !facts.region && !facts.capital && styles.rowFirst]}>
                        <Text style={styles.factLabel}>{t('whereami.borders')}</Text>
                        <View style={styles.flags}>
                          {facts.neighbors.map((f) => (
                            <FlagImage key={f.id} countryCode={f.id} fill style={styles.neighborFlag} accessibilityLabel={t('common.flagOf', { country: flagName(f) })} />
                          ))}
                        </View>
                      </View>
                    )}
                  </View>
                )}
              </>
            )}
          </Animated.View>
        </ScrollView>

        <View style={styles.bottomBar}>
          {reveal ? (
            <PressableScale style={styles.action} onPress={next} accessibilityRole="button" accessibilityLabel={isLast ? t('common.seeResults') : t('common.next')}>
              <Text style={styles.actionText}>{isLast ? t('common.seeResults') : t('common.next')}</Text>
            </PressableScale>
          ) : (
            <PressableScale
              style={[styles.action, !pick && styles.actionOff]}
              onPress={guess}
              disabled={!pick}
              accessibilityRole="button"
              accessibilityLabel={t('whereami.guess')}
              accessibilityState={{ disabled: !pick }}
            >
              <Text style={[styles.actionText, !pick && styles.actionTextOff]}>{t('whereami.guess')}</Text>
            </PressableScale>
          )}
        </View>
      </ScreenContainer>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    centerInfo: { alignItems: 'center' },
    counter: { fontFamily: fontFamily.display, fontSize: fontSize.lg + 2, fontVariant: ['tabular-nums'], color: colors.text },
    total: { ...typography.caption, color: colors.textSecondary },
    content: { paddingHorizontal: spacing.md, paddingBottom: layout.navClearance },
    frame: { width: FRAME_WIDTH, height: FRAME_HEIGHT, alignSelf: 'center', marginBottom: spacing.md, paddingHorizontal: spacing.md },
    city: { fontFamily: fontFamily.display, fontSize: fontSize.display, color: colors.text, textAlign: 'center' },
    help: { ...typography.caption, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.md },
    card: { marginTop: spacing.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.lg },
    cardHead: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingVertical: spacing.sm + spacing.xxs },
    cardHeadText: { ...typography.eyebrow, color: colors.textTertiary },
    worth: { ...typography.eyebrow, color: colors.accentText },
    row: {
      flexDirection: 'row', alignItems: 'center', gap: spacing.sm + spacing.xs,
      minHeight: layout.touchTarget, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
      borderTopWidth: 1, borderTopColor: colors.line,
    },
    rowFirst: { borderTopWidth: 0 },
    missName: { ...typography.label, color: colors.text, flex: 1 },
    missKm: { ...typography.caption, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
    factLabel: { ...typography.caption, color: colors.textTertiary, width: spacing.xxl + spacing.xl },
    factValue: { ...typography.label, color: colors.text, flex: 1 },
    flags: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    neighborFlag: { width: 36, height: 24 },
    reveal: { alignItems: 'center', marginTop: spacing.lg },
    answerName: { ...typography.title, color: colors.text, marginTop: spacing.sm + spacing.xs, textAlign: 'center' },
    answerMeta: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs, textAlign: 'center' },
    markRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs + spacing.xxs, marginTop: spacing.xs + spacing.xxs },
    markText: { ...typography.bodyBold },
    points: { fontFamily: fontFamily.display, fontSize: fontSize.hero, lineHeight: Math.round(fontSize.hero * 1.15), color: colors.text, marginTop: spacing.md, fontVariant: ['tabular-nums'] },
    pointsLabel: { ...typography.caption, color: colors.textSecondary },
    bottomBar: {
      position: 'absolute', bottom: 0, left: 0, right: 0,
      padding: spacing.lg, paddingBottom: spacing.xl,
      backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.rule,
    },
    action: { ...btn.primary },
    actionOff: { ...btn.disabled },
    actionText: { ...btn.primaryText },
    actionTextOff: { ...btn.disabledText },
    emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
    emptyTitle: { ...typography.heading, color: colors.text, marginBottom: spacing.xl, textAlign: 'center' },
    emptyButton: { ...btn.secondary },
    emptyButtonText: { ...btn.secondaryText },
  });
};
