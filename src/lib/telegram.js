const getTg = () =>
  typeof window !== "undefined" ? window.Telegram?.WebApp : undefined;

export const isTelegramEnv = () => Boolean(getTg()?.initData);

export function initTelegram() {
  const tg = getTg();
  if (!tg) return;
  tg.ready();
  tg.expand();
  tg.disableVerticalSwipes?.();
  tg.setHeaderColor?.("#ffffff");
  tg.setBackgroundColor?.("#ffffff");
  tg.MainButton?.hide();
}

export function haptic(style = "light") {
  getTg()?.HapticFeedback?.impactOccurred?.(style);
}

export function hapticNotify(type = "success") {
  getTg()?.HapticFeedback?.notificationOccurred?.(type);
}

export function hapticSelect() {
  getTg()?.HapticFeedback?.selectionChanged?.();
}

export function telegramUserName() {
  const user = getTg()?.initDataUnsafe?.user;
  if (!user) return null;
  return [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || null;
}

export function closeMiniApp() {
  getTg()?.close?.();
}
