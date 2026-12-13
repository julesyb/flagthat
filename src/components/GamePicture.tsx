import { ReactNode, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, borderRadius, fontFamily, fontSize, ThemeColors } from '../utils/theme';
import { getFlagById } from '../data';
import { flagName } from '../data/countryNames';
import { placeName } from '../data/placeNames';
import { generateFakeFlag, mulberry32 } from '../utils/fakeFlags';
import FlagImage from './FlagImage';
import FakeFlagSvg from './FakeFlagSvg';
import CornerFrame from './CornerFrame';

export type GamePictureKind = 'quiz' | 'facts' | 'flagpuzzle' | 'neighbors' | 'impostor' | 'capitalconnection' | 'list';

const PICTURE_HEIGHT = 72;
const SMALL_FLAG = 40;
const MID_FLAG = 52;
const WIDE_FLAG = 84;
const QUIZ_FLAG = 96;
const MARK_WIDTH = 2;
const TILT = '-8deg';
/** Which tiles of the puzzle flag are still covered (three across, two down). */
const PUZZLE_COVERED = [true, false, true, true, true, false];
/** Always the same fake, a hard one: it has to look like it could be a real flag. */
const IMPOSTOR_FAKE = generateFakeFlag(mulberry32(22), 'hard');

const nameOf = (code: string) => {
  const flag = getFlagById(code);
  return flag ? flagName(flag) : '';
};

/**
 * A small picture of what a game asks: the cards on Choose your game show
 * these instead of an icon. Decoration only, so screen readers skip it and
 * read the card's own label.
 */
export default function GamePicture({ kind }: { kind: GamePictureKind }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const flag = (code: string, width: number) => (
    <View style={{ width, height: (width * 2) / 3 }}>
      <FlagImage countryCode={code} size={width > 64 ? 'medium' : 'small'} fill transition={0} />
    </View>
  );

  let picture: ReactNode;
  switch (kind) {
    case 'quiz':
      // The one flag you name, framed as it is in the round
      picture = (
        <View style={styles.quizFlag}>
          <FlagImage countryCode="se" size="medium" fill framed transition={0} />
        </View>
      );
      break;
    case 'facts':
      picture = (
        <CornerFrame arm={spacing.md} style={styles.question}>
          <Text style={styles.questionMark}>?</Text>
        </CornerFrame>
      );
      break;
    case 'flagpuzzle':
      picture = (
        <View>
          {flag('br', WIDE_FLAG)}
          <View style={styles.tiles}>
            {PUZZLE_COVERED.map((covered, i) => (
              <View key={i} style={[styles.tile, covered && styles.tileCovered]} />
            ))}
          </View>
        </View>
      );
      break;
    case 'neighbors':
      // A country between two it borders
      picture = (
        <>
          {flag('ca', SMALL_FLAG)}
          <View style={styles.marked}>{flag('us', MID_FLAG)}</View>
          {flag('mx', SMALL_FLAG)}
        </>
      );
      break;
    case 'impostor':
      // Two real flags and a made-up one
      picture = (
        <>
          {flag('jp', SMALL_FLAG)}
          {flag('kr', SMALL_FLAG)}
          <View style={[styles.marked, styles.tilted]}>
            <FakeFlagSvg flag={IMPOSTOR_FAKE} width={SMALL_FLAG} height={(SMALL_FLAG * 2) / 3} edgeColor={colors.flagEdge} />
          </View>
        </>
      );
      break;
    case 'capitalconnection':
      picture = (
        <>
          {flag('ke', MID_FLAG)}
          <View style={styles.link} />
          <View style={styles.dot} />
          <Text style={styles.place} numberOfLines={1}>{placeName('Nairobi')}</Text>
        </>
      );
      break;
    case 'list':
      picture = (
        <View style={styles.lines}>
          {['se', 'es', ''].map((code) => (
            <View key={code} style={[styles.line, !code && styles.lineEmpty]}>
              <Text style={styles.lineText} numberOfLines={1}>{code ? nameOf(code) : ' '}</Text>
            </View>
          ))}
        </View>
      );
      break;
  }

  return (
    <View style={styles.picture} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
      {picture}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  picture: { height: PICTURE_HEIGHT, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  quizFlag: { width: QUIZ_FLAG, height: PICTURE_HEIGHT },
  question: { width: WIDE_FLAG, height: (WIDE_FLAG * 2) / 3 },
  questionMark: { fontFamily: fontFamily.display, fontSize: fontSize.title, color: colors.text },
  tiles: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, flexDirection: 'row', flexWrap: 'wrap' },
  tile: { width: '33.333%', height: '50%', borderWidth: 1, borderColor: colors.surface },
  tileCovered: { backgroundColor: colors.track },
  marked: { padding: spacing.xxs, borderWidth: MARK_WIDTH, borderColor: colors.accentMark },
  tilted: { transform: [{ rotate: TILT }] },
  link: { width: spacing.md, height: 1, backgroundColor: colors.textTertiary },
  dot: { width: spacing.sm, height: spacing.sm, borderRadius: borderRadius.full, backgroundColor: colors.accentMark },
  place: { fontFamily: fontFamily.body, fontSize: fontSize.xs, color: colors.textSecondary, flexShrink: 1 },
  lines: { width: WIDE_FLAG + spacing.md, gap: spacing.xs },
  line: { height: spacing.md + spacing.xs, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: colors.text },
  lineEmpty: { borderBottomColor: colors.lineControl },
  lineText: { fontFamily: fontFamily.body, fontSize: fontSize.xs, color: colors.text },
});
