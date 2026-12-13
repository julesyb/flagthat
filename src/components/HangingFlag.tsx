import { ComponentRef, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing } from '../utils/theme';
import { getFlagAspect } from '../data/flagAssets';
import FlagImage, { FLAG_MAT } from './FlagImage';

// The frame hangs from a pin above its middle, a little crooked
const STRING_H = spacing.xl;
const PIN_R = 4;
const TILT_DEG = -2.5;
/** The widest the frame gets, and its box's height as a share of its width. */
const MAX_BOX_W = 264;
const BOX_RATIO = 0.62;
// A tilted frame's corners reach a little past its box, so the strings' canvas is wider than it
const OVERHANG = spacing.sm;

interface Props {
  countryCode: string;
  /** The widest the frame gets (smaller while the keyboard is up). */
  maxWidth?: number;
  /** Called with where the block ends, in window coordinates, so the screen can paint the amber down to there. */
  onBottom?: (y: number) => void;
  /** Fade-in of the picture, as on `FlagImage`. */
  transition?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * The flag a question is about: framed like a print and hung from a pin on
 * amber. The amber is not drawn here: the screen paints it from its very top,
 * edge to edge, down to where this block ends (`onBottom`), so it has no
 * sides or top of its own and doesn't fade with the question. The mat hugs
 * the flag at its true shape and the strings run to the mat's top corners.
 */
export default function HangingFlag({ countryCode, maxWidth = MAX_BOX_W, onBottom, transition, style }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [width, setWidth] = useState(0);
  const block = useRef<ComponentRef<typeof View>>(null);
  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
    if (onBottom) block.current?.measureInWindow((_x: number, y: number, _w: number, h: number) => onBottom(y + h));
  };

  const boxW = Math.max(0, Math.min(maxWidth, width - 2 * spacing.lg));
  const boxH = boxW * BOX_RATIO;
  const aspect = getFlagAspect(countryCode);
  const flagW = Math.max(0, Math.min(boxW - 2 * FLAG_MAT, (boxH - 2 * FLAG_MAT) * aspect));
  const matW = flagW + 2 * FLAG_MAT;
  const matH = flagW / aspect + 2 * FLAG_MAT;
  const cx = boxW / 2;
  // Centred in its box, so a wide flag and a square one hang at the same height
  const cy = STRING_H + boxH / 2;
  const rad = (TILT_DEG * Math.PI) / 180;
  const corner = (dx: number) => ({
    x: cx + dx * Math.cos(rad) + (matH / 2) * Math.sin(rad),
    y: cy + dx * Math.sin(rad) - (matH / 2) * Math.cos(rad),
  });
  const left = corner(-matW / 2);
  const right = corner(matW / 2);

  return (
    <View ref={block} style={[styles.block, style]} onLayout={onLayout}>
      {boxW > 0 && (
        <View style={{ width: boxW, height: STRING_H + boxH }}>
          <Svg width={boxW + 2 * OVERHANG} height={STRING_H + boxH} style={styles.strings}>
            <Line x1={cx + OVERHANG} y1={PIN_R + 1} x2={left.x + OVERHANG} y2={left.y} stroke={colors.accentInk} strokeWidth={1} />
            <Line x1={cx + OVERHANG} y1={PIN_R + 1} x2={right.x + OVERHANG} y2={right.y} stroke={colors.accentInk} strokeWidth={1} />
            <Circle cx={cx + OVERHANG} cy={PIN_R + 1} r={PIN_R} fill={colors.accentInk} />
          </Svg>
          {/* The mat is drawn here, not by FlagImage's own frame: that one measures itself, and a tilted box measures too big on the web */}
          <View style={[styles.frame, { left: cx - matW / 2, top: cy - matH / 2, width: matW, height: matH }]}>
            <FlagImage countryCode={countryCode} size="large" fill hideLabel transition={transition} />
          </View>
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  block: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  strings: { position: 'absolute', top: 0, left: -OVERHANG },
  frame: {
    position: 'absolute',
    padding: FLAG_MAT - 1,
    borderWidth: 1,
    borderColor: colors.flagEdge,
    backgroundColor: colors.flagMat,
    transform: [{ rotate: `${TILT_DEG}deg` }],
  },
});
