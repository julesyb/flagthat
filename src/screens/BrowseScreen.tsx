import { useState, useMemo, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, useWindowDimensions } from 'react-native';
import SegBtn from '../components/SegBtn';
import Dropdown from '../components/Dropdown';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import {
  ThemeColors,
  spacing,
  typography,
  borderRadius,
} from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { FlagItem, CategoryId, CATEGORIES, isFlagSet } from '../types';
import { RootStackParamList } from '../types/navigation';
import { getAllFlags, getFlagById, getFlagsForCategory } from '../data';
import FlagImage from '../components/FlagImage';
import { getMissedFlagIds, getFlagStats, FlagStats } from '../utils/storage';
import { t, getLocale } from '../utils/i18n';
import { flagName } from '../data/countryNames';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { SearchIcon, CrosshairIcon } from '../components/Icons';
import { BrowseView as GeoFactsList } from './GeoFactsScreen';
import { countryCapitals } from '../data/countryCapitals';
import { countryNeighbors } from '../data/countryNeighbors';
import { placeName } from '../data/placeNames';
import ModeRow, { ModeItem } from '../components/ModeRow';
import { hapticTap } from '../utils/feedback';
import PageHeader from '../components/PageHeader';
import PressableScale from '../components/PressableScale';

type Props = NativeStackScreenProps<RootStackParamList, 'Browse'>;

const REGIONS = ['All', 'Africa', 'Asia', 'Europe', 'Americas', 'Oceania'] as const;
const REGION_KEYS: Record<string, string> = {
  All: 'browse.all',
  Africa: 'browse.africa',
  Asia: 'browse.asia',
  Europe: 'browse.europe',
  Americas: 'browse.americas',
  Oceania: 'browse.oceania',
};
const PRACTICE_MORE = 'Practice More';
// Flags beyond the 195 countries (territories, US states...), after the regions
const FLAG_SETS: string[] = CATEGORIES.filter((c) => c.type === 'set').map((c) => c.id);

type Section = 'flags' | 'facts' | 'capitals' | 'neighbours';
const SECTIONS: { key: Section; labelKey: string }[] = [
  { key: 'flags', labelKey: 'browse.secFlags' },
  { key: 'facts', labelKey: 'browse.secFacts' },
  { key: 'capitals', labelKey: 'browse.secCapitals' },
  { key: 'neighbours', labelKey: 'browse.secNeighbours' },
];
const NUM_COLUMNS = 3;

export default function BrowseScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  // Browse is laid out like Modes: flags, facts, capitals, neighbours
  const [section, setSection] = useState<Section>('flags');
  const [missedFlagIds, setMissedFlagIds] = useState<string[]>([]);
  const [flagStats, setFlagStats] = useState<FlagStats>({});
  const { width: screenWidth } = useWindowDimensions();

  const allFlags = useMemo(() => getAllFlags(), []);
  const flagById = useMemo(() => new Set(allFlags.map((f) => f.id)), [allFlags]);

  useFocusEffect(
    useCallback(() => {
      getMissedFlagIds().then(setMissedFlagIds).catch(() => {});
      getFlagStats().then(setFlagStats).catch(() => {});
    }, []),
  );

  const filteredFlags = useMemo(() => {
    let flags = [...allFlags]; // copy: sorting in place would reorder the shared list the daily seed relies on
    if (selectedFilter === PRACTICE_MORE) {
      const missedSet = new Set(missedFlagIds);
      flags = flags.filter((f) => missedSet.has(f.id));
      flags = flags.sort((a, b) => {
        const aWrong = flagStats[a.id]?.wrong ?? 0;
        const bWrong = flagStats[b.id]?.wrong ?? 0;
        return bWrong - aWrong;
      });
    } else {
      if (isFlagSet(selectedFilter)) {
        // A set beyond the 195 countries: territories, US states...
        flags = [...getFlagsForCategory(selectedFilter as CategoryId)];
      } else if (selectedFilter !== 'All') {
        flags = flags.filter((f) => f.region === selectedFilter);
      }
      // In the order of the names shown, the way the player's language sorts them
      const locale = getLocale();
      flags = flags.sort((a, b) => flagName(a).localeCompare(flagName(b), locale));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      flags = flags.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          flagName(f).toLowerCase().includes(q),
      );
    }
    return flags;
  }, [allFlags, selectedFilter, searchQuery, missedFlagIds, flagStats]);

  const filterOptions = useMemo((): string[] => {
    // Flags beyond the countries only on Flags: they have no capitals or neighbours here
    const sets = section === 'flags' ? FLAG_SETS : [];
    if (missedFlagIds.length > 0) {
      return [...REGIONS, PRACTICE_MORE, ...sets];
    }
    return [...REGIONS, ...sets];
  }, [missedFlagIds, section]);

  // Practising cleared every miss: the filter chip goes, so don't stay on it
  useEffect(() => {
    if (!filterOptions.includes(selectedFilter)) setSelectedFilter(filterOptions[0]);
  }, [filterOptions, selectedFilter]);

  // Calculate card dimensions based on available width
  const cardGap = spacing.sm;
  const horizontalPad = spacing.md * 2;
  const availableWidth = Math.min(screenWidth, 600) - horizontalPad;
  const cardWidth = (availableWidth - cardGap * (NUM_COLUMNS - 1)) / NUM_COLUMNS;
  const flagHeight = Math.round(cardWidth * 0.67); // ~3:2 aspect ratio

  // Any country opens its profile: capital, people, cities, neighbours, facts
  const openCountry = (id: string) => {
    hapticTap();
    navigation.navigate('Country', { id });
  };

  const renderItem = ({ item, index }: { item: FlagItem; index: number }) => {
    const isLastRow =
      index >= filteredFlags.length - (filteredFlags.length % NUM_COLUMNS || NUM_COLUMNS);
    const cardStyle = [
      styles.card,
      {
        width: cardWidth,
        marginRight: (index + 1) % NUM_COLUMNS === 0 ? 0 : cardGap,
        marginBottom: isLastRow ? spacing.xxl : cardGap,
      },
    ];
    const content = (
      <>
        <View style={[styles.flagWrap, { height: flagHeight }]}>
          <FlagImage
            countryCode={item.id}
            size="small"
            fill
          />
        </View>
        {/* Long names (Bosnia and Herzegovina) wrap onto more lines */}
        <Text style={styles.countryName} numberOfLines={3}>
          {flagName(item)}
        </Text>
      </>
    );
    // Territories and states have no Country page: just the flag and its name
    if (!getFlagById(item.id)) {
      return <View style={cardStyle} accessible accessibilityLabel={flagName(item)}>{content}</View>;
    }
    return (
      <PressableScale
        onPress={() => openCountry(item.id)}
        accessibilityRole="button"
        accessibilityLabel={flagName(item)}
        accessibilityHint={t('country.openHint')}
        style={cardStyle}
      >
        {content}
      </PressableScale>
    );
  };

  // Study: practise misses, when there are any
  const studyItems: ModeItem[] = [
    ...(missedFlagIds.length > 0 ? [{
      key: 'practiceWeak',
      title: t('home.practiceWeak'),
      tag: missedFlagIds.length === 1
        ? t('home.flagsToReview', { count: missedFlagIds.length })
        : t('home.flagsToReviewPlural', { count: missedFlagIds.length }),
      icon: (c: string, sz: number) => <CrosshairIcon size={sz} color={c} />,
      onPress: () => {
        hapticTap();
        navigation.navigate('Game', {
          config: { mode: 'practice', category: 'all', questionCount: missedFlagIds.length, displayMode: 'flag' },
        });
      },
      a11yLabel: t('a11y.playMode', { mode: t('home.practiceWeak') }),
      a11yHint: t('a11y.opensPractice'),
    }] : []),
  ];

  // Capitals and Neighbours: one row per country, same search and regions as Flags
  const renderRow = ({ item }: { item: FlagItem }) => {
    const neighbours = section === 'neighbours' ? (countryNeighbors[item.id] ?? []).filter((id) => flagById.has(id)) : [];
    const capital = countryCapitals[item.id];
    return (
      <PressableScale
        style={styles.row}
        onPress={() => openCountry(item.id)}
        accessibilityRole="button"
        accessibilityLabel={flagName(item)}
        accessibilityHint={t('country.openHint')}
      >
        <View style={styles.rowFlag}><FlagImage countryCode={item.id} size="small" fill /></View>
        <View style={styles.rowText}>
          <Text style={styles.rowName} numberOfLines={2}>{flagName(item)}</Text>
          {section === 'capitals' ? (
            <Text style={styles.rowMeta} numberOfLines={1}>{capital ? placeName(capital) : '-'}</Text>
          ) : neighbours.length > 0 ? (
            <View style={styles.neighbourFlags}>
              {neighbours.map((id) => (
                <View key={id} style={styles.neighbourFlag}><FlagImage countryCode={id} size="small" fill /></View>
              ))}
            </View>
          ) : (
            <Text style={styles.rowMeta}>{t('browse.noNeighbours')}</Text>
          )}
        </View>
      </PressableScale>
    );
  };
  const isList = section === 'capitals' || section === 'neighbours';

  return (
    <SafeAreaView style={styles.container} {...tabSwipe}>
      <ScreenContainer flex>
        <PageHeader
          title={t('browse.title')}
          style={styles.pageHeader}
        />

        {studyItems.length > 0 && (
          <View style={styles.study}>
            {studyItems.map((m) => <ModeRow key={m.key} m={m} />)}
          </View>
        )}

        <View style={styles.sections}>
          {SECTIONS.map((sec) => (
            <SegBtn key={sec.key} label={t(sec.labelKey)} active={section === sec.key} onPress={() => setSection(sec.key)} />
          ))}
        </View>

        {section === 'facts' ? <GeoFactsList colors={colors} /> : (<>

        {/* Search, and one dropdown for where */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <View style={styles.searchIcon}><SearchIcon size={18} color={colors.textTertiary} /></View>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={t('browse.searchPlaceholder')}
              placeholderTextColor={colors.textTertiary}
              clearButtonMode="while-editing"
              accessibilityLabel={t('browse.searchPlaceholder')}
            />
          </View>
          <View style={styles.filterBox}>
            <Dropdown
              label={t('setup.byRegion')}
              value={selectedFilter}
              onChange={setSelectedFilter}
              options={filterOptions.map((filter) => isFlagSet(filter)
                ? {
                  key: filter,
                  label: t(`categories.${filter}`),
                  meta: String(getFlagsForCategory(filter as CategoryId).length),
                  group: t('setup.moreFlags'),
                }
                : {
                  key: filter,
                  label: filter === PRACTICE_MORE
                    ? t('browse.practiceMore')
                    // On Flags the list also holds sets of states and cities, so All is named Countries
                    : filter === 'All' && section === 'flags' ? t('categories.countries')
                    : REGION_KEYS[filter] ? t(REGION_KEYS[filter]) : filter,
                })}
            />
          </View>
        </View>

        {/* Result count */}
        <Text style={styles.resultCount}>
          {selectedFilter === PRACTICE_MORE && filteredFlags.length === 0
            ? t('browse.noMissedFlags')
            : filteredFlags.length === 1
              ? t('browse.flagCount', { count: filteredFlags.length })
              : t('browse.flagCountPlural', { count: filteredFlags.length })}
        </Text>

        {/* Flag grid, or a row per country */}
        <FlatList
          key={isList ? 'rows' : 'grid'}
          data={filteredFlags}
          keyExtractor={(item) => item.id}
          renderItem={isList ? renderRow : renderItem}
          numColumns={isList ? 1 : NUM_COLUMNS}
          contentContainerStyle={isList ? styles.rows : styles.grid}
          showsVerticalScrollIndicator={false}
          style={styles.list}
          // Keep only a few screens of flags alive, so a long stay doesn't
          // end up holding every flag in memory at once
          initialNumToRender={isList ? 10 : NUM_COLUMNS * 6}
          maxToRenderPerBatch={isList ? 10 : NUM_COLUMNS * 4}
          windowSize={5}
        />
        </>)}
      </ScreenContainer>
      <BottomNav activeTab="Browse" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  pageHeader: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  sections: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  rows: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: borderRadius.md,
  },
  rowFlag: { width: spacing.xxl, height: spacing.xl },
  rowText: { flex: 1, gap: spacing.xxs },
  rowName: { ...typography.bodyBold, color: colors.text },
  rowMeta: { ...typography.caption, color: colors.textSecondary },
  neighbourFlags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  neighbourFlag: { width: spacing.lg + spacing.xs, height: spacing.md + spacing.xxs },
  study: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  searchRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  filterBox: {
    width: '38%',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    minHeight: 44,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: { flexShrink: 0 },
  searchInput: {
    flex: 1,
    minWidth: 0,
    ...typography.body,
    color: colors.text,
    paddingVertical: 0,
  },
  resultCount: {
    ...typography.caption,
    color: colors.textTertiary,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  list: {
    flex: 1,
  },
  grid: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  card: {
    alignItems: 'center',
  },
  flagWrap: {
    width: '100%',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  countryName: {
    ...typography.microMedium,
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.xxs,
  },
});
