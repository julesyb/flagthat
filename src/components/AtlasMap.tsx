import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, PanResponder, Platform, GestureResponderEvent } from 'react-native';
import ZoomControls from './ZoomControls';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, borderRadius } from '../utils/theme';
import { alpha } from '../utils/color';
import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { Box, WORLD_BOX, boxOf, fitAspect, viewBoxString, zoomedView, MAX_ZOOM, countryAt, framePointToMap } from '../utils/worldMap';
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
  /** What a screen reader says for the map as a whole. */
  label?: string;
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
 *
 * The drawing takes no touches (like the Home preview). One handler on the
 * frame does it all: a tap finds the country under the finger from the
 * outlines (`countryAt`), a drag moves, a pinch zooms. Giving every country its
 * own touch target froze phones: taps stopped landing anywhere on the screen.
 */
type Touch = { pageX: number; pageY: number };
const spread = (t: Touch[]) => Math.hypot(t[0].pageX - t[1].pageX, t[0].pageY - t[1].pageY);
/** How far a finger can wander and still count as a tap, in pixels. */
const TAP_SLOP = 8;
/** How near a tap must land to a dot country, in pixels. */
const DOT_REACH_PX = 14;

/**
 * One country, memoised so a drag or pinch, which only moves the view,
 * redraws none of them.
 */
const CountryShape = memo(function CountryShape({ d, fill, stroke, strokeWidth }: {
  d: string;
  fill: string;
  stroke: string;
  /** Only the picked country sets its own; the rest take the group's. */
  strokeWidth?: number;
}) {
  return <Path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />;
});

export default function AtlasMap({ standings, region, selected = null, onSelect, label, preview = false }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const base = useMemo(() => (preview ? PREVIEW_BOX : regionView(region)), [region, preview]);

  // Zoom (1 = the region's own view) and the point the view is centred on
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState({ x: base.x + base.w / 2, y: base.y + base.h / 2 });
  useEffect(() => { setZoom(1); setCenter({ x: base.x + base.w / 2, y: base.y + base.h / 2 }); }, [base]);
  const view = preview ? base : zoomedView(base, zoom, center.x, center.y);

  // Map units per screen pixel, so outlines stay a crisp hairline at any zoom
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });
  const unitsPerPx = view.w / (frameSize.w || 340);
  const stroke = unitsPerPx * (preview ? 0.6 : 0.9);

  // Latest values for the gesture handlers, which are made once
  const live = useRef({ zoom, center, base, unitsPerPx, view, frameSize });
  live.current = { zoom, center, base, unitsPerPx, view, frameSize };
  // Finger moves come faster than frames: keep the latest and draw once a frame
  const pending = useRef<{ z: number; cx: number; cy: number } | null>(null);
  const frame = useRef<number | null>(null);
  const apply = () => {
    frame.current = null;
    const next = pending.current;
    pending.current = null;
    if (!next) return;
    const nz = Math.min(MAX_ZOOM, Math.max(1, next.z));
    const v = zoomedView(live.current.base, nz, next.cx, next.cy);
    const c = { x: v.x + v.w / 2, y: v.y + v.h / 2 };
    // The handlers read this before the next render lands
    live.current = { ...live.current, zoom: nz, center: c };
    setZoom(nz);
    setCenter(c);
  };
  const moveTo = (z: number, cx: number, cy: number) => {
    pending.current = { z, cx, cy };
    if (frame.current === null) frame.current = requestAnimationFrame(apply);
  };
  useEffect(() => () => { if (frame.current !== null) cancelAnimationFrame(frame.current); }, []);
  const zoomBy = (factor: number) => moveTo(live.current.zoom * factor, live.current.center.x, live.current.center.y);

  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  // Where the finger came down (in the frame), and whether it has since become a drag or pinch
  const start = useRef({ zoom: 1, center: { x: 0, y: 0 }, dist: 0, x: 0, y: 0, moved: false });
  const pan = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (e: GestureResponderEvent) => {
      const touches = e.nativeEvent.touches as unknown as Touch[];
      start.current = {
        zoom: live.current.zoom,
        center: live.current.center,
        dist: touches.length >= 2 ? spread(touches) : 0,
        x: e.nativeEvent.locationX,
        y: e.nativeEvent.locationY,
        moved: touches.length >= 2,
      };
    },
    onPanResponderMove: (e: GestureResponderEvent, g) => {
      const touches = e.nativeEvent.touches as unknown as Touch[];
      if (!start.current.moved && touches.length < 2 && Math.abs(g.dx) + Math.abs(g.dy) <= TAP_SLOP) return;
      start.current.moved = true;
      if (touches.length >= 2) {
        const d = spread(touches);
        if (!start.current.dist) start.current = { ...start.current, dist: d, zoom: live.current.zoom };
        moveTo(start.current.zoom * (d / start.current.dist), live.current.center.x, live.current.center.y);
      } else {
        const upp = live.current.unitsPerPx;
        moveTo(live.current.zoom, start.current.center.x - g.dx * upp, start.current.center.y - g.dy * upp);
      }
    },
    // Hold on to a drag, but let anything else have a touch that hasn't moved
    onPanResponderTerminationRequest: () => !start.current.moved,
    onPanResponderRelease: () => {
      if (start.current.moved) return;
      const { view: v, frameSize: f, unitsPerPx: upp } = live.current;
      if (!f.w || !f.h) return;
      const p = framePointToMap(start.current.x, start.current.y, f.w, f.h, v);
      onSelectRef.current?.(countryAt(p.x, p.y, DOT_REACH_PX * upp));
    },
    onPanResponderTerminate: () => { start.current.moved = false; },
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
  const interactive = !preview && !!onSelect;

  return (
    <View
      ref={frameRef}
      style={preview ? styles.preview : styles.frame}
      pointerEvents={preview ? 'none' : 'box-none'}
      importantForAccessibility={preview ? 'no-hide-descendants' : 'auto'}
      accessibilityElementsHidden={preview}
      onLayout={(e) => setFrameSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
    >
      {/* The touch layer: the map under it is a picture */}
      <View
        style={StyleSheet.absoluteFill}
        accessible={!!label}
        accessibilityRole="image"
        accessibilityLabel={label}
        {...(interactive ? pan.panHandlers : {})}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox={viewBoxString(view)}
          preserveAspectRatio="xMidYMid meet"
          pointerEvents="none"
        >
          {/* The hairline is set once on the group, so zooming changes one prop, not every country */}
          <G strokeWidth={stroke}>
            {ids.map((id) => (
              <CountryShape
                key={id}
                d={COUNTRY_SHAPES[id]}
                fill={fill(id)}
                stroke={id === selected ? colors.text : ground}
                strokeWidth={id === selected ? stroke * 2.5 : undefined}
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
              />
            ))}
          </G>
        </Svg>
      </View>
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
