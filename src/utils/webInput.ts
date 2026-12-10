import { Platform } from 'react-native';

/**
 * Web-only input helpers: what kind of pointer the device has, and moving
 * keyboard focus between buttons. Every function is a safe no-op on iOS and Android.
 */

function matches(query: string): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.matchMedia) return false;
  try {
    return window.matchMedia(query).matches;
  } catch {
    return false;
  }
}

/** Web on a device with a mouse or trackpad, where keyboard shortcuts make sense. */
export function hasKeyboardWeb(): boolean {
  return matches('(any-pointer: fine)');
}

/**
 * Whether swipe gestures should be on. Always on native. On web only for touch
 * screens, so dragging with a mouse (e.g. to select text) never changes screens.
 */
export function swipesEnabled(): boolean {
  if (Platform.OS !== 'web') return true;
  return matches('(pointer: coarse)');
}

/**
 * True while a dialog (an RN Modal, or a sheet marked aria-modal) is open on web.
 * The dialog with id `exceptId` doesn't count, so a dialog's own keys keep working.
 */
export function isWebDialogOpen(exceptId?: string): boolean {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return false;
  const open = Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"]'));
  return open.some((el) => !exceptId || el.id !== exceptId);
}

const FOCUSABLE = '[role="button"], [role="tab"], [role="link"], button, input, textarea';

function isDisabled(el: Element): boolean {
  return el.getAttribute('aria-disabled') === 'true' || el.hasAttribute('disabled');
}

/** Visible, enabled controls a keyboard can reach, in page order. */
function controlsIn(root: ParentNode): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null && !isDisabled(el) && el.tabIndex >= 0 && !el.closest('[inert]'),
  );
}

/**
 * Moves keyboard focus to the first visible, enabled control inside the
 * element with this id (its nativeID). Returns true when focus moved.
 */
export function focusFirstWithin(id: string): boolean {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return false;
  const root = document.getElementById(id);
  const first = root ? controlsIn(root)[0] : undefined;
  if (!first) return false;
  first.focus();
  return true;
}

/**
 * Makes a view and everything in it unreachable on web while `on`: no Tab
 * stops, no clicks, hidden from screen readers. Pass the View's ref; a no-op
 * on iOS and Android, which use aria-hidden on the view instead.
 */
export function setWebInert(node: unknown, on: boolean): void {
  if (Platform.OS !== 'web' || typeof HTMLElement === 'undefined' || !(node instanceof HTMLElement)) return;
  node.inert = on;
}

/** True for a focused element the browser will press on Enter or Space itself. */
export function isPressableTarget(target: EventTarget | null): boolean {
  if (typeof HTMLElement === 'undefined' || !(target instanceof HTMLElement)) return false;
  const role = target.getAttribute('role');
  const pressable = target.tagName === 'BUTTON' || role === 'button' || role === 'tab' || role === 'link';
  return pressable && !isDisabled(target);
}

/**
 * Moves keyboard focus to the next (step 1) or previous (step -1) visible,
 * enabled control. Controls inside the element with id `skipWithinId` are
 * passed over. Returns true when focus moved.
 */
export function moveWebFocus(step: -1 | 1, skipWithinId?: string): boolean {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return false;
  const nodes = controlsIn(document).filter((el) => !skipWithinId || !el.closest(`#${skipWithinId}`));
  if (nodes.length === 0) return false;

  const current = nodes.indexOf(document.activeElement as HTMLElement);
  let next: number;
  if (current < 0) next = step > 0 ? 0 : nodes.length - 1;
  else next = Math.min(nodes.length - 1, Math.max(0, current + step));
  if (next === current) return false;
  nodes[next].focus();
  return true;
}
