import { useMemo } from 'react';
import Svg, { Path } from 'react-native-svg';
import { FakeFlag } from '../utils/fakeFlags';
import { specToShapes } from '../utils/flagGeometry';

interface Props {
  flag: FakeFlag;
  width: number;
  height: number;
}

/**
 * Draws a generated flag inside a width x height box, keeping the flag's own
 * proportions and centring it (like FlagImage's contain fit). Straight-edged
 * paths only: no circles or arcs.
 */
export default function FakeFlagSvg({ flag, width, height }: Props) {
  const { spec } = flag;
  const paths = useMemo(() => {
    let w = width;
    let h = width / spec.ratio;
    if (h > height) {
      h = height;
      w = height * spec.ratio;
    }
    const ox = (width - w) / 2;
    const oy = (height - h) / 2;
    const pt = (x: number, y: number) => `${(ox + x * w).toFixed(2)},${(oy + y * h).toFixed(2)}`;
    return specToShapes(spec).map((shape) => ({
      color: shape.color,
      d: shape.rings.map((ring) => `M${ring.map(([x, y]) => pt(x, y)).join('L')}Z`).join(''),
    }));
  }, [spec, width, height]);

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {paths.map((p, i) => (
        <Path key={i} d={p.d} fill={p.color} fillRule="evenodd" />
      ))}
    </Svg>
  );
}
