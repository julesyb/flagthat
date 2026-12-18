import { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, borderRadius, buildButtons, ThemeColors } from '../utils/theme';
import PressableScale from '../components/PressableScale';
import BackBar from '../components/BackBar';
import { hapticTap } from '../utils/feedback';
import { RootStackParamList } from '../types/navigation';
import { REGION_IDS, RegionId, CategoryId, FlagItem } from '../types';
import { getFlagStats } from '../utils/storage';
import { computeAtlas, standings as getStandings, CountryStanding } from '../utils/atlas';
import { getFlagById, getCategoryCount, getFlagsForCategory } from '../data';
import { flagName } from '../data/countryNames';
import { MASTERED_STREAK } from '../utils/config';
import { t } from '../utils/i18n';
import { alpha } from '../utils/color';
import AtlasMap from '../components/AtlasMap';
import FlagImage from '../components/FlagImage';
import SegBtn from '../components/SegBtn';
import PageHeader from '../components/PageHeader';
import ScreenContainer from '../components/ScreenContainer';
import BottomNav from '../components/BottomNav';
import { useNavTabs } from '../hooks/useNavTabs';
import { ChevronRightIcon } from '../components/Icons';

type Props = NativeStackScreenProps<RootStackParamList, 'Atlas'>;
type Standings = Record<string, { standing: CountryStanding; level: number }>;

/**
 * The atlas as a map of the world: each country tinted by how well the player
 * knows its flag. Region chips zoom in; tapping a country says where they stand.
 */
export default function AtlasScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  const [region, setRegion] = useState<RegionId | 'all'>(route.params?.region ?? 'all');
  const [standings, setStandings] = useState<Standings>({});
  const [overall, setOverall] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  // Which legend group is listed under the map (tap again to close)
  const [listed, setListed] = useState<CountryStanding | null>(null);

  useFocusEffect(useCallback(() => {
    let live = true;
    getFlagStats().then((fs) => {
      if (!live) return;
      setStandings(getStandings(fs));
      setOverall(computeAtlas(fs).overall);
    }).catch(() => {});
    return () => { live = false; };
  }, []));

  const standingText = (id: string) => {
    const s = standings[id];
    if (!s || s.standing === 'new') return t('atlas.notYet');
    if (s.standing === 'known') return t('atlas.known');
    if (s.standing === 'fading') return t('atlas.fading');
    return t('atlas.learningLevel', { level: s.level, total: MASTERED_STREAK });
  };
  const labelFor = (id: string) => {
    const flag = getFlagById(id);
    return `${flag ? flagName(flag) : id}, ${standingText(id)}`;
  };
  const selectedFlag = selected ? getFlagById(selected) : undefined;

  const openCountry = (id: string) => {
    hapticTap();
    navigation.navigate('Country', { id });
  };

  const keepLearning = () => {
    hapticTap();
    const category: CategoryId = region === 'all' ? 'all' : region;
    navigation.navigate('Game', {
      config: { mode: 'medium', category, questionCount: getCategoryCount(category), displayMode: 'flag' },
    });
  };

  const legend: { key: CountryStanding; label: string; swatch: string }[] = [
    { key: 'known', label: t('atlas.known'), swatch: colors.accentBlock },
    { key: 'learning', label: t('atlas.learning'), swatch: alpha(colors.accentBlock, 0.45) },
    { key: 'new', label: t('atlas.notYet'), swatch: colors.surfaceSecondary },
  ];
  // The countries in view, grouped as the legend groups them (fading counts as learning)
  const groups = useMemo(() => {
    const out: Record<CountryStanding, FlagItem[]> = { known: [], learning: [], fading: [], new: [] };
    for (const f of getFlagsForCategory(region === 'all' ? 'all' : region)) {
      const st = standings[f.id]?.standing ?? 'new';
      out[st === 'fading' ? 'learning' : st].push(f);
    }
    for (const k of Object.keys(out) as CountryStanding[]) out[k].sort((a, b) => flagName(a).localeCompare(flagName(b)));
    return out;
  }, [region, standings]);

  // A row of the picked group; together the rows read as one card
  const rows = listed ? groups[listed] : [];
  const renderRow = ({ item: f, index: i }: { item: FlagItem; index: number }) => (
    <ScreenContainer>
      <PressableScale
        style={[
          styles.listRow,
          i === 0 ? styles.listFirst : styles.listRowLine,
          i === rows.length - 1 && styles.listLast,
        ]}
        onPress={() => openCountry(f.id)}
        accessibilityRole="button"
        accessibilityLabel={labelFor(f.id)}
        accessibilityHint={t('country.openHint')}
      >
        <View style={styles.listFlag}>
          <FlagImage countryCode={f.id} size="small" fill />
        </View>
        <Text style={styles.listName} numberOfLines={1}>{flagName(f)}</Text>
        {/* Learning rows say how far along; Known and Not yet say it in the heading chip */}
        {listed === 'learning' && <Text style={styles.listMeta}>{standingText(f.id)}</Text>}
        <ChevronRightIcon size={16} color={colors.textTertiary} />
      </PressableScale>
    </ScreenContainer>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* One windowed list: the map and legend on top, then the countries of the
          picked group. A group can hold all 197, and drawing every row with its
          flag at once locked the screen on a phone */}
      <FlatList
        data={rows}
        keyExtractor={(f) => f.id}
        renderItem={renderRow}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        windowSize={5}
        ListEmptyComponent={listed ? (
          <ScreenContainer>
            <View style={[styles.list, styles.listGap]}>
              <Text style={[styles.hint, styles.emptyHint]}>{t('atlas.noneYet')}</Text>
            </View>
          </ScreenContainer>
        ) : undefined}
        ListHeaderComponent={
        <ScreenContainer>
          <BackBar />
          <View style={styles.body}>
          <PageHeader title={t('home.atlas')} subtitle={t('atlas.subtitle', { pct: overall })} />

          <View style={styles.chips}>
            <SegBtn variant="chip" label={t('common.all')} active={region === 'all'} onPress={() => setRegion('all')} />
            {REGION_IDS.map((r) => (
              <SegBtn key={r} variant="chip" label={t(`categories.${r}`)} active={region === r} onPress={() => setRegion((cur) => (cur === r ? 'all' : r))} />
            ))}
          </View>

          {/* Test yourself on what's picked: every flag in the region, or all of them */}
          <PressableScale
            style={styles.learnBtn}
            onPress={keepLearning}
            accessibilityRole="button"
            accessibilityLabel={`${t('atlas.keepLearning')}, ${region === 'all' ? t('common.all') : t(`categories.${region}`)}`}
          >
            <Text style={styles.learnText}>{t('atlas.keepLearning')}</Text>
          </PressableScale>

          <AtlasMap
            standings={standings}
            region={region}
            selected={selected}
            // A second tap on the same country closes its box; so does tapping the sea
            onSelect={(id) => setSelected((cur) => (id === null || cur === id ? null : id))}
            label={t('home.atlas')}
          />

          {/* The legend doubles as filters: tap one to list its countries, again to close */}
          <View style={styles.legend}>
            {legend.map((l) => (
              <SegBtn
                key={l.key}
                // The count on top with its swatch, the word under it, so all three fit a phone
                label={String(groups[l.key].length)}
                sublabel={l.label}
                active={listed === l.key}
                onPress={() => setListed((cur) => (cur === l.key ? null : l.key))}
                accessibilityLabel={`${l.label}, ${groups[l.key].length}`}
                leading={<View style={[styles.swatch, { backgroundColor: l.swatch }]} />}
              />
            ))}
          </View>

          {/* The country tapped (tap again for all about it), or how to use the map */}
          {selectedFlag ? (
            <PressableScale
              style={styles.detail}
              onPress={() => openCountry(selectedFlag.id)}
              accessibilityRole="button"
              accessibilityLabel={labelFor(selectedFlag.id)}
              accessibilityHint={t('country.openHint')}
            >
              <FlagImage countryCode={selectedFlag.id} size="small" style={styles.detailFlag} />
              <View style={styles.detailText}>
                <Text style={styles.detailName}>{flagName(selectedFlag)}</Text>
                <Text style={styles.detailStanding}>{standingText(selectedFlag.id)}</Text>
              </View>
              <ChevronRightIcon size={18} color={colors.textTertiary} />
            </PressableScale>
          ) : (
            <View style={styles.detail} accessibilityLiveRegion="polite">
              <Text style={styles.hint}>{t('atlas.tapHint')}</Text>
            </View>
          )}

          </View>
        </ScreenContainer>
        }
      />
      <BottomNav activeTab="Stats" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.md, paddingBottom: spacing.xl },
    // Room between chips, button, map, legend and the detail card
    body: { gap: spacing.lg },
    learnBtn: { ...buildButtons(colors).primary },
    learnText: { ...buildButtons(colors).primaryText },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    legend: { flexDirection: 'row', gap: spacing.sm },
    swatch: { width: 14, height: 14, borderRadius: borderRadius.xs, borderWidth: 1, borderColor: colors.line },
    list: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
    },
    listGap: { marginTop: spacing.lg },
    emptyHint: { padding: spacing.md },
    listRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 52,
      paddingHorizontal: spacing.md,
      backgroundColor: colors.surface,
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderColor: colors.line,
    },
    listFirst: {
      marginTop: spacing.lg,
      borderTopWidth: 1,
      borderTopLeftRadius: borderRadius.lg,
      borderTopRightRadius: borderRadius.lg,
    },
    listLast: {
      borderBottomWidth: 1,
      borderBottomLeftRadius: borderRadius.lg,
      borderBottomRightRadius: borderRadius.lg,
    },
    listRowLine: { borderTopWidth: 1, borderTopColor: colors.line },
    listFlag: { width: 36, aspectRatio: 3 / 2 },
    listName: { ...typography.body, color: colors.text, flex: 1 },
    listMeta: { ...typography.caption, color: colors.textSecondary },
    detail: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 64,
      padding: spacing.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
    },
    detailFlag: { width: 56 },
    detailText: { flex: 1 },
    detailName: { ...typography.bodyBold, color: colors.text },
    detailStanding: { ...typography.caption, color: colors.textSecondary },
    hint: { ...typography.caption, color: colors.textSecondary },
  });
