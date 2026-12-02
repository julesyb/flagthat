import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import PressableScale from './PressableScale';
import { ChevronLeftIcon } from './Icons';
import { useTheme } from '../contexts/ThemeContext';
import { spacing } from '../utils/theme';
import { t } from '../utils/i18n';
import type { RootStackParamList } from '../types/navigation';

/**
 * The back arrow at the top of a pushed screen, drawn in the page itself.
 * The native stack header is off everywhere: on iOS 26 it floats over the
 * page and hid what sat under it. Goes back, or Home when nothing is behind.
 */
export default function BackBar({ onPress }: { onPress?: () => void }) {
  const { colors } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const back = onPress ?? (() => (navigation.canGoBack() ? navigation.goBack() : navigation.replace('Home')));
  return (
    <View style={styles.row}>
      <PressableScale onPress={back} hitSlop={12} style={styles.button} accessibilityRole="button" accessibilityLabel={t('app.goBack')}>
        <ChevronLeftIcon size={22} color={colors.text} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', minHeight: 44, alignItems: 'center' },
  // Pull the arrow onto the content edge while keeping a full tap area
  button: { padding: spacing.sm, marginLeft: -spacing.sm },
});
