import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
// Import single weights so only the three font files we use are bundled
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { CommonActions, NavigationContainer, NavigationContainerRefWithCurrent, NavigationState, useNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import GameSetupScreen from './src/screens/GameSetupScreen';
import GameScreen from './src/screens/GameScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import AtlasScreen from './src/screens/AtlasScreen';
import CountryScreen from './src/screens/CountryScreen';
import StatsScreen from './src/screens/StatsScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import BrowseScreen from './src/screens/BrowseScreen';
import FlagPuzzleScreen from './src/screens/FlagPuzzleScreen';
import NeighborsScreen from './src/screens/NeighborsScreen';
import ListGameScreen from './src/screens/ListGameScreen';
import WhereAmIScreen from './src/screens/WhereAmIScreen';
import DescribeScreen from './src/screens/DescribeScreen';
import FlagImpostorScreen from './src/screens/FlagImpostorScreen';
import CapitalConnectionScreen from './src/screens/CapitalConnectionScreen';
import GeoFactsScreen from './src/screens/GeoFactsScreen';
import JoinChallengeScreen from './src/screens/JoinChallengeScreen';
import LiveScreen from './src/screens/LiveScreen';
import ChallengeResponseScreen from './src/screens/ChallengeResponseScreen';
import DailyShareReceiveScreen from './src/screens/DailyShareReceiveScreen';
import ErrorBoundary from './src/components/ErrorBoundary';
import WebAnalytics from './src/components/WebAnalytics';
import ShortcutsHelp from './src/components/ShortcutsHelp';
import WebConfirmDialog from './src/components/WebConfirmDialog';
import { useKeyShortcuts } from './src/hooks/useKeyShortcuts';
import { useOfflineSync } from './src/hooks/useOfflineSync';
import { registerServiceWorker } from './src/utils/pwa';
import { isShortcutsHelpOpen, setShortcutsHelpOpen } from './src/utils/shortcutsHelp';
import { isWebDialogOpen } from './src/utils/webInput';
import { RootStackParamList } from './src/types/navigation';
import { linking } from './src/utils/linking';
import { markResultsRestored } from './src/utils/navState';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { useReduceMotion } from './src/hooks/useReduceMotion';
import { configureNotificationHandler, syncNotificationSchedule } from './src/utils/notifications';
import { initLocale, onLocaleChange } from './src/utils/i18n';
import { primeFlagLastShownCache, primeFlagStatsCache, primeAskedCache, getSettings, getLatestResultsReview } from './src/utils/storage';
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

const TAB_ROUTES = new Set(['Home', 'GameSetup', 'Stats', 'Browse', 'Settings']);

function useScreenOptions() {
  const { colors: c } = useTheme();
  const reduceMotion = useReduceMotion();
  return React.useCallback(({ route }: { route: { name: string } }) => ({
    // No native header anywhere: on iOS 26 it floats over the page and hid
    // content under it. Screens that need a way back draw BackBar themselves.
    headerShown: false,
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
const GAME_ROUTES: ReadonlySet<string> = new Set(['Game', 'FlagPuzzle', 'Neighbors', 'FlagImpostor', 'CapitalConnection', 'ListGame', 'WhereAmI', 'Describe', 'GeoFacts', 'Live']);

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
    const current = navigationRef.getCurrentRoute();
    if (!current || GAME_ROUTES.has(current.name)) return false;
    // Results has no screen to go back to; its back button goes Home too
    if (current.name === 'Results') {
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
const GuardedListGame = withConfigGuard(ListGameScreen);
const GuardedWhereAmI = withConfigGuard(WhereAmIScreen);
const GuardedFlagImpostor = withConfigGuard(FlagImpostorScreen);
const GuardedCapitalConnection = withConfigGuard(CapitalConnectionScreen);
function ResultsGuard(props: NativeStackScreenProps<RootStackParamList, 'Results'>) {
  const params = props.route.params as RootStackParamList['Results'] | undefined;
  const hasResults = !!params && !!params.config && typeof params.config === 'object' && Array.isArray(params.results);

  useEffect(() => {
    if (hasResults) return;
    let cancelled = false;
    getLatestResultsReview().then((review) => {
      if (cancelled) return;
      if (review) props.navigation.setParams({ ...review, reviewOnly: true });
      else props.navigation.replace('Home');
    }).catch(() => {
      if (!cancelled) props.navigation.replace('Home');
    });
    return () => { cancelled = true; };
  }, [hasResults, props.navigation]);

  if (!hasResults) return null;
  return <ResultsScreen {...props} />;
}

const GuardedResults = ResultsGuard;

function AppContent() {
  const [localeReady, setLocaleReady] = useState(false);
  const screenOptions = useScreenOptions();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  useGlobalShortcuts(navigationRef);
  // Watch the connection and send whatever was saved offline once it is back
  useOfflineSync();

  // A language change redraws every screen in the stack, keeping the player where they are
  const [localeKey, setLocaleKey] = useState(0);
  const [resumeState, setResumeState] = useState<NavigationState | undefined>(undefined);
  useEffect(() => onLocaleChange(() => {
    // Before the first screen is up (startup picking the saved language) there is nothing to keep
    // A Results screen drawn again must not save or count its round a second time
    setResumeState(navigationRef.isReady() ? markResultsRestored(navigationRef.getRootState()) : undefined);
    setLocaleKey((k) => k + 1);
  }), [navigationRef]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.title = 'Flag That';
      registerServiceWorker();
    }
    // Everything the first screen needs, read together
    Promise.all([
      getSettings(),
      initLocale(),
      primeFlagLastShownCache(),
      primeFlagStatsCache(),
      primeAskedCache(),
    ])
      .then(([settings]) => {
        // Apply saved toggles here so they hold even when a link skips Home
        setSoundsEnabled(settings.soundEnabled);
        setHapticsEnabled(settings.hapticsEnabled);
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
      <Stack.Navigator screenOptions={screenOptions} initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          name="GameSetup"
          component={GameSetupScreen}
          // Games is a tab with its own back arrow on the picked game: no stack header
        />
        <Stack.Screen
          name="Game"
          component={GuardedGame}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="FlagPuzzle"
          component={GuardedFlagPuzzle}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="Neighbors"
          component={GuardedNeighbors}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="ListGame"
          component={GuardedListGame}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="WhereAmI"
          component={GuardedWhereAmI}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="FlagImpostor"
          component={GuardedFlagImpostor}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="CapitalConnection"
          component={GuardedCapitalConnection}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="Describe"
          component={DescribeScreen}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="GeoFacts"
          component={GeoFactsScreen}
          // The quiz is a game: no swipe back out of a round
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="Live"
          component={LiveScreen}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="JoinChallenge"
          component={JoinChallengeScreen}
        />
        <Stack.Screen
          name="ChallengeResponse"
          component={ChallengeResponseScreen}
        />
        <Stack.Screen
          name="DailyShareReceive"
          component={DailyShareReceiveScreen}
        />
        <Stack.Screen
          name="Results"
          component={GuardedResults}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="Stats"
          component={StatsScreen}
        />
        <Stack.Screen
          name="Leaderboard"
          component={LeaderboardScreen}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />
        <Stack.Screen
          name="Browse"
          component={BrowseScreen}
        />
        <Stack.Screen
          name="Atlas"
          component={AtlasScreen}
        />
        <Stack.Screen
          name="Country"
          component={CountryScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
    <ShortcutsHelp />
    <WebConfirmDialog />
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
          <WebAnalytics />
        </ErrorBoundary>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

