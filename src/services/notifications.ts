import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * Serviço de notificações locais do Potare.
 *
 * Isolamos toda interação com `expo-notifications` aqui. Se um dia trocarmos
 * de biblioteca ou adicionarmos push remoto, o resto do app não muda.
 */

const ANDROID_CHANNEL_ID = 'reminders';
/** Limite defensivo (iOS permite ~64 notificações agendadas simultâneas). */
const MAX_SCHEDULED = 60;

/** Como o app se comporta quando chega uma notificação com o app aberto. */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface ReminderCopy {
  title: string;
  body: string;
}

export interface ReminderConfig {
  intervalMinutes: number;
  startHour: number;
  endHour: number;
  copy: ReminderCopy;
}

/** Garante o canal de notificações no Android (obrigatório desde o Android 8). */
async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
    name: 'Lembretes de água',
    importance: Notifications.AndroidImportance.DEFAULT,
    sound: 'default',
  });
}

/**
 * Pede permissão de notificação. Retorna true se concedida.
 * Deve ser chamado a partir de uma ação do usuário (ex: ligar os lembretes).
 */
export async function requestPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    // Emuladores/simuladores não entregam notificações locais de forma confiável.
    return false;
  }
  await ensureAndroidChannel();

  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

/**
 * Calcula os horários (em minutos desde a meia-noite) em que os lembretes
 * devem disparar, dentro da janela [startHour, endHour].
 */
export function buildReminderSlots(
  intervalMinutes: number,
  startHour: number,
  endHour: number,
): { hour: number; minute: number }[] {
  const step = Math.max(1, Math.round(intervalMinutes));
  const start = startHour * 60;
  const end = endHour * 60;
  if (end < start) return [];

  const slots: { hour: number; minute: number }[] = [];
  for (let m = start; m <= end && slots.length < MAX_SCHEDULED; m += step) {
    slots.push({ hour: Math.floor(m / 60), minute: m % 60 });
  }
  return slots;
}

/**
 * Reagenda todos os lembretes diários de acordo com a config.
 * Cancela os anteriores primeiro para não duplicar.
 */
export async function rescheduleReminders(config: ReminderConfig): Promise<void> {
  await cancelAllReminders();
  await ensureAndroidChannel();

  const slots = buildReminderSlots(
    config.intervalMinutes,
    config.startHour,
    config.endHour,
  );

  for (const slot of slots) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: config.copy.title,
        body: config.copy.body,
        sound: 'default',
        ...(Platform.OS === 'android' ? { channelId: ANDROID_CHANNEL_ID } : {}),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: slot.hour,
        minute: slot.minute,
      },
    });
  }
}

/** Cancela todos os lembretes agendados. */
export async function cancelAllReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
