import { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, borderRadius, ThemeColors } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';
import { getFlagById } from '../data';
import { flagName } from '../data/countryNames';
import { countryCapitals } from '../data/countryCapitals';
import { countryLargestCities } from '../data/countryLargestCities';
import { countryPopulation, POPULATION_YEAR } from '../data/countryPopulation';
import { countryNeighbors } from '../data/countryNeighbors';
import { LANDLOCKED } from '../data/generatedQuestions';
import { factsForCountry } from '../data/countryFacts';
import { getFactContent } from '../data/facts';
import { placeName } from '../data/placeNames';
import { getFlagStats } from '../utils/storage';
import { standings as getStandings } from '../utils/atlas';
import { formatPopulation } from '../utils/population';
import { MASTERED_STREAK } from '../utils/config';
import { t } from '../utils/i18n';
import { hapticTap } from '../utils/feedback';
import BackBar from '../components/BackBar';
import FlagImage from '../components/FlagImage';
import MapImage from '../components/MapImage';
import PressableScale from '../components/PressableScale';
import ScreenContainer from '../components/ScreenContainer';

type Props = NativeStackScreenProps<RootStackParamList, 'Country'>;

/**
 * Everything the app knows about one country, to study from: flag, map,
 * capital, population, largest cities, neighbours and every curated fact
 * that mentions it. Neighbours open their own page.
 */
export default function CountryScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  // A link can carry a bad or missing id: then the page is just the way back
  const id = route.params?.id ?? '';
  const flag = getFlagById(id);
  const [standingText, setStandingText] = useState<string | null>(null);

  useFocusEffect(useCallback(() => {
    getFlagStats().then((fs) => {
      const s = getStandings(fs)[id];
      if (!s || s.standing === 'new') setStandingText(t('atlas.notYet'));
      else if (s.standing === 'known') setStandingText(t('atlas.known'));
      else if (s.standing === 'fading') setStandingText(t('atlas.fading'));
      else setStandingText(t('atlas.learningLevel', { level: s.level, total: MASTERED_STREAK }));
    }).catch(() => {});
  }, [id]));

  const capital = countryCapitals[id];
  const population = countryPopulation[id];
  const cities = countryLargestCities[id] ?? [];
  const neighbours = (countryNeighbors[id] ?? []).filter((n) => getFlagById(n));
  const facts = useMemo(() => (flag ? factsForCountry(id) : []).map((f) => ({ id: f.id, text: getFactContent(f).fact })), [flag, id]);
  if (!flag) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <ScreenContainer>
            <BackBar />
          </ScreenContainer>
        </View>
      </SafeAreaView>
    );
  }

  const tags = [
    t(`categories.${flag.region.toLowerCase()}`),
    ...(LANDLOCKED.has(id) ? [t('country.landlocked')] : []),
    ...(flag.tags.includes('island_nations') ? [t('country.island')] : []),
  ];

  const openNeighbour = (n: string) => {
    hapticTap();
    navigation.push('Country', { id: n });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenContainer>
          <BackBar />
          <View style={styles.body}>
            <View style={styles.head}>
              <FlagImage countryCode={id} size="medium" style={styles.flag} />
              <Text style={styles.title} accessibilityRole="header">{flagName(flag)}</Text>
              <Text style={styles.meta}>{tags.join(' · ')}</Text>
            </View>

            <MapImage countryCode={id} size="hero" />

            {/* The numbers at a glance: capital and people side by side */}
            <View style={styles.pair}>
              <View style={styles.tile}>
                <Text style={styles.label}>{t('country.capital')}</Text>
                <Text style={styles.value}>{capital ? placeName(capital) : '-'}</Text>
              </View>
              <View style={styles.tile}>
                <Text style={styles.label}>{t('country.population')}</Text>
                <Text style={styles.value}>{population ? formatPopulation(population) : '-'}</Text>
                <Text style={styles.note}>{t('country.popYear', { year: POPULATION_YEAR })}</Text>
              </View>
            </View>

            {cities.length > 1 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('country.largestCities')}</Text>
                <View style={styles.card}>
                  {cities.map((city, i) => (
                    <View key={city} style={[styles.row, i > 0 && styles.rowLine]}>
                      <Text style={styles.rank}>{i + 1}</Text>
                      <Text style={styles.rowText}>{placeName(city)}</Text>
                      {city === capital && <Text style={styles.rowMeta}>{t('country.capital')}</Text>}
                    </View>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{t('browse.secNeighbours')}</Text>
              {neighbours.length === 0 ? (
                <Text style={styles.meta}>{t('browse.noNeighbours')}</Text>
              ) : (
                <View style={styles.card}>
                  {neighbours.map((n, i) => {
                    const nf = getFlagById(n)!;
                    return (
                      <PressableScale
                        key={n}
                        style={[styles.row, i > 0 && styles.rowLine]}
                        onPress={() => openNeighbour(n)}
                        accessibilityRole="button"
                        accessibilityLabel={flagName(nf)}
                        accessibilityHint={t('country.openHint')}
                      >
                        <View style={styles.rowFlag}><FlagImage countryCode={n} size="small" fill /></View>
                        <Text style={styles.rowText}>{flagName(nf)}</Text>
                      </PressableScale>
                    );
                  })}
                </View>
              )}
            </View>

            {facts.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('country.facts')}</Text>
                {facts.map((f) => (
                  <View key={f.id} style={styles.fact}>
                    <Text style={styles.factText}>{f.text}</Text>
                  </View>
                ))}
              </View>
            )}

            {standingText && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('country.progress')}</Text>
                <Text style={styles.meta}>{standingText}</Text>
              </View>
            )}
          </View>
        </ScreenContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.md, paddingBottom: spacing.xxl },
    body: { gap: spacing.lg },
    head: { alignItems: 'center', gap: spacing.sm },
    flag: { marginBottom: spacing.xs },
    title: { ...typography.title, color: colors.text, textAlign: 'center' },
    meta: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
    pair: { flexDirection: 'row', gap: spacing.sm },
    tile: {
      flex: 1,
      gap: spacing.xxs,
      padding: spacing.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
    },
    label: { ...typography.caption, color: colors.textSecondary },
    value: { ...typography.heading, color: colors.text },
    note: { ...typography.caption, color: colors.textTertiary },
    section: { gap: spacing.sm },
    sectionTitle: { ...typography.bodyBold, color: colors.text },
    card: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 48, paddingHorizontal: spacing.md },
    rowLine: { borderTopWidth: 1, borderTopColor: colors.line },
    rank: { ...typography.captionBold, color: colors.textTertiary, width: spacing.md },
    rowFlag: { width: 36, aspectRatio: 3 / 2 },
    rowText: { ...typography.body, color: colors.text, flex: 1 },
    rowMeta: { ...typography.caption, color: colors.textSecondary },
    fact: {
      padding: spacing.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
    },
    factText: { ...typography.body, color: colors.text },
  });
