import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import PressableScale from './src/components/PressableScale';
import { Analytics } from '@vercel/analytics/react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
// Import single weights so only the three font files we use are bundled
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { CommonActions, NavigationContainer, NavigationContainerRefWithCurrent, NavigationState, useNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import GameSetupScreen from './src/screens/GameSetupScreen';
import GameScreen from './src/screens/GameScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import AtlasScreen from './src/screens/AtlasScreen';
import StatsScreen from './src/screens/StatsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import BrowseScreen from './src/screens/BrowseScreen';
import FlagPuzzleScreen from './src/screens/FlagPuzzleScreen';
import NeighborsScreen from './src/screens/NeighborsScreen';
import FlagImpostorScreen from './src/screens/FlagImpostorScreen';
import CapitalConnectionScreen from './src/screens/CapitalConnectionScreen';
import GeoFactsScreen from './src/screens/GeoFactsScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import JoinChallengeScreen from './src/screens/JoinChallengeScreen';
import LiveScreen from './src/screens/LiveScreen';
import ChallengeResponseScreen from './src/screens/ChallengeResponseScreen';
import DailyShareReceiveScreen from './src/screens/DailyShareReceiveScreen';
import ErrorBoundary from './src/components/ErrorBoundary';
import ShortcutsHelp from './src/components/ShortcutsHelp';
import { useKeyShortcuts } from './src/hooks/useKeyShortcuts';
import { isShortcutsHelpOpen, setShortcutsHelpOpen } from './src/utils/shortcutsHelp';
import { isWebDialogOpen } from './src/utils/webInput';
import { ChevronLeftIcon } from './src/components/Icons';
import { RootStackParamList } from './src/types/navigation';
import { spacing, APP_URL } from './src/utils/theme';
import { useLayout } from './src/utils/useLayout';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { useReduceMotion } from './src/hooks/useReduceMotion';
import { configureNotificationHandler, syncNotificationSchedule } from './src/utils/notifications';
import { initLocale, onLocaleChange, t } from './src/utils/i18n';
import { hasCompletedOnboarding, primeFlagLastShownCache, primeFlagStatsCache, getSettings } from './src/utils/storage';
import { setSoundsEnabled, setHapticsEnabled } from './src/utils/feedback';

SplashScreen.preventAutoHideAsync().catch(() => {});

const Stack = createNativeStackNavigator<RootStackParamList>();

/** The bits of a game screen's props the guard reads. */
type GuardedProps = {
  route: { params?: { config?: unknown } };
  navigation: { replace: (name: 'Home') => void };
};

/**
 * Wraps a game screen to redirect to Home if config param is missing (e.g. corrupted deep link).
 */
function withConfigGuard<P extends GuardedProps>(Screen: React.ComponentType<P>) {
  return function ConfigGuard(props: P) {
    // A config that came back from a URL as text (e.g. a refreshed page) is not usable
    const raw = props.route.params?.config;
    const config = raw && typeof raw === 'object' ? raw : undefined;
    useEffect(() => {
      if (!config) props.navigation.replace('Home');
    }, [config, props.navigation]);
    if (!config) return null;
    return <Screen {...props} />;
  };
}

const gameScreenConfig = {
  parse: {
    config: (json: string) => {
      try { return JSON.parse(json); } catch { return undefined; }
    },
    // A Home opening only makes sense once; a refreshed page starts fresh
    opening: () => undefined,
  },
  stringify: { config: (config: object) => JSON.stringify(config), opening: () => '' },
};

const linking = {
  prefixes: [APP_URL, 'flagthat://'],
  config: {
    screens: {
      // React Navigation already URL-decodes params. Decoding again throws on a stray "%".
      JoinChallenge: { path: 'c/:code' },
      // A live room: flagthat.app/l/PIN joins it
      Live: { path: 'l/:pin', parse: { host: () => undefined, config: () => undefined }, stringify: { host: () => '', config: () => '' } },
      ChallengeResponse: { path: 'r/:code' },
      DailyShareReceive: { path: 'd/:code' },
      Game: { path: 'Game', ...gameScreenConfig },
      FlagPuzzle: { path: 'FlagPuzzle', ...gameScreenConfig },
      Neighbors: { path: 'Neighbors', ...gameScreenConfig },
      FlagImpostor: { path: 'FlagImpostor', ...gameScreenConfig },
      CapitalConnection: { path: 'CapitalConnection', ...gameScreenConfig },
      GeoFacts: { path: 'GeoFacts' },
      // A round's results can't live in a URL: a refreshed Results page goes Home
      Results: {
        path: 'Results',
        parse: { results: () => undefined, config: () => undefined, challenge: () => undefined },
        stringify: { results: () => '', config: () => '', challenge: () => '' },
      },
    },
  },
};

/** Go back, or Home when a link opened this screen with nothing behind it. */
function leaveScreen(navigation: { canGoBack: () => boolean; goBack: () => void; replace: (name: 'Home') => void }) {
  if (navigation.canGoBack()) navigation.goBack();
  else navigation.replace('Home');
}

function BackButton({ onPress }: { onPress: () => void }) {
  const { colors: c } = useTheme();
  // On wide screens, line the arrow up with the centered content column
  // instead of leaving it in the far corner. Phones get 0.
  const { screenWidth, contentWidth } = useLayout();
  const columnInset = Math.max(0, (screenWidth - contentWidth) / 2);
  return (
    <PressableScale
      style={{ marginLeft: columnInset - spacing.sm, padding: spacing.sm }}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t('app.goBack')}
    >
      <ChevronLeftIcon size={22} color={c.ink} />
    </PressableScale>
  );
}

const TAB_ROUTES = new Set(['Home', 'GameSetup', 'Stats', 'Browse', 'Settings']);

function useScreenOptions() {
  const { colors: c } = useTheme();
  const reduceMotion = useReduceMotion();
  return React.useCallback(({ route }: { route: { name: string } }) => ({
    headerStyle: {
      backgroundColor: c.background,
    },
    headerTintColor: c.text,
    headerShadowVisible: false,
    headerBackTitleVisible: false,
    title: '',
    contentStyle: {
      backgroundColor: c.background,
    },
    // Tabs cross-fade quickly; games push; results fade in. Reduce Motion: none.
    animation: reduceMotion
      ? ('none' as const)
      : TAB_ROUTES.has(route.name) || route.name === 'Results'
        ? ('fade' as const)
        : ('default' as const),
    animationDuration: 200,
  }), [c, reduceMotion]);
}

// Configure notification display behavior at module level
configureNotificationHandler();

/** Game screens handle Esc themselves (it exits the round, like the X button). */
const GAME_ROUTES: ReadonlySet<string> = new Set(['Game', 'FlagPuzzle', 'Neighbors', 'FlagImpostor', 'CapitalConnection']);

/**
 * App-wide web keys: '?' opens the shortcuts sheet, Esc closes it or goes back.
 */
function useGlobalShortcuts(navigationRef: NavigationContainerRefWithCurrent<RootStackParamList>) {
  useKeyShortcuts((key) => {
    if (key === '?') {
      setShortcutsHelpOpen(!isShortcutsHelpOpen());
      return true;
    }
    if (key !== 'Escape') return false;
    if (isShortcutsHelpOpen()) {
      setShortcutsHelpOpen(false);
      return true;
    }
    // Another dialog is up: let it close itself instead of leaving the screen
    if (isWebDialogOpen() || !navigationRef.isReady()) return false;
    const route = navigationRef.getCurrentRoute()?.name;
    if (!route || GAME_ROUTES.has(route)) return false;
    // Results has no screen to go back to; its back button goes Home too
    if (route === 'Results') {
      navigationRef.dispatch(CommonActions.navigate('Home', undefined, { pop: true }));
      return true;
    }
    if (navigationRef.canGoBack()) {
      navigationRef.goBack();
      return true;
    }
    return false;
  }, { whenDialogOpen: true });
}

const GuardedGame = withConfigGuard(GameScreen);
const GuardedFlagPuzzle = withConfigGuard(FlagPuzzleScreen);
const GuardedNeighbors = withConfigGuard(NeighborsScreen);
const GuardedFlagImpostor = withConfigGuard(FlagImpostorScreen);
const GuardedCapitalConnection = withConfigGuard(CapitalConnectionScreen);
const GuardedResults = withConfigGuard(ResultsScreen);

function AppContent() {
  const [localeReady, setLocaleReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList>('Home');
  const screenOptions = useScreenOptions();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  useGlobalShortcuts(navigationRef);

  // A language change redraws every screen in the stack, keeping the player where they are
  const [localeKey, setLocaleKey] = useState(0);
  const [resumeState, setResumeState] = useState<NavigationState | undefined>(undefined);
  useEffect(() => onLocaleChange(() => {
    // Before the first screen is up (startup picking the saved language) there is nothing to keep
    setResumeState(navigationRef.isReady() ? navigationRef.getRootState() : undefined);
    setLocaleKey((k) => k + 1);
  }), [navigationRef]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.title = 'Flag That';
    }
    // Everything the first screen needs, read together
    Promise.all([
      hasCompletedOnboarding(),
      getSettings(),
      initLocale(),
      primeFlagLastShownCache(),
      primeFlagStatsCache(),
    ])
      .then(([onboarded, settings]) => {
        // Apply saved toggles here so they hold even when a link skips Home
        setSoundsEnabled(settings.soundEnabled);
        setHapticsEnabled(settings.hapticsEnabled);
        setInitialRoute(onboarded ? 'Home' : 'Onboarding');
        setLocaleReady(true);
        syncNotificationSchedule();
      })
      .catch(() => {
        setLocaleReady(true);
      });
  }, []);

  // Keep the splash up until the first screen can draw, so there is no blank frame
  useEffect(() => {
    if (localeReady) SplashScreen.hideAsync().catch(() => {});
  }, [localeReady]);

  if (!localeReady) return null;

  return (
    <>
    <NavigationContainer key={localeKey} ref={navigationRef} linking={linking} initialState={resumeState}>
      <Stack.Navigator screenOptions={screenOptions} initialRouteName={initialRoute}>
        <Stack.Screen
          name="Onboarding"
          component={OnboardingScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="GameSetup"
          component={GameSetupScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="Game"
          component={GuardedGame}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="FlagPuzzle"
          component={GuardedFlagPuzzle}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="Neighbors"
          component={GuardedNeighbors}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="FlagImpostor"
          component={GuardedFlagImpostor}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="CapitalConnection"
          component={GuardedCapitalConnection}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="GeoFacts"
          component={GeoFactsScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="Live"
          component={LiveScreen}
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="JoinChallenge"
          component={JoinChallengeScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="ChallengeResponse"
          component={ChallengeResponseScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="DailyShareReceive"
          component={DailyShareReceiveScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Results"
          component={GuardedResults}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => navigation.navigate('Home', undefined, { pop: true })} />,
            gestureEnabled: false,
          })}
        />
        <Stack.Screen
          name="Stats"
          component={StatsScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="Browse"
          component={BrowseScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
        <Stack.Screen
          name="Atlas"
          component={AtlasScreen}
          options={({ navigation }) => ({
            headerLeft: () => <BackButton onPress={() => leaveScreen(navigation)} />,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
    <ShortcutsHelp />
    </>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // The splash hides in AppContent once the first screen is ready
  useEffect(() => {
    // A font that fails to load must not leave the splash up for ever
    if (fontError) SplashScreen.hideAsync().catch(() => {});
  }, [fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ErrorBoundary>
          <AppContent />
          {Platform.OS === 'web' && <Analytics />}
        </ErrorBoundary>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

