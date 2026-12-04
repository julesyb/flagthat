import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';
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
import CountryScreen from './src/screens/CountryScreen';
import StatsScreen from './src/screens/StatsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import BrowseScreen from './src/screens/BrowseScreen';
import FlagPuzzleScreen from './src/screens/FlagPuzzleScreen';
import NeighborsScreen from './src/screens/NeighborsScreen';
import ListGameScreen from './src/screens/ListGameScreen';
import FlagImpostorScreen from './src/screens/FlagImpostorScreen';
import CapitalConnectionScreen from './src/screens/CapitalConnectionScreen';
import GeoFactsScreen from './src/screens/GeoFactsScreen';
import JoinChallengeScreen from './src/screens/JoinChallengeScreen';
import LiveScreen from './src/screens/LiveScreen';
import ChallengeResponseScreen from './src/screens/ChallengeResponseScreen';
import DailyShareReceiveScreen from './src/screens/DailyShareReceiveScreen';
import ErrorBoundary from './src/components/ErrorBoundary';
import ShortcutsHelp from './src/components/ShortcutsHelp';
import { useKeyShortcuts } from './src/hooks/useKeyShortcuts';
import { isShortcutsHelpOpen, setShortcutsHelpOpen } from './src/utils/shortcutsHelp';
import { isWebDialogOpen } from './src/utils/webInput';
import { RootStackParamList } from './src/types/navigation';
import { linking } from './src/utils/linking';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { useReduceMotion } from './src/hooks/useReduceMotion';
import { configureNotificationHandler, syncNotificationSchedule } from './src/utils/notifications';
import { initLocale, onLocaleChange } from './src/utils/i18n';
import { primeFlagLastShownCache, primeFlagStatsCache, getSettings } from './src/utils/storage';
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
const GAME_ROUTES: ReadonlySet<string> = new Set(['Game', 'FlagPuzzle', 'Neighbors', 'FlagImpostor', 'CapitalConnection', 'ListGame', 'GeoFacts', 'Live']);

/** GeoFacts is a game only in its quiz; browsing facts goes back like any page. */
function isGameRoute(route: { name: string; params?: object }): boolean {
  if (route.name === 'GeoFacts') return (route.params as RootStackParamList['GeoFacts'])?.tab === 'quiz';
  return GAME_ROUTES.has(route.name);
}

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
    if (!current || isGameRoute(current)) return false;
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
const GuardedFlagImpostor = withConfigGuard(FlagImpostorScreen);
const GuardedCapitalConnection = withConfigGuard(CapitalConnectionScreen);
const GuardedResults = withConfigGuard(ResultsScreen);

function AppContent() {
  const [localeReady, setLocaleReady] = useState(false);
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
      getSettings(),
      initLocale(),
      primeFlagLastShownCache(),
      primeFlagStatsCache(),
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
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="GameSetup"
          component={GameSetupScreen}
          // Games is a tab with its own back arrow on the picked game: no stack header
          options={{ headerShown: false }}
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
          name="ListGame"
          component={GuardedListGame}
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
          // The quiz is a game: no swipe back out of a round
          options={({ route }) => ({ gestureEnabled: !isGameRoute(route) })}
        />
        <Stack.Screen
          name="Live"
          component={LiveScreen}
          options={{ headerShown: false, gestureEnabled: false }}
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
          options={{ headerShown: false }}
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

