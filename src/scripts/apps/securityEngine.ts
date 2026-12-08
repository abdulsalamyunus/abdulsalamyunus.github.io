export interface VaultEntry {
  id: string;
  label: string;
  iv: string;
  salt: string;
  cipher: string;
  createdAt: string;
}

const VAULT_KEY = 'andu_vault_v1';
const PIN_KEY = 'andu_os_pin_hash_v1';

export function generateStrongPassword(length = 16): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*';
  const len = Math.max(10, Math.min(32, length));
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join('');
}

export function estimatePasswordStrength(pw: string): { label: string; score: number; color: string } {
  let score = 0;
  if (pw.length >= 8) score += 25;
  if (pw.length >= 12) score += 25;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 20;
  if (/\d/.test(pw)) score += 15;
  if (/[^A-Za-z0-9]/.test(pw)) score += 15;
  if (score >= 80) return { label: 'Sangat Kuat', score: 100, color: '#10b981' };
  if (score >= 55) return { label: 'Kuat', score: 70, color: '#3b82f6' };
  if (score >= 30) return { label: 'Sedang', score: 45, color: '#f59e0b' };
  return { label: 'Lemah', score: 20, color: '#f43f5e' };
}

function bytesToB64(buf: Uint8Array): string {
  let s = '';
  for (let i = 0; i < buf.length; i++) s += String.fromCharCode(buf[i]);
  return btoa(s);
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptVaultNote(secretText: string, passphrase: string): Promise<{ iv: string; salt: string; cipher: string }> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const enc = new TextEncoder();
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(secretText));
  return {
    iv: bytesToB64(iv),
    salt: bytesToB64(salt),
    cipher: bytesToB64(new Uint8Array(ct)),
  };
}

export async function decryptVaultNote(entry: VaultEntry, passphrase: string): Promise<string> {
  const key = await deriveAesKey(passphrase, b64ToBytes(entry.salt));
  const pt = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b64ToBytes(entry.iv) },
    key,
    b64ToBytes(entry.cipher)
  );
  return new TextDecoder().decode(pt);
}

export function loadVaultEntries(): VaultEntry[] {
  try {
    const arr = JSON.parse(localStorage.getItem(VAULT_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveVaultEntries(entries: VaultEntry[]) {
  try {
    localStorage.setItem(VAULT_KEY, JSON.stringify(entries));
  } catch {}
}

export async function setOsLockPin(pin: string | null): Promise<boolean> {
  if (!pin) {
    localStorage.removeItem(PIN_KEY);
    return true;
  }
  const clean = pin.trim();
  if (!/^\d{4,6}$/.test(clean)) return false;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`andu-os-pin:${clean}`));
  localStorage.setItem(PIN_KEY, bytesToB64(new Uint8Array(digest)));
  return true;
}

export async function verifyOsLockPin(pin: string): Promise<boolean> {
  const saved = localStorage.getItem(PIN_KEY);
  if (!saved) return true;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`andu-os-pin:${pin.trim()}`));
  return bytesToB64(new Uint8Array(digest)) === saved;
}

export function hasOsLockPin(): boolean {
  return !!localStorage.getItem(PIN_KEY);
}

export function getLocalStorageBreakdown(): Array<{ key: string; bytes: number }> {
  const rows: Array<{ key: string; bytes: number }> = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k) continue;
    const val = localStorage.getItem(k) || '';
    rows.push({ key: k, bytes: (k.length + val.length) * 2 });
  }
  return rows.sort((a, b) => b.bytes - a.bytes);
}
