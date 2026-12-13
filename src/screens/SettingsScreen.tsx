import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Platform, Linking, Alert } from 'react-native';
import PressableScale from '../components/PressableScale';
import SegBtn from '../components/SegBtn';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Constants from 'expo-constants';
import { spacing, typography, fontFamily, borderRadius, APP_URL, APP_DOMAIN, ThemeColors, buildButtons } from '../utils/theme';
import { APP_STORE_REVIEW_URL } from '../utils/config';
import { confirmAction, showNotice } from '../utils/confirm';
import { forgetServerData } from '../utils/forgetServer';
import { getSettings, saveSettings, AppSettings, DEFAULT_SETTINGS, resetStats, getPlayerId } from '../utils/storage';
import { getBoardName, saveBoardName, makeBoardName, boardNameLabel } from '../utils/dailyBoard';
import { clearBoardCache } from '../utils/boardCache';
import { setSoundsEnabled, setHapticsEnabled, hapticTap, hapticSelect } from '../utils/feedback';
import { toggleDailyReminder, syncNotificationSchedule } from '../utils/notifications';
import { t, setLocale, getLocale, SUPPORTED_LOCALES, LocaleCode } from '../utils/i18n';
import { ChevronRightIcon, ChevronDownIcon, CheckIcon, SunIcon, MoonIcon, DeviceIcon } from '../components/Icons';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import PageHeader from '../components/PageHeader';
import { hasShortcutsToShow } from '../components/ShortcutsHelp';
import { setShortcutsHelpOpen } from '../utils/shortcutsHelp';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { useTheme } from '../contexts/ThemeContext';

/** Light, dark and system read as pictures, the same in every language. */
const THEME_ICONS: Record<'light' | 'dark' | 'system', (color: string, size: number) => React.ReactNode> = {
  light: (c, sz) => <SunIcon size={sz} color={c} />,
  dark: (c, sz) => <MoonIcon size={sz} color={c} />,
  system: (c, sz) => <DeviceIcon size={sz} color={c} />,
};

export default function SettingsScreen() {
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Settings');
  const { colors, themeMode, setThemeMode } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  // React Native Web paints the 'on' knob teal unless told otherwise
  const webSwitchColors: Record<string, string> = Platform.OS === 'web' ? { activeThumbColor: colors.white } : {};
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [langOpen, setLangOpen] = useState(false);
  const [boardName, setBoardName] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      getSettings().then(setSettings).catch(() => {});
      getBoardName().then(setBoardName).catch(() => {});
    }, []),
  );

  /**
   * Save only what changed, on top of what is stored now: the screen's copy can be
   * stale (the theme is saved by ThemeContext), and writing it back would undo that.
   */
  const saveChanges = async (changes: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...changes }));
    const stored = await getSettings();
    await saveSettings({ ...stored, ...changes });
  };

  const updateSetting = async <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    await saveChanges({ [key]: value } as Partial<AppSettings>);

    if (key === 'soundEnabled') setSoundsEnabled(value as boolean);
    if (key === 'hapticsEnabled') setHapticsEnabled(value as boolean);
    // Tick on every toggle (after applying, so turning haptics on is felt)
    if (typeof value === 'boolean') hapticSelect();
  };

  const handleToggleReminder = async (enabled: boolean) => {
    const result = await toggleDailyReminder(
      enabled,
      settings.reminderHour,
      settings.reminderMinute,
    );
    await saveChanges({ dailyReminderEnabled: result });

    if (enabled && !result && Platform.OS !== 'web') {
      Alert.alert(
        t('settings.notificationsDisabled'),
        t('settings.notificationsAlert'),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('settings.openSettings'), onPress: () => Linking.openSettings() },
        ],
      );
    }
  };

  const cycleReminderTime = async () => {
    const times = [
      { h: 7, m: 0 },
      { h: 8, m: 0 },
      { h: 9, m: 0 },
      { h: 10, m: 0 },
      { h: 12, m: 0 },
      { h: 18, m: 0 },
      { h: 20, m: 0 },
      { h: 21, m: 0 },
    ];
    const currentIdx = times.findIndex(
      (ti) => ti.h === settings.reminderHour && ti.m === settings.reminderMinute,
    );
    const next = times[(currentIdx + 1) % times.length];
    await saveChanges({ reminderHour: next.h, reminderMinute: next.m });

    if (settings.dailyReminderEnabled) {
      await toggleDailyReminder(true, next.h, next.m);
    }
  };

  const formatTime = (hour: number, minute: number): string => {
    const locale = getLocale();
    const use24h = locale !== 'en';
    const m = minute.toString().padStart(2, '0');
    if (use24h) {
      return `${hour.toString().padStart(2, '0')}:${m}`;
    }
    const period = hour >= 12 ? t('settings.pm') : t('settings.am');
    const h = hour % 12 || 12;
    return `${h}:${m} ${period}`;
  };

  const selectLanguage = async (code: LocaleCode) => {
    setLocale(code);
    await saveChanges({ locale: code });
    setLangOpen(false);
    if (settings.dailyReminderEnabled) {
      syncNotificationSchedule();
    }
  };

  const currentLocaleName = SUPPORTED_LOCALES.find((l) => l.code === getLocale())?.name ?? 'English';

  // Reset also takes this player out of saved live games on the server
  // Offline: local data still goes, and the next Reset asks the server again
  const resetEverything = async () => {
    let serverDone = true;
    try { await forgetServerData(await getPlayerId()); } catch { serverDone = false; }
    await resetStats();
    await clearBoardCache();
    if (!serverDone) showNotice(t('settings.resetOfflineTitle'), t('settings.resetOfflineMsg'));
  };

  const handleReset = async () => {
    const confirmed = await confirmAction({
      title: t('settings.resetConfirmTitle'),
      message: t('settings.resetConfirmMsg'),
      confirmLabel: t('settings.reset'),
      cancelLabel: t('common.cancel'),
      destructive: true,
    });
    if (!confirmed) return;
    await resetEverything();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} {...tabSwipe}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenContainer>
        <PageHeader title={t('settings.title')} />
        {/* Appearance */}
        <Text style={styles.sectionTitle}>{t('settings.appearance')}</Text>

        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{t('settings.theme')}</Text>
              <Text style={styles.settingDesc}>{t('settings.themeDesc')}</Text>
            </View>
          </View>
          <View style={styles.settingDivider} />
          <View style={styles.themeRow}>
            {(['light', 'dark', 'system'] as const).map((mode) => {
              const isActive = themeMode === mode;
              const label = t(`settings.theme${mode.charAt(0).toUpperCase() + mode.slice(1)}` as 'settings.themeLight');
              return (
                <SegBtn
                  key={mode}
                  label={label}
                  icon={THEME_ICONS[mode]}
                  active={isActive}
                  onPress={() => setThemeMode(mode)}
                  accessibilityLabel={`${t('settings.theme')}: ${label}`}
                />
              );
            })}
          </View>
        </View>

        {/* Sound & Haptics */}
        <Text style={styles.sectionTitle}>{t('settings.soundHaptics')}</Text>

        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{t('settings.soundEffects')}</Text>
              <Text style={styles.settingDesc}>{t('settings.soundDesc')}</Text>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={(v) => updateSetting('soundEnabled', v)}
              trackColor={{ false: colors.track, true: colors.accentMark }}
              ios_backgroundColor={colors.track}
              {...webSwitchColors}
              thumbColor={colors.white}
              accessibilityRole="switch"
              accessibilityLabel={t('settings.soundEffects')}
              accessibilityState={{ checked: settings.soundEnabled }}
            />
          </View>
          <View style={styles.settingDivider} />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{t('settings.haptics')}</Text>
              <Text style={styles.settingDesc}>{t('settings.hapticsDesc')}</Text>
            </View>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={(v) => updateSetting('hapticsEnabled', v)}
              trackColor={{ false: colors.track, true: colors.accentMark }}
              ios_backgroundColor={colors.track}
              {...webSwitchColors}
              thumbColor={colors.white}
              accessibilityRole="switch"
              accessibilityLabel={t('settings.haptics')}
              accessibilityState={{ checked: settings.hapticsEnabled }}
            />
          </View>
          <View style={styles.settingDivider} />
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{t('settings.missTips')}</Text>
              <Text style={styles.settingDesc}>{t('settings.missTipsDesc')}</Text>
            </View>
            <Switch
              value={settings.missTips}
              onValueChange={(v) => updateSetting('missTips', v)}
              trackColor={{ false: colors.track, true: colors.accentMark }}
              ios_backgroundColor={colors.track}
              {...webSwitchColors}
              thumbColor={colors.white}
              accessibilityRole="switch"
              accessibilityLabel={t('settings.missTips')}
              accessibilityState={{ checked: settings.missTips }}
            />
          </View>
        </View>

        {/* Leaderboard: whether Daily scores go up, and the name they go up under */}
        <Text style={styles.sectionTitle}>{t('daily.leaderboard')}</Text>

        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{t('settings.postDaily')}</Text>
              <Text style={styles.settingDesc}>{t('settings.postDailyDesc')}</Text>
            </View>
            <Switch
              value={settings.postDaily}
              onValueChange={(v) => updateSetting('postDaily', v)}
              trackColor={{ false: colors.track, true: colors.accentMark }}
              ios_backgroundColor={colors.track}
              {...webSwitchColors}
              thumbColor={colors.white}
              accessibilityRole="switch"
              accessibilityLabel={t('settings.postDaily')}
              accessibilityState={{ checked: settings.postDaily }}
            />
          </View>
          {boardName && (
            <>
              <View style={styles.settingDivider} />
              <PressableScale
                style={styles.settingRow}
                onPress={() => {
                  const next = makeBoardName(Math.random, boardName);
                  setBoardName(next);
                  saveBoardName(next);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${t('settings.boardName')}: ${boardNameLabel(boardName)}`}
                accessibilityHint={t('daily.boardNewName')}
              >
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>{t('settings.boardName')}</Text>
                  <Text style={styles.settingDesc}>{boardNameLabel(boardName)}</Text>
                </View>
                <Text style={styles.settingLink}>{t('daily.boardNewName')}</Text>
              </PressableScale>
            </>
          )}
        </View>

        {/* Notifications */}
        <Text style={styles.sectionTitle}>{t('settings.notifications')}</Text>

        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{t('settings.dailyReminder')}</Text>
              <Text style={styles.settingDesc}>
                {Platform.OS === 'web'
                  ? t('settings.reminderDescWeb')
                  : t('settings.reminderDescMobile')}
              </Text>
            </View>
            <Switch
              value={settings.dailyReminderEnabled}
              onValueChange={handleToggleReminder}
              trackColor={{ false: colors.track, true: colors.accentMark }}
              ios_backgroundColor={colors.track}
              {...webSwitchColors}
              thumbColor={colors.white}
              disabled={Platform.OS === 'web'}
              accessibilityRole="switch"
              accessibilityLabel={t('settings.dailyReminder')}
              accessibilityState={{ checked: settings.dailyReminderEnabled, disabled: Platform.OS === 'web' }}
            />
          </View>
          {Platform.OS !== 'web' && (
            <>
              <View style={styles.settingDivider} />
              <PressableScale
                style={styles.settingRow}
                onPress={cycleReminderTime}
                disabled={!settings.dailyReminderEnabled}
                accessibilityRole="button"
                accessibilityLabel={`${t('settings.reminderTime')}: ${formatTime(settings.reminderHour, settings.reminderMinute)}`}
                accessibilityHint={t('settings.tapToChange')}
                accessibilityState={{ disabled: !settings.dailyReminderEnabled }}
              >
                <View style={styles.settingInfo}>
                  <Text style={[styles.settingLabel, !settings.dailyReminderEnabled && styles.settingDisabled]}>
                    {t('settings.reminderTime')}
                  </Text>
                  <Text style={styles.settingDesc}>{t('settings.tapToChange')}</Text>
                </View>
                <Text style={[styles.settingTimeValue, !settings.dailyReminderEnabled && styles.settingDisabled]}>
                  {formatTime(settings.reminderHour, settings.reminderMinute)}
                </Text>
              </PressableScale>
            </>
          )}
        </View>

        {/* Language */}
        <Text style={styles.sectionTitle}>{t('settings.language')}</Text>

        <View style={styles.settingCard}>
          <PressableScale
            style={styles.settingRow}
            onPress={() => setLangOpen(!langOpen)}
            accessibilityRole="button"
            accessibilityLabel={`${t('settings.language')}: ${currentLocaleName}`}
            accessibilityHint={t('a11y.opensLanguage')}
            accessibilityState={{ expanded: langOpen }}
          >
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{currentLocaleName}</Text>
              <Text style={styles.settingDesc}>{t('settings.languageDesc')}</Text>
            </View>
            <ChevronDownIcon
              size={18}
              color={colors.textTertiary}
            />
          </PressableScale>
          {langOpen && (
            <>
              {SUPPORTED_LOCALES.map((locale) => {
                const isActive = locale.code === getLocale();
                return (
                  <React.Fragment key={locale.code}>
                    <View style={styles.settingDivider} />
                    <PressableScale
                      style={styles.settingRow}
                      onPress={() => selectLanguage(locale.code)}
                      accessibilityRole="button"
                      accessibilityLabel={locale.name}
                      accessibilityState={{ selected: isActive }}
                    >
                      <Text style={[styles.langOptionText, isActive && styles.langOptionActive]}>
                        {locale.name}
                      </Text>
                      {isActive && <CheckIcon size={16} color={colors.text} />}
                    </PressableScale>
                  </React.Fragment>
                );
              })}
            </>
          )}
        </View>

        {/* About */}
        <Text style={styles.sectionTitle}>{t('settings.about')}</Text>

        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>{t('settings.version')}</Text>
            <Text style={styles.settingValue}>{Constants.expoConfig?.version ?? '1.0.0'}</Text>
          </View>
          {hasShortcutsToShow() && (
            <>
              <View style={styles.settingDivider} />
              <PressableScale
                style={styles.settingRow}
                onPress={() => { hapticTap(); setShortcutsHelpOpen(true); }}
                accessibilityRole="button"
                accessibilityLabel={t('settings.shortcuts')}
              >
                <Text style={styles.settingLabel}>{t('settings.shortcuts')}</Text>
                <ChevronRightIcon size={18} color={colors.textTertiary} />
              </PressableScale>
            </>
          )}
          <View style={styles.settingDivider} />
          <PressableScale
            style={styles.settingRow}
            onPress={() => Linking.openURL(`${APP_URL}/privacy`).catch(() => {})}
            accessibilityRole="link"
            accessibilityLabel={t('settings.privacyPolicy')}
          >
            <Text style={styles.settingLabel}>{t('settings.privacyPolicy')}</Text>
            <ChevronRightIcon size={18} color={colors.textTertiary} />
          </PressableScale>
          <View style={styles.settingDivider} />
          <PressableScale
            style={styles.settingRow}
            onPress={() => Linking.openURL(`${APP_URL}/terms`).catch(() => {})}
            accessibilityRole="link"
            accessibilityLabel={t('settings.termsOfService')}
          >
            <Text style={styles.settingLabel}>{t('settings.termsOfService')}</Text>
            <ChevronRightIcon size={18} color={colors.textTertiary} />
          </PressableScale>
          <View style={styles.settingDivider} />
          <PressableScale
            style={styles.settingRow}
            onPress={() => Linking.openURL(`mailto:support@${APP_DOMAIN}`).catch(() => Linking.openURL(`${APP_URL}/support`).catch(() => {}))}
            accessibilityRole="link"
            accessibilityLabel={t('settings.support')}
          >
            <Text style={styles.settingLabel}>{t('settings.support')}</Text>
            <ChevronRightIcon size={18} color={colors.textTertiary} />
          </PressableScale>
          {/* The App Store's own review form, so only where the App Store is */}
          {Platform.OS === 'ios' && (
            <>
              <View style={styles.settingDivider} />
              <PressableScale
                style={styles.settingRow}
                onPress={() => Linking.openURL(APP_STORE_REVIEW_URL).catch(() => {})}
                accessibilityRole="link"
                accessibilityLabel={t('settings.writeReview')}
              >
                <Text style={styles.settingLabel}>{t('settings.writeReview')}</Text>
                <ChevronRightIcon size={18} color={colors.textTertiary} />
              </PressableScale>
            </>
          )}
        </View>
        <Text style={styles.offlineNote}>{t('settings.offlineNote')}</Text>

        {/* Danger zone */}
        <Text style={styles.sectionTitle}>{t('settings.data')}</Text>

        <PressableScale
          style={styles.resetButton}
          onPress={handleReset}
          accessibilityRole="button"
          accessibilityLabel={t('settings.resetAllData')}
          accessibilityHint={t('a11y.deletesProgress')}
        >
          <Text style={styles.resetButtonText}>{t('settings.resetAllData')}</Text>
        </PressableScale>
        <Text style={styles.dataNote}>{t('settings.dataLocal')}</Text>
        </ScreenContainer>
      </ScrollView>
      <BottomNav activeTab="Settings" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}


const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.eyebrow,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  settingCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    paddingVertical: spacing.md,
  },
  settingDivider: {
    height: 1,
    backgroundColor: colors.border,
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingLabel: {
    ...typography.bodyBold,
    color: colors.text,
  },
  settingLink: { ...typography.captionBold, color: colors.text, textDecorationLine: 'underline' },
  settingDesc: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  settingValue: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  settingDisabled: {
    color: colors.textSecondary,
  },
  settingTimeValue: {
    ...typography.bodyBold,
    color: colors.text,
    letterSpacing: 0,
  },
  themeRow: {
    flexDirection: 'row',
    padding: spacing.sm,
    gap: spacing.xs,
  },
  langOptionText: {
    ...typography.body,
    color: colors.text,
  },
  langOptionActive: {
    fontFamily: fontFamily.bodyBold,
  },
  resetButton: {
    ...btn.secondary,
  },
  resetButtonText: {
    ...btn.secondaryText,
  },
  dataNote: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  offlineNote: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
}); };
