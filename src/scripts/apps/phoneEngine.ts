export interface ContactItem {
  id: string;
  name: string;
  phone: string;
  label?: string;
  favorite?: boolean;
}

export interface CallLogItem {
  id: string;
  nameOrNumber: string;
  phone: string;
  channel: 'VoLTE HD' | 'Perangkat (tel:)' | 'WhatsApp' | 'Pesaner';
  time: string;
}

const CONTACTS_KEY = 'andu_contacts_v1';
const LOGS_KEY = 'andu_call_logs_v1';

const DTMF_FREQS: Record<string, [number, number]> = {
  '1': [697, 1209], '2': [697, 1336], '3': [697, 1477],
  '4': [770, 1209], '5': [770, 1336], '6': [770, 1477],
  '7': [852, 1209], '8': [852, 1336], '9': [852, 1477],
  '*': [941, 1209], '0': [941, 1336], '#': [941, 1477],
};

let dtmfCtx: AudioContext | null = null;

export function playDtmfTone(digit: string) {
  const pair = DTMF_FREQS[digit];
  if (!pair) return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!dtmfCtx) dtmfCtx = new Ctx();
    if (dtmfCtx.state === 'suspended') dtmfCtx.resume().catch(() => {});
    const now = dtmfCtx.currentTime;
    const gain = dtmfCtx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    gain.connect(dtmfCtx.destination);

    [pair[0], pair[1]].forEach((freq) => {
      const osc = dtmfCtx!.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.15);
    });
  } catch {}
}

export function loadContacts(): ContactItem[] {
  try {
    const arr = JSON.parse(localStorage.getItem(CONTACTS_KEY) || 'null');
    if (Array.isArray(arr) && arr.length) return arr;
  } catch {}
  return [
    { id: 'c1', name: 'Dina Larasati', phone: '0812-8890-2026', label: 'Kantor', favorite: true },
    { id: 'c2', name: 'Rizky Pratama', phone: '0813-4567-8910', label: 'SIPERMAS', favorite: true },
    { id: 'c3', name: 'Mutmainah (Bu Mumu)', phone: '0856-7788-9900', label: 'Kelurahan', favorite: false },
  ];
}

export function saveContacts(items: ContactItem[]) {
  try {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(items));
  } catch {}
}

export function loadCallLogs(): CallLogItem[] {
  try {
    const arr = JSON.parse(localStorage.getItem(LOGS_KEY) || 'null');
    if (Array.isArray(arr)) return arr;
  } catch {}
  return [];
}

export function saveCallLog(entry: CallLogItem): CallLogItem[] {
  const next = [entry, ...loadCallLogs()].slice(0, 40);
  try {
    localStorage.setItem(LOGS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function normalizeWaPhone(raw: string): string {
  const digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  return digits;
}

export function exportContactsVCard(contacts: ContactItem[]): string {
  return contacts
    .map(
      (c) =>
        `BEGIN:VCARD
VERSION:3.0
FN:${c.name.replace(/?
/g, ' ')}
TEL;TYPE=CELL:${c.phone.replace(/?
/g, ' ')}
END:VCARD`
    )
    .join('
');
}
