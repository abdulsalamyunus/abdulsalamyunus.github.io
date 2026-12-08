export interface AiMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
  actions?: Array<{ label: string; appId?: string; prompt?: string }>;
}

export interface AiConfig {
  provider: 'gemini' | 'openai';
  apiKey: string;
  model: string;
}

const CHAT_KEY = 'andu_ai_chats_v1';
const CFG_KEY = 'andu_ai_cfg_v1';

export function loadAiChats(): AiMessage[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(CHAT_KEY) || 'null');
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch {}
  return [
    {
      id: 'welcome-1',
      role: 'assistant',
      text:
        'Halo! Saya **andu AI** di andu OS v4.0. Saya bisa membantu merangkum catatan & aktivitas lokal Anda, menjalankan perintah OS (ganti tema, mode mudah, buka aplikasi, buat catatan), menghitung cepat, atau menyusun draf tulisan.',
      time: 'Sekarang',
      actions: [
        { label: 'Ringkas hariku', prompt: 'Ringkas hariku' },
        { label: 'Mode Mudah', prompt: 'aktifkan mode mudah' },
        { label: 'Buka Kalkulator', appId: 'calculator' },
      ],
    },
  ];
}

export function saveAiChats(msgs: AiMessage[]) {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(msgs.slice(-60)));
  } catch {}
}

export function loadAiConfig(): AiConfig {
  try {
    const c = JSON.parse(localStorage.getItem(CFG_KEY) || 'null');
    if (c && typeof c === 'object') {
      return {
        provider: c.provider === 'openai' ? 'openai' : 'gemini',
        apiKey: String(c.apiKey || ''),
        model: String(c.model || (c.provider === 'openai' ? 'gpt-4o-mini' : 'gemini-2.5-flash')),
      };
    }
  } catch {}
  return { provider: 'gemini', apiKey: '', model: 'gemini-2.5-flash' };
}

export function saveAiConfig(cfg: AiConfig) {
  try {
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  } catch {}
}

function getLocalContextSummary(): string {
  const parts: string[] = [];
  try {
    const u = JSON.parse(localStorage.getItem('pesaner_user') || 'null');
    if (u && (u.name || u.username)) parts.push(`Akun Pesaner: ${u.name || '@' + u.username}`);
  } catch {}
  try {
    const notes = JSON.parse(localStorage.getItem('andu_notes') || '[]');
    if (Array.isArray(notes) && notes.length) {
      parts.push(`Catatan lokal (${notes.length}): "${notes[0].title || notes[0].body?.slice(0, 50)}"`);
    }
  } catch {}
  try {
    const h = JSON.parse(localStorage.getItem('andu_health_v1') || 'null');
    if (h && typeof h.waterMl === 'number') {
      parts.push(`Air minum hari ini: ${h.waterMl} ml / ${h.waterTarget || 2200} ml`);
    }
  } catch {}
  try {
    const evs = JSON.parse(localStorage.getItem('andu_cal_events_v1') || '[]');
    if (Array.isArray(evs) && evs.length) {
      parts.push(`Agenda tersimpan: ${evs.length} item`);
    }
  } catch {}
  return parts.length ? parts.join(' • ') : 'Belum ada data catatan, agenda, atau log kesehatan khusus yang tercatat.';
}

function safeMathEval(exprStr: string): number | null {
  const cleaned = exprStr.replace(/[^0-9+\-*/().% ]/g, '').trim();
  if (!cleaned || /[a-zA-Z]/.test(cleaned)) return null;
  try {
    const tokens = cleaned.match(/(\d+(?:\.\d+)?|[+\-*/()%])/g);
    if (!tokens || !tokens.length) return null;
    const prec: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2 };
    const vals: number[] = [];
    const ops: string[] = [];
    const applyOp = () => {
      const op = ops.pop();
      const b = vals.pop();
      const a = vals.pop();
      if (op === undefined || a === undefined || b === undefined) return;
      if (op === '+') vals.push(a + b);
      else if (op === '-') vals.push(a - b);
      else if (op === '*') vals.push(a * b);
      else if (op === '/') vals.push(b === 0 ? NaN : a / b);
      else if (op === '%') vals.push(a % b);
    };
    let expectNum = true;
    for (const tk of tokens) {
      if (/^\d/.test(tk)) {
        vals.push(Number(tk));
        expectNum = false;
      } else if (tk === '(') {
        ops.push(tk);
        expectNum = true;
      } else if (tk === ')') {
        while (ops.length && ops[ops.length - 1] !== '(') applyOp();
        ops.pop();
        expectNum = false;
      } else if (['+', '-', '*', '/', '%'].includes(tk)) {
        if (expectNum && (tk === '-' || tk === '+')) {
          vals.push(0);
        }
        while (ops.length && ops[ops.length - 1] !== '(' && (prec[ops[ops.length - 1]] || 0) >= (prec[tk] || 0)) {
          applyOp();
        }
        ops.push(tk);
        expectNum = true;
      }
    }
    while (ops.length) applyOp();
    const res = vals[0];
    return typeof res === 'number' && Number.isFinite(res) ? res : null;
  } catch {
    return null;
  }
}

export async function processAiPrompt(
  prompt: string,
  hooks: {
    setTheme?: (t: 'dark' | 'light' | 'oled') => void;
    setEasyMode?: (on: boolean) => void;
    openApp?: (id: string) => void;
    createNote?: (title: string, body: string) => void;
  }
): Promise<{ reply: string; actions?: Array<{ label: string; appId?: string; prompt?: string }> }> {
  const q = prompt.trim();
  const low = q.toLowerCase();

  // OS Commands
  if (low.includes('tema terang') || low.includes('light mode')) {
    hooks.setTheme?.('light');
    return { reply: 'Tema **andu OS** telah diubah ke **Crystal Light**.' };
  }
  if (low.includes('tema oled') || low.includes('oled')) {
    hooks.setTheme?.('oled');
    return { reply: 'Tema **andu OS** telah diubah ke **Obsidian OLED** (hitam murni hemat baterai).' };
  }
  if (low.includes('tema gelap') || low.includes('dark mode')) {
    hooks.setTheme?.('dark');
    return { reply: 'Tema **andu OS** telah diubah ke **Aurora Dark**.' };
  }
  if (low.includes('mode mudah') || low.includes('easy mode')) {
    const turnOn = !low.includes('matikan') && !low.includes('nonaktif');
    hooks.setEasyMode?.(turnOn);
    return {
      reply: turnOn
        ? '**Mode Mudah (Easy Mode)** diaktifkan: ukuran ikon & teks diperbesar agar nyaman dibaca.'
        : '**Mode Mudah** dinonaktifkan, kembali ke skala standar.',
    };
  }
  const noteMatch = q.match(/^(?:buat catatan|catatan baru|catat)[:\s]+(.+)/i);
  if (noteMatch && noteMatch[1]) {
    const content = noteMatch[1].trim();
    hooks.createNote?.('Catatan dari andu AI', content);
    return {
      reply: `Catatan baru berhasil disimpan ke **Catatan Lokal**: "${content}".`,
      actions: [{ label: 'Lihat Catatan', appId: 'notes' }],
    };
  }

  // Quick math calculation
  if (/^(?:hitung|berapa)\s+/i.test(q) || /^[0-9+\-*/().%\s]+$/.test(q)) {
    const expr = q.replace(/^(?:hitung|berapa)\s+/i, '');
    const val = safeMathEval(expr);
    if (val !== null) {
      return {
        reply: `Hasil perhitungan **${expr}** adalah **${val.toLocaleString('id-ID')}**.`,
        actions: [{ label: 'Buka Kalkulator Ilmiah', appId: 'calculator' }],
      };
    }
  }

  // Daily local summary
  if (low.includes('ringkas') || low.includes('hari ini') || low.includes('status')) {
    return {
      reply: `**Ringkasan Workspace Lokal Anda:**
${getLocalContextSummary()}`,
      actions: [
        { label: 'Buka Kalender', appId: 'calendar' },
        { label: 'Buka Kesehatan', appId: 'health' },
        { label: 'Buka Keamanan', appId: 'security' },
      ],
    };
  }

  // Optional BYOK external call if configured
  const cfg = loadAiConfig();
  if (cfg.apiKey.trim()) {
    try {
      if (cfg.provider === 'gemini') {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model || 'gemini-2.5-flash')}:generateContent?key=${encodeURIComponent(cfg.apiKey.trim())}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Jawab ringkas dan membantu dalam Bahasa Indonesia: ${q}` }] }],
          }),
        });
        if (res.ok) {
          const json = await res.json();
          const txt = json?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (txt) return { reply: String(txt) };
        }
      }
    } catch {
      // Fallback gracefully to built-in assistant response
    }
  }

  return {
    reply:
      `Saya menerima permintaan Anda terkait **"${q}"**.

` +
      `• **Konteks Lokal**: ${getLocalContextSummary()}
` +
      `• **Saran Cepat**: Anda bisa meminta saya membuat catatan (*"catat: rapat warga jam 19.00"*), menghitung angka (*"hitung 250000 * 1.11"*), mengatur tema (*"tema terang"* / *"tema oled"* / *"mode mudah"*), atau membuka modul terkait.`,
    actions: [
      { label: 'Buka Catatan', appId: 'notes' },
      { label: 'Buka Pesan', appId: 'messages' },
      { label: 'Buka Berkas', appId: 'files' },
    ],
  };
}
