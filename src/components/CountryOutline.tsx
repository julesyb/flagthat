import Svg, { Path } from 'react-native-svg';
import { outlineOf } from '../utils/worldMap';

/** Room left round the outline, as a share of its longer side. */
const PAD = 0.06;

/**
 * One country's outline on its own, filled, with nothing around it to say
 * where it is or how big (Where am I?). Decoration to a screen reader: the
 * screen around it says what it is.
 */
export default function CountryOutline({ id, size, color }: { id: string; size: number; color: string }) {
  const outline = outlineOf(id);
  if (!outline) return null;
  const { box, d } = outline;
  const pad = Math.max(box.w, box.h) * PAD;
  return (
    <Svg width={size} height={size} viewBox={`${box.x - pad} ${box.y - pad} ${box.w + pad * 2} ${box.h + pad * 2}`}>
      <Path d={d} fill={color} />
    </Svg>
  );
}
