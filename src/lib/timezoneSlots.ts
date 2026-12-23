import type { LocalizedText } from '@/src/types/i18n';

export interface TimezonePreset {
  id: string;
  label: LocalizedText;
  iana: string;
  shortCode: string;
}

export interface ConsultationWindow {
  id: string;
  /** 24-hour IST start/end minutes from midnight (IST = UTC+5:30) */
  startHourIst: number;
  startMinuteIst: number;
  endHourIst: number;
  endMinuteIst: number;
  comfortTag: LocalizedText;
  comfortNote: LocalizedText;
}

export interface ConvertedWindow {
  id: string;
  localLabel: string;
  istLabel: string;
  comfortTag: LocalizedText;
  comfortNote: LocalizedText;
  dayShiftNote: LocalizedText | null;
  whatsappLabel: string;
}

export const TIMEZONE_PRESETS: readonly TimezonePreset[] = [
  { id: 'in', label: { en: 'India', hi: 'भारत' }, iana: 'Asia/Kolkata', shortCode: 'IST' },
  { id: 'uk', label: { en: 'UK', hi: 'UK' }, iana: 'Europe/London', shortCode: 'UK' },
  { id: 'ca-east', label: { en: 'Canada / US East', hi: 'कनाडा / US East' }, iana: 'America/Toronto', shortCode: 'ET' },
  { id: 'us-west', label: { en: 'USA / Canada West', hi: 'US / कनाडा West' }, iana: 'America/Los_Angeles', shortCode: 'PT' },
  { id: 'ae', label: { en: 'UAE / Oman', hi: 'UAE / ओमान' }, iana: 'Asia/Dubai', shortCode: 'GST' },
  { id: 'qa', label: { en: 'Qatar / Kuwait', hi: 'क़तर / कुवैत' }, iana: 'Asia/Qatar', shortCode: 'AST' },
  { id: 'de', label: { en: 'Germany', hi: 'जर्मनी' }, iana: 'Europe/Berlin', shortCode: 'CET' },
  { id: 'au', label: { en: 'Australia', hi: 'ऑस्ट्रेलिया' }, iana: 'Australia/Sydney', shortCode: 'AET' },
  { id: 'nz', label: { en: 'New Zealand', hi: 'न्यूज़ीलैंड' }, iana: 'Pacific/Auckland', shortCode: 'NZT' },
  { id: 'sg', label: { en: 'Singapore / MY', hi: 'सिंगापुर / MY' }, iana: 'Asia/Singapore', shortCode: 'SGT' },
  { id: 'za', label: { en: 'South Africa', hi: 'द. अफ़्रीका' }, iana: 'Africa/Johannesburg', shortCode: 'SAST' },
  { id: 'ke', label: { en: 'Kenya', hi: 'केन्या' }, iana: 'Africa/Nairobi', shortCode: 'EAT' },
  { id: 'mu', label: { en: 'Mauritius', hi: 'मॉरीशस' }, iana: 'Indian/Mauritius', shortCode: 'MUT' },
  { id: 'np', label: { en: 'Nepal', hi: 'नेपाल' }, iana: 'Asia/Kathmandu', shortCode: 'NPT' },
  { id: 'fj', label: { en: 'Fiji', hi: 'फ़िजी' }, iana: 'Pacific/Fiji', shortCode: 'FJT' },
] as const;

export const IST_CONSULTATION_WINDOWS: readonly ConsultationWindow[] = [
  {
    id: 'morning',
    startHourIst: 8,
    startMinuteIst: 30,
    endHourIst: 11,
    endMinuteIst: 0,
    comfortTag: { en: 'Quiet Morning', hi: 'शांत सुबह' },
    comfortNote: {
      en: 'Calm start before family or work rush',
      hi: 'घर या काम की भागदौड़ से पहले शांत समय',
    },
  },
  {
    id: 'midday',
    startHourIst: 11,
    startMinuteIst: 30,
    endHourIst: 14,
    endMinuteIst: 0,
    comfortTag: { en: 'Midday Privacy', hi: 'दोपहर गोपनीय समय' },
    comfortNote: {
      en: 'Private break window for students & homemakers',
      hi: 'कॉलेज, ऑफिस ब्रेक या घर के शांत समय हेतु',
    },
  },
  {
    id: 'evening',
    startHourIst: 16,
    startMinuteIst: 30,
    endHourIst: 19,
    endMinuteIst: 0,
    comfortTag: { en: 'After Office', hi: 'ऑफिस के बाद' },
    comfortNote: {
      en: 'Relaxed early-evening check-in',
      hi: 'दिन भर के काम के बाद सहज बातचीत',
    },
  },
  {
    id: 'night',
    startHourIst: 19,
    startMinuteIst: 30,
    endHourIst: 21,
    endMinuteIst: 30,
    comfortTag: { en: 'Evening Calm', hi: 'रात्रि शांत समय' },
    comfortNote: {
      en: 'Unrushed privacy · ideal for EST/PST mornings',
      hi: 'सुकून भरा समय · विदेश सुबह से भी सहज मेल',
    },
  },
] as const;

export function detectInitialTimezone(): string {
  try {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (detected) {
      return detected;
    }
  } catch {
    // Fallback to IST safely
  }
  return 'Asia/Kolkata';
}

function formatTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function formatDayKey(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function getTimezoneDisplayName(timeZone: string, dateStr: string): string {
  try {
    const refDate = dateStr ? new Date(`${dateStr}T12:00:00Z`) : new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'short',
    }).formatToParts(refDate);
    const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value ?? timeZone;
    return tzPart;
  } catch {
    return timeZone;
  }
}

function getLocalComfortLabels(
  localHour: number,
  isIst: boolean
): { tag: LocalizedText; note: LocalizedText } {
  if (localHour >= 5 && localHour < 12) {
    return {
      tag: { en: 'Quiet Morning', hi: 'शांत सुबह' },
      note: {
        en: isIst ? 'Calm start before family or work rush' : 'Easy morning call in your local time',
        hi: 'दिन की भागदौड़ से पहले शांत समय',
      },
    };
  }
  if (localHour >= 12 && localHour < 17) {
    return {
      tag: { en: 'Midday Calm', hi: 'दोपहर गोपनीय समय' },
      note: {
        en: 'Private break window for study or home',
        hi: 'दोपहर ब्रेक या घर के शांत समय हेतु',
      },
    };
  }
  if (localHour >= 17 && localHour < 22) {
    return {
      tag: { en: 'After-Work Evening', hi: 'शाम का शांत समय' },
      note: {
        en: 'Relaxed privacy after office or college',
        hi: 'ऑफिस या कॉलेज के बाद सहज बातचीत',
      },
    };
  }
  return {
    tag: { en: 'Late Night / Voice Note', hi: 'देर रात / वॉइस नोट' },
    note: {
      en: 'Best for quiet WhatsApp voice-note reading',
      hi: 'शांति से WhatsApp वॉइस नोट सुनने हेतु उत्तम',
    },
  };
}

/**
 * Converts Bulbul Joshi's real IST consultation windows into the user's selected IANA timezone
 * with accurate Daylight Saving Time (DST) handling for the chosen booking date.
 */
export function getConvertedWindows(dateStr: string, targetTimeZone: string): ConvertedWindow[] {
  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? dateStr
    : new Date().toISOString().split('T')[0];

  const istTz = 'Asia/Kolkata';

  return IST_CONSULTATION_WINDOWS.map((win) => {
    const pad = (n: number) => String(n).padStart(2, '0');
    // Construct exact UTC instant corresponding to the chosen IST wall clock time (+05:30)
    const startDate = new Date(`${safeDate}T${pad(win.startHourIst)}:${pad(win.startMinuteIst)}:00+05:30`);
    const endDate = new Date(`${safeDate}T${pad(win.endHourIst)}:${pad(win.endMinuteIst)}:00+05:30`);

    const istLabel = `${formatTime(startDate, istTz)} – ${formatTime(endDate, istTz)} IST`;
    let localLabel = istLabel;
    let dayShiftNote: LocalizedText | null = null;
    let localHour = win.startHourIst;

    try {
      const shortTz = getTimezoneDisplayName(targetTimeZone, safeDate);
      localLabel = `${formatTime(startDate, targetTimeZone)} – ${formatTime(endDate, targetTimeZone)} ${shortTz}`;

      const hourPart = new Intl.DateTimeFormat('en-US', {
        timeZone: targetTimeZone,
        hour: 'numeric',
        hour12: false,
      }).formatToParts(startDate).find((p) => p.type === 'hour')?.value;
      if (hourPart) {
        const parsed = Number(hourPart);
        localHour = parsed === 24 ? 0 : parsed;
      }

      const istDay = formatDayKey(startDate, istTz);
      const localDay = formatDayKey(startDate, targetTimeZone);
      if (localDay < istDay) {
        dayShiftNote = { en: 'Prev. evening local', hi: 'स्थानीय पिछली शाम' };
      } else if (localDay > istDay) {
        dayShiftNote = { en: 'Next day local', hi: 'स्थानीय अगला दिन' };
      }
    } catch {
      localLabel = istLabel;
    }

    const comfort = getLocalComfortLabels(localHour, targetTimeZone === istTz);
    const whatsappLabel =
      targetTimeZone === istTz ? istLabel : `${localLabel} (${istLabel})`;

    return {
      id: win.id,
      localLabel,
      istLabel,
      comfortTag: comfort.tag,
      comfortNote: comfort.note,
      dayShiftNote,
      whatsappLabel,
    };
  });
}
