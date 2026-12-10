import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PressableScale from './PressableScale';
import { fontFamily, fontSize, spacing, layout, borderRadius, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { HomeIcon, CrosshairIcon, BarChartIcon, GlobeIcon, GearIcon } from './Icons';
import { t } from '../utils/i18n';

export type TabId = 'Home' | 'Modes' | 'Stats' | 'Browse' | 'Settings';

interface BottomNavProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

const TAB_ICONS: Record<TabId, (active: boolean, colors: ThemeColors) => React.ReactNode> = {
  Home: (active, colors) => <HomeIcon size={20} color={active ? colors.ink : colors.textTertiary} filled={active} />,
  Modes: (active, colors) => <CrosshairIcon size={20} color={active ? colors.ink : colors.textTertiary} />,
  Stats: (active, colors) => <BarChartIcon size={20} color={active ? colors.ink : colors.textTertiary} />,
  Browse: (active, colors) => <GlobeIcon size={20} color={active ? colors.ink : colors.textTertiary} />,
  Settings: (active, colors) => <GearIcon size={20} color={active ? colors.ink : colors.textTertiary} />,
};

const TAB_KEYS: { id: TabId; labelKey: string }[] = [
  { id: 'Home', labelKey: 'nav.home' },
  { id: 'Modes', labelKey: 'nav.modes' },
  { id: 'Stats', labelKey: 'nav.stats' },
  { id: 'Browse', labelKey: 'nav.browse' },
  { id: 'Settings', labelKey: 'nav.settings' },
];

/** Tabs left to right, for swipe and arrow-key switching. */
export const TAB_ORDER: readonly TabId[] = TAB_KEYS.map((tab) => tab.id);

export default function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  // The screen's SafeAreaView already pads for the home indicator. Reach down into that
  // space instead of stacking our own padding on top, so the bar is no taller than the system's.
  const { bottom } = useSafeAreaInsets();
  const edge = bottom > 0 ? { marginBottom: -bottom, paddingBottom: bottom } : null;

  return (
    <View style={[styles.container, edge]} accessibilityRole="tablist">
      <View style={styles.inner}>
        {TAB_KEYS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <PressableScale
              key={tab.id}
              style={styles.tab}
              onPress={() => onNavigate(tab.id)}
              accessibilityRole="tab"
              accessibilityLabel={t(tab.labelKey)}
              accessibilityState={{ selected: isActive }}
            >
              {isActive && <View style={styles.activeBar} />}
              {TAB_ICONS[tab.id](isActive, colors)}
              <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{t(tab.labelKey)}</Text>
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: colors.rule,
    backgroundColor: colors.navBg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md + spacing.xs,
    alignItems: 'center',
  },
  inner: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: layout.maxContentWidth,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    gap: spacing.xs,
  },
  label: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.textTertiary,
    maxWidth: '100%',
    paddingHorizontal: spacing.xxs,
  },
  labelActive: {
    color: colors.ink,
  },
  activeBar: {
    position: 'absolute',
    top: 0,
    width: 22,
    height: 2,
    backgroundColor: colors.accentMark,
    borderRadius: borderRadius.xxs,
  },
});

