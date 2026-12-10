/**
 * A tiny store for the web confirmation dialog. confirmAction posts a request
 * here and the WebConfirmDialog mounted at the app root shows it, so the
 * buttons carry the labels the caller passed instead of the browser's own.
 */
export interface ConfirmRequest {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  destructive?: boolean;
  resolve: (confirmed: boolean) => void;
}

type Listener = (request: ConfirmRequest | null) => void;

let current: ConfirmRequest | null = null;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((l) => l(current));
}

/** Whether a dialog is mounted to show requests; without one, callers fall back to the browser's. */
export function hasConfirmHost(): boolean {
  return listeners.size > 0;
}

export function getConfirmRequest(): ConfirmRequest | null {
  return current;
}

export function subscribeConfirm(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Show a confirmation. A request still open is answered "no" first. */
export function requestConfirm(options: Omit<ConfirmRequest, 'resolve'>): Promise<boolean> {
  current?.resolve(false);
  return new Promise<boolean>((resolve) => {
    current = { ...options, resolve };
    emit();
  });
}

/** Answer the open request and close the dialog. */
export function answerConfirm(confirmed: boolean): void {
  const request = current;
  if (!request) return;
  current = null;
  emit();
  request.resolve(confirmed);
}
