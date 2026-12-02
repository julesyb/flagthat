import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, PanResponder, Platform, GestureResponderEvent } from 'react-native';
import ZoomControls from './ZoomControls';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, borderRadius } from '../utils/theme';
import { alpha } from '../utils/color';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { Box, WORLD_BOX, boxOf, fitAspect, viewBoxString, zoomedView, MAX_ZOOM } from '../utils/worldMap';
import { CountryStanding } from '../utils/atlas';
import { getFlagsForCategory } from '../data';
import { BaselineRegionId } from '../types';

interface Props {
  standings: Record<string, { standing: CountryStanding }>;
  /** Zoom to one region, or show the whole world. */
  region: BaselineRegionId | 'all';
  selected?: string | null;
  /** A country tapped, or null for a tap on the sea. */
  onSelect?: (id: string | null) => void;
  /** Countries named by the screen reader label on each shape. */
  labelFor?: (id: string) => string;
  /**
   * A small picture of the whole world inside a card (Home): no frame, no
   * taps, cropped to the land so it reads at a glance.
   */
  preview?: boolean;
}

/** The preview's crop: the world without the empty polar strips. */
const PREVIEW_BOX: Box = { x: 0, y: 30, w: WORLD_VIEWBOX.width, h: 470 };

/** The map frame's shape on screen: taller than the world so regions fill it. */
const FRAME_ASPECT = 4 / 3;

/**
 * The view for a region: the middle of its countries' centres (trimmed so a
 * far-flung country such as Russia or an island chain doesn't flatten the
 * zoom), padded, kept to the map's shape.
 */
function regionView(region: BaselineRegionId | 'all'): Box {
  const world = WORLD_BOX;
  if (region === 'all') return fitAspect(world, FRAME_ASPECT);
  const centres = getFlagsForCategory(region)
    .map((f) => boxOf(f.id))
    .filter((b): b is Box => !!b)
    .map((b) => [b.x + b.w / 2, b.y + b.h / 2] as const);
  if (centres.length === 0) return world;
  const xs = centres.map((c) => c[0]).sort((a, b) => a - b);
  const ys = centres.map((c) => c[1]).sort((a, b) => a - b);
  const pick = (arr: number[], q: number) => arr[Math.min(arr.length - 1, Math.max(0, Math.round(q * (arr.length - 1))))];
  // Trim the outer 10% so Russia's far east or a distant island doesn't widen the view
  const x0 = pick(xs, 0.1), x1 = pick(xs, 0.9), y0 = pick(ys, 0.05), y1 = pick(ys, 0.95);
  const pad = 30;
  return fitAspect({ x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2 }, FRAME_ASPECT);
}

/**
 * The atlas as a map: every country tinted by how well the player knows its
 * flag. Drawn from bundled outlines (Natural Earth), so it works offline and
 * follows the theme.
 */
type Touch = { pageX: number; pageY: number };
const spread = (t: Touch[]) => Math.hypot(t[0].pageX - t[1].pageX, t[0].pageY - t[1].pageY);

export default function AtlasMap({ standings, region, selected = null, onSelect, labelFor, preview = false }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const base = useMemo(() => (preview ? PREVIEW_BOX : regionView(region)), [region, preview]);

  // Zoom (1 = the region's own view) and the point the view is centred on
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState({ x: base.x + base.w / 2, y: base.y + base.h / 2 });
  useEffect(() => { setZoom(1); setCenter({ x: base.x + base.w / 2, y: base.y + base.h / 2 }); }, [base]);
  const view = preview ? base : zoomedView(base, zoom, center.x, center.y);

  // Map units per screen pixel, so outlines stay a crisp hairline at any zoom
  const [frameWidth, setFrameWidth] = useState(0);
  const unitsPerPx = view.w / (frameWidth || 340);
  const stroke = unitsPerPx * (preview ? 0.6 : 0.9);

  // Latest values for the gesture handlers, which are made once
  const live = useRef({ zoom, center, base, unitsPerPx });
  live.current = { zoom, center, base, unitsPerPx };
  const moveTo = (z: number, cx: number, cy: number) => {
    const b = live.current.base;
    const nz = Math.min(MAX_ZOOM, Math.max(1, z));
    const v = zoomedView(b, nz, cx, cy);
    setZoom(nz);
    setCenter({ x: v.x + v.w / 2, y: v.y + v.h / 2 });
  };
  const zoomBy = (factor: number) => moveTo(live.current.zoom * factor, live.current.center.x, live.current.center.y);

  // Drag to move, pinch to zoom. Taps still reach the countries: a gesture only
  // takes over once a finger has moved or a second finger is down.
  const start = useRef({ zoom: 1, center: { x: 0, y: 0 }, dist: 0 });
  // A drag or pinch ends with the finger lifting over a country: that's not a tap
  const dragged = useRef(false);
  const pick = (id: string | null) => { if (!dragged.current) onSelect?.(id); };
  const pan = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_e, g) => g.numberActiveTouches >= 2 || Math.abs(g.dx) + Math.abs(g.dy) > 6,
    onPanResponderGrant: (e: GestureResponderEvent) => {
      dragged.current = true;
      const touches = e.nativeEvent.touches as unknown as Touch[];
      start.current = { zoom: live.current.zoom, center: live.current.center, dist: touches.length >= 2 ? spread(touches) : 0 };
    },
    onPanResponderMove: (e: GestureResponderEvent, g) => {
      const touches = e.nativeEvent.touches as unknown as Touch[];
      if (touches.length >= 2) {
        const d = spread(touches);
        if (!start.current.dist) start.current = { ...start.current, dist: d, zoom: live.current.zoom };
        moveTo(start.current.zoom * (d / start.current.dist), live.current.center.x, live.current.center.y);
      } else {
        const upp = live.current.unitsPerPx;
        moveTo(live.current.zoom, start.current.center.x - g.dx * upp, start.current.center.y - g.dy * upp);
      }
    },
    onPanResponderTerminationRequest: () => false,
    // Let the tap that ends a drag pass first, then taps count again
    onPanResponderRelease: () => { setTimeout(() => { dragged.current = false; }, 50); },
    onPanResponderTerminate: () => { dragged.current = false; },
  }), []);

  // Computers: the scroll wheel or a trackpad pinch zooms in on the pointer
  const frameRef = useRef<React.ComponentRef<typeof View>>(null);
  useEffect(() => {
    if (Platform.OS !== 'web' || preview) return;
    const el = frameRef.current as unknown as HTMLElement | null;
    if (!el?.addEventListener) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const { zoom: z, center: c, base: b } = live.current;
      const v = zoomedView(b, z, c.x, c.y);
      const fx = (e.clientX - r.left) / r.width;
      const fy = (e.clientY - r.top) / r.height;
      const ux = v.x + fx * v.w;
      const uy = v.y + fy * v.h;
      const nz = Math.min(MAX_ZOOM, Math.max(1, z * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002))));
      const w = b.w / nz;
      const h = b.h / nz;
      moveTo(nz, ux - fx * w + w / 2, uy - fy * h + h / 2);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [preview]);

  const learningFill = alpha(colors.accentBlock, 0.45);
  // Land a clear step off the sea, so borders between countries read
  const landFill = isDark ? colors.lineControl : colors.line;
  const ground = colors.surface;
  const fill = (id: string) => {
    const st = standings[id]?.standing ?? 'new';
    if (st === 'known') return colors.accentBlock;
    // A half-strength amber reads as "on the way" in both themes
    if (st === 'learning' || st === 'fading') return learningFill;
    return landFill;
  };
  const ids = Object.keys(COUNTRY_SHAPES);

  return (
    <View
      ref={frameRef}
      style={preview ? styles.preview : styles.frame}
      pointerEvents={preview ? 'none' : 'auto'}
      importantForAccessibility={preview ? 'no-hide-descendants' : 'auto'}
      accessibilityElementsHidden={preview}
      onLayout={(e) => setFrameWidth(e.nativeEvent.layout.width)}
      {...(preview ? {} : pan.panHandlers)}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox={viewBoxString(view)}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* The sea: tapping it clears the picked country */}
        {onSelect && (
          <Rect x={view.x} y={view.y} width={view.w} height={view.h} fill="transparent" onPress={() => pick(null)} />
        )}
        <G>
          {ids.map((id) => (
            <Path
              key={id}
              d={COUNTRY_SHAPES[id]}
              fill={fill(id)}
              stroke={id === selected ? colors.text : ground}
              strokeWidth={id === selected ? stroke * 2.5 : stroke}
              onPress={onSelect ? () => pick(id) : undefined}
              accessibilityLabel={labelFor?.(id)}
            />
          ))}
          {Object.entries(COUNTRY_DOTS).map(([id, [x, y]]) => (
            <Circle
              key={id}
              cx={x}
              cy={y}
              r={unitsPerPx * 4}
              fill={fill(id)}
              stroke={id === selected ? colors.text : colors.lineControl}
              strokeWidth={stroke}
              onPress={onSelect ? () => pick(id) : undefined}
              accessibilityLabel={labelFor?.(id)}
            />
          ))}
        </G>
      </Svg>
      {!preview && (
        <ZoomControls canZoomIn={zoom < MAX_ZOOM} canZoomOut={zoom > 1} onZoomIn={() => zoomBy(2)} onZoomOut={() => zoomBy(0.5)} />
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    frame: {
      width: '100%',
      aspectRatio: FRAME_ASPECT,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
    },
    preview: {
      width: '100%',
      aspectRatio: PREVIEW_BOX.w / PREVIEW_BOX.h,
    },
  });
