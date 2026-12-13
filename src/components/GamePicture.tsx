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
import CountryOutline from './CountryOutline';
import Svg, { Path } from 'react-native-svg';

export type GamePictureKind = 'quiz' | 'facts' | 'flagpuzzle' | 'neighbors' | 'impostor' | 'capitalconnection' | 'list' | 'whereami' | 'describe';

const PICTURE_HEIGHT = 72;
const SMALL_FLAG = 40;
const MID_FLAG = 52;
const WIDE_FLAG = 84;
const QUIZ_FLAG = 96;
const MARK_WIDTH = 2;
const TILT = '-8deg';
/** Where am I?: a country everyone knows by its shape, and the pin that asks where it is. */
const WHERE_COUNTRY = 'it';
const PIN_WIDTH = 30;
const PIN_HEIGHT = 42;
const PIN_PATH = 'M0 0 C -3 -8 -9 -12 -9 -19 A 9 9 0 1 1 9 -19 C 9 -12 3 -8 0 0 Z';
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
 * read the card's own label. `playful` (the big one on the picked game) sets
 * the flags a little askew, like prints dropped on a table.
 */
export default function GamePicture({ kind, playful }: { kind: GamePictureKind; playful?: boolean }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const flag = (code: string, width: number, tilt?: string) => (
    <View style={[{ width, height: (width * 2) / 3 }, playful && tilt ? { transform: [{ rotate: tilt }] } : undefined]}>
      <FlagImage countryCode={code} size={width > 64 ? 'medium' : 'small'} fill transition={0} />
    </View>
  );

  let picture: ReactNode;
  switch (kind) {
    case 'quiz':
      // Playful: the flag to name on top of a small pile of others
      picture = playful ? (
        <View>
          <View style={styles.under}>{flag('br', QUIZ_FLAG, '-9deg')}</View>
          <View style={styles.under}>{flag('jp', QUIZ_FLAG, '7deg')}</View>
          {flag('se', QUIZ_FLAG, '-2deg')}
        </View>
      ) : flag('se', QUIZ_FLAG);
      break;
    case 'facts':
      // Playful: it already sits in the big corners, so only the mark, a little askew
      picture = playful ? (
        <Text style={[styles.questionMark, styles.askewRight]}>?</Text>
      ) : (
        <CornerFrame arm={spacing.md} style={styles.question}>
          <Text style={styles.questionMark}>?</Text>
        </CornerFrame>
      );
      break;
    case 'flagpuzzle':
      picture = (
        <View style={playful && styles.askew}>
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
          {flag('ca', SMALL_FLAG, '-7deg')}
          <View style={styles.marked}>{flag('us', MID_FLAG)}</View>
          {flag('mx', SMALL_FLAG, '6deg')}
        </>
      );
      break;
    case 'impostor':
      // Two real flags and a made-up one
      picture = (
        <>
          {flag('jp', SMALL_FLAG, '-4deg')}
          {flag('kr', SMALL_FLAG, '3deg')}
          <View style={[styles.marked, styles.tilted]}>
            <FakeFlagSvg flag={IMPOSTOR_FAKE} width={SMALL_FLAG} height={(SMALL_FLAG * 2) / 3} edgeColor={colors.flagEdge} />
          </View>
        </>
      );
      break;
    case 'capitalconnection':
      picture = (
        <>
          {flag('ke', MID_FLAG, '-4deg')}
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
    case 'whereami':
      picture = (
        <>
          <View style={playful && styles.askew}>
            <CountryOutline id={WHERE_COUNTRY} size={PICTURE_HEIGHT} color={colors.track} />
          </View>
          <View style={[styles.pin, playful && styles.askewRight]}>
            <Svg width={PIN_WIDTH} height={PIN_HEIGHT} viewBox="-11 -30 22 31">
              <Path d={PIN_PATH} fill={colors.button} stroke={colors.buttonEdge} strokeWidth={1} />
            </Svg>
            <Text style={styles.pinMark}>?</Text>
          </View>
        </>
      );
      break;
    case 'describe':
      // A phone tipped on its side with a flag on it, and the friends describing it
      picture = (
        <>
          <View style={[styles.phone, styles.tilted]}>
            {flag('jp', MID_FLAG)}
            <View style={styles.phoneButton} />
          </View>
          <View style={styles.talking}>
            <View style={[styles.bubble, playful && styles.askewRight]}>
              <View style={styles.bubbleTail} />
              {[0, 1, 2].map((i) => <View key={i} style={styles.bubbleDot} />)}
            </View>
            <View style={styles.friends}>
              {[false, true, false].map((front, i) => (
                <View key={i} style={[styles.friend, front && styles.friendFront]}>
                  <View style={[styles.friendHead, front && styles.friendHeadFront]} />
                  <View style={[styles.friendBody, front && styles.friendBodyFront]} />
                </View>
              ))}
            </View>
          </View>
        </>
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
  question: { width: WIDE_FLAG, height: (WIDE_FLAG * 2) / 3 },
  questionMark: { fontFamily: fontFamily.display, fontSize: fontSize.title, color: colors.text },
  tiles: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, flexDirection: 'row', flexWrap: 'wrap' },
  tile: { width: '33.333%', height: '50%', borderWidth: 1, borderColor: colors.surface },
  tileCovered: { backgroundColor: colors.track },
  marked: { padding: spacing.xxs, borderWidth: MARK_WIDTH, borderColor: colors.accentMark },
  askew: { transform: [{ rotate: '-4deg' }] },
  askewRight: { transform: [{ rotate: '8deg' }] },
  under: { position: 'absolute', top: 0, left: 0 },
  tilted: { transform: [{ rotate: TILT }] },
  link: { width: spacing.md, height: 1, backgroundColor: colors.textTertiary },
  dot: { width: spacing.sm, height: spacing.sm, borderRadius: borderRadius.full, backgroundColor: colors.accentMark },
  place: { fontFamily: fontFamily.body, fontSize: fontSize.xs, color: colors.textSecondary, flexShrink: 1 },
  pin: { width: PIN_WIDTH, height: PIN_HEIGHT },
  // The mark sits in the pin's round head, the top two thirds of it
  pinMark: { position: 'absolute', top: 0, left: 0, right: 0, height: (PIN_HEIGHT * 2) / 3, textAlign: 'center', textAlignVertical: 'center', lineHeight: (PIN_HEIGHT * 2) / 3, fontFamily: fontFamily.display, fontSize: fontSize.sm, color: colors.onButton },
  phone: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, padding: spacing.xs, borderWidth: MARK_WIDTH, borderColor: colors.text, borderRadius: borderRadius.md, backgroundColor: colors.surface },
  phoneButton: { width: spacing.xs, height: spacing.md, borderRadius: borderRadius.full, backgroundColor: colors.lineControl },
  talking: { alignItems: 'center' },
  bubble: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.sm, height: spacing.md + spacing.xs, marginBottom: spacing.xs, borderWidth: 1, borderColor: colors.accentSoftEdge, borderRadius: borderRadius.md, backgroundColor: colors.accentSoft },
  bubbleTail: { position: 'absolute', left: spacing.sm, bottom: -spacing.xs, width: spacing.sm, height: spacing.sm, backgroundColor: colors.accentSoft, borderRightWidth: 1, borderBottomWidth: 1, borderColor: colors.accentSoftEdge, transform: [{ rotate: '45deg' }] },
  bubbleDot: { width: spacing.xs, height: spacing.xs, borderRadius: borderRadius.full, backgroundColor: colors.onAccentSoft },
  friends: { flexDirection: 'row', alignItems: 'flex-end' },
  friend: { alignItems: 'center', marginHorizontal: -spacing.xxs },
  // The one in front is a little bigger and soft amber
  friendFront: { zIndex: 1, marginHorizontal: -spacing.xs },
  friendHead: { width: spacing.md - spacing.xxs, height: spacing.md - spacing.xxs, borderRadius: borderRadius.full, borderWidth: MARK_WIDTH, borderColor: colors.text, backgroundColor: colors.surface, marginBottom: -spacing.xxs, zIndex: 1 },
  friendHeadFront: { width: spacing.md + spacing.xxs, height: spacing.md + spacing.xxs, backgroundColor: colors.accentSoft },
  friendBody: { width: spacing.lg, height: spacing.md - spacing.xxs, borderTopLeftRadius: spacing.md, borderTopRightRadius: spacing.md, borderWidth: MARK_WIDTH, borderBottomWidth: 0, borderColor: colors.text, backgroundColor: colors.surface },
  friendBodyFront: { width: spacing.lg + spacing.sm, height: spacing.md + spacing.xs, backgroundColor: colors.accentSoft },
  lines: { width: WIDE_FLAG + spacing.md, gap: spacing.xs },
  line: { height: spacing.md + spacing.xs, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: colors.text },
  lineEmpty: { borderBottomColor: colors.lineControl },
  lineText: { fontFamily: fontFamily.body, fontSize: fontSize.xs, color: colors.text },
});
