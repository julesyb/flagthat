import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, PanResponder, Platform, GestureResponderEvent, LayoutChangeEvent } from 'react-native';
import { Box, zoomedView, MAX_ZOOM, framePointToMap } from '../utils/worldMap';

type Touch = { pageX: number; pageY: number; locationX?: number; locationY?: number };
/** Where two fingers meet, in the frame (null where the platform doesn't say). */
const midpoint = (t: Touch[]) => (
  t[0].locationX === undefined || t[1].locationX === undefined || t[0].locationY === undefined || t[1].locationY === undefined
    ? null
    : { x: (t[0].locationX + t[1].locationX) / 2, y: (t[0].locationY + t[1].locationY) / 2 }
);
const spread = (t: Touch[]) => Math.hypot(t[0].pageX - t[1].pageX, t[0].pageY - t[1].pageY);
/** How far a finger can wander and still count as a tap, in pixels. */
const TAP_SLOP = 8;
/** The width assumed until the frame has been measured. */
const FALLBACK_WIDTH = 340;

interface Options {
  /** The view at zoom 1. Changing it starts again from there. */
  base: Box;
  /** A still picture: no zoom, no drag, no taps (the Home preview). */
  fixed?: boolean;
  /** Where the map can be moved to, beyond the base view (the whole world, for a map that opens on a region). */
  bounds?: Box;
  /** Whether touches do anything. */
  interactive?: boolean;
  /** Keep a finger that came down on the map: a page scrolling behind it can't take over mid-drag. */
  holdTouch?: boolean;
  /** A tap, as a point on the map, with how many map units one screen pixel covers. */
  onTap?: (point: { x: number; y: number }, unitsPerPx: number) => void;
}

/**
 * Moving around a map drawn as one picture: a drag moves, a pinch or the
 * scroll wheel zooms, a tap is handed on as a point on the map. One handler on
 * the frame does it all. Giving every country its own touch target froze
 * phones: taps stopped landing anywhere on the screen.
 *
 * Spread `panHandlers` on the touch layer, and put `frameRef` and `onLayout`
 * on the frame around it.
 */
export function useMapView({ base, bounds, fixed = false, interactive = true, holdTouch = false, onTap }: Options) {
  // Zoom (1 = the base view) and the point the view is centred on
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState({ x: base.x + base.w / 2, y: base.y + base.h / 2 });
  useEffect(() => { setZoom(1); setCenter({ x: base.x + base.w / 2, y: base.y + base.h / 2 }); }, [base]);
  const view = fixed ? base : zoomedView(base, zoom, center.x, center.y, bounds);

  // Map units per screen pixel, so outlines stay a crisp hairline at any zoom
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });
  const unitsPerPx = frameSize.w && frameSize.h
    ? Math.max(view.w / frameSize.w, view.h / frameSize.h)
    : view.w / FALLBACK_WIDTH;

  // Latest values for the gesture handlers, which are made once
  const live = useRef({ zoom, center, base, bounds, unitsPerPx, view, frameSize });
  live.current = { zoom, center, base, bounds, unitsPerPx, view, frameSize };
  // Finger moves come faster than frames: keep the latest and draw once a frame
  const pending = useRef<{ z: number; cx: number; cy: number } | null>(null);
  const frame = useRef<number | null>(null);
  const apply = () => {
    frame.current = null;
    const next = pending.current;
    pending.current = null;
    if (!next) return;
    const nz = Math.min(MAX_ZOOM, Math.max(1, next.z));
    const v = zoomedView(live.current.base, nz, next.cx, next.cy, live.current.bounds);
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

  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;
  // Where the finger came down (in the frame), and whether it has since become a drag or pinch
  const start = useRef<{ zoom: number; center: { x: number; y: number }; dist: number; x: number; y: number; moved: boolean; focal: { x: number; y: number; fx: number; fy: number } | null }>({ zoom: 1, center: { x: 0, y: 0 }, dist: 0, x: 0, y: 0, moved: false, focal: null });
  // The map point under a pinch, kept under the fingers as the zoom changes
  const focalOf = (touches: Touch[]) => {
    const mid = midpoint(touches);
    const { view: v, frameSize: f } = live.current;
    return mid && f.w && f.h ? { ...framePointToMap(mid.x, mid.y, f.w, f.h, v), fx: mid.x - f.w / 2, fy: mid.y - f.h / 2 } : null;
  };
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
        focal: touches.length >= 2 ? focalOf(touches) : null,
      };
    },
    onPanResponderMove: (e: GestureResponderEvent, g) => {
      const touches = e.nativeEvent.touches as unknown as Touch[];
      if (!start.current.moved && touches.length < 2 && Math.abs(g.dx) + Math.abs(g.dy) <= TAP_SLOP) return;
      start.current.moved = true;
      if (touches.length >= 2) {
        const d = spread(touches);
        if (!start.current.dist) start.current = { ...start.current, dist: d, zoom: live.current.zoom, focal: focalOf(touches) };
        const z = Math.min(MAX_ZOOM, Math.max(1, start.current.zoom * (d / start.current.dist)));
        const fo = start.current.focal;
        const { base: b, frameSize: f } = live.current;
        if (fo && f.w && f.h) {
          // Zoom about the fingers: the point they started on stays under them
          const upp = Math.max(b.w / f.w, b.h / f.h) / z;
          moveTo(z, fo.x - fo.fx * upp, fo.y - fo.fy * upp);
        } else {
          moveTo(z, live.current.center.x, live.current.center.y);
        }
      } else {
        const upp = live.current.unitsPerPx;
        moveTo(live.current.zoom, start.current.center.x - g.dx * upp, start.current.center.y - g.dy * upp);
      }
    },
    // Hold on to a drag, but let anything else have a touch that hasn't moved. A map in a
    // scrolling page holds every touch: a drag with a little up or down in it
    // scrolled the page away from under the finger instead of moving the map
    onPanResponderTerminationRequest: () => !holdTouch && !start.current.moved,
    onPanResponderRelease: () => {
      if (start.current.moved) return;
      const { view: v, frameSize: f, unitsPerPx: upp } = live.current;
      if (!f.w || !f.h) return;
      onTapRef.current?.(framePointToMap(start.current.x, start.current.y, f.w, f.h, v), upp);
    },
    onPanResponderTerminate: () => { start.current.moved = false; },
  }), []);

  // Computers: the scroll wheel or a trackpad pinch zooms in on the pointer
  const frameRef = useRef<React.ComponentRef<typeof View>>(null);
  const wheel = !fixed && interactive;
  useEffect(() => {
    if (Platform.OS !== 'web' || !wheel) return;
    const el = frameRef.current as unknown as HTMLElement | null;
    if (!el?.addEventListener) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const { zoom: z, center: c, base: b, bounds: bd } = live.current;
      const v = zoomedView(b, z, c.x, c.y, bd);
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
  }, [wheel]);

  const onLayout = (e: LayoutChangeEvent) => setFrameSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });

  return {
    view,
    unitsPerPx,
    frameRef,
    onLayout,
    panHandlers: !fixed && interactive ? pan.panHandlers : {},
    canZoomIn: zoom < MAX_ZOOM,
    canZoomOut: zoom > 1,
    zoomIn: () => zoomBy(2),
    zoomOut: () => zoomBy(0.5),
  };
}
