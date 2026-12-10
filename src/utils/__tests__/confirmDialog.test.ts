import { answerConfirm, getConfirmRequest, hasConfirmHost, requestConfirm, subscribeConfirm } from '../confirmDialog';

const options = { title: 'Give up?', message: 'You found 3 of 10.', confirmLabel: 'Give up', cancelLabel: 'Keep playing', destructive: true };

describe('confirmDialog', () => {
  it('carries the caller\'s labels and resolves true on confirm', async () => {
    const seen: (string | undefined)[] = [];
    const unsubscribe = subscribeConfirm((r) => seen.push(r?.confirmLabel));
    expect(hasConfirmHost()).toBe(true);
    const answer = requestConfirm(options);
    expect(getConfirmRequest()?.cancelLabel).toBe('Keep playing');
    answerConfirm(true);
    await expect(answer).resolves.toBe(true);
    expect(getConfirmRequest()).toBeNull();
    expect(seen).toEqual(['Give up', undefined]);
    unsubscribe();
    expect(hasConfirmHost()).toBe(false);
  });

  it('resolves false on cancel', async () => {
    const answer = requestConfirm(options);
    answerConfirm(false);
    await expect(answer).resolves.toBe(false);
  });

  it('answers a request still open with no when a new one arrives', async () => {
    const first = requestConfirm(options);
    const second = requestConfirm(options);
    await expect(first).resolves.toBe(false);
    answerConfirm(true);
    await expect(second).resolves.toBe(true);
  });
});
