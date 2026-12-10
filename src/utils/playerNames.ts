import { t } from './i18n';
import { NAME_RE, isBoardName, seededBoardName } from './boardNames';

// Made-up names as players read them, in this phone's language. Kept apart from
// boardNames.ts so storage can make a name without loading the translations.

/**
 * "otter-42" as the player reads it: "Otter 42", "Loutre 42", "水獭 42".
 * Anything else (an animal taken off the list, a typed name) reads as a
 * made-up name instead, never as it was sent.
 */
export function boardNameLabel(key: string): string {
  const m = NAME_RE.exec(isBoardName(key) ? key : seededBoardName(key));
  if (!m) return '';
  return `${t(`animals.${m[1]}`)} ${m[2]}`;
}

/**
 * Any player name as it is shown: a made-up name in this phone's language.
 * Names typed in older builds (in links, on the server, in saved history) never
 * show as typed: your own reads as "You", anyone else's as a made-up name.
 */
export function playerLabel(name: string | null | undefined, isMe = false): string {
  if (name && isBoardName(name)) return boardNameLabel(name);
  if (isMe) return t('challenge.you');
  return boardNameLabel(name ?? '');
}
