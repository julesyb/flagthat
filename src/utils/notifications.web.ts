// Web build: there are no local notifications in the browser, so this stands
// in for notifications.ts without loading expo-notifications (which warns on web).
// Same exports and signatures as notifications.ts.

export function configureNotificationHandler(): void {}

export async function syncNotificationSchedule(): Promise<void> {}

export async function toggleDailyReminder(
  _enable: boolean,
  _hour: number,
  _minute: number,
): Promise<boolean> {
  return false;
}
