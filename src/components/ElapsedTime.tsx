import { useEffect, useMemo, useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { fontFamily, fontSize, layout, ThemeColors } from '../utils/theme';
import { formatClock } from '../utils/gameHelpers';
import { t } from '../utils/i18n';

interface ElapsedTimeProps {
  startedAt: number;
  /** Once set, the clock holds at this moment */
  stoppedAt?: number;
}

/**
 * A clock counting up from `startedAt`. It ticks on its own, so the screen
 * around it doesn't redraw every second. Sized to sit in GameTopBar's right slot.
 */
export default function ElapsedTime({ startedAt, stoppedAt }: ElapsedTimeProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (stoppedAt !== undefined) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [stoppedAt]);

  const clock = formatClock((stoppedAt ?? now) - startedAt);
  return (
    <Text style={styles.clock} accessibilityLabel={`${t('common.time')}: ${clock}`}>
      {clock}
    </Text>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  clock: {
    width: layout.backButtonWidth,
    textAlign: 'right',
    fontFamily: fontFamily.uiLabelMedium,
    fontSize: fontSize.body,
    fontVariant: ['tabular-nums'],
    color: colors.textSecondary,
  },
});
