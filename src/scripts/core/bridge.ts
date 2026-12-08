export interface OsAppearance {
  theme: 'dark' | 'light' | 'oled';
  accent: string;
  easyMode: boolean;
  focusMode: boolean;
}

const BUS_NAME = 'andu-os-bus-v4';
const ALLOWED_ORIGINS = new Set<string>([
  window.location.origin,
  'https://andu.my.id',
]);

export class AnduOSBridge {
  private bc: BroadcastChannel | null = null;
  private listeners = new Map<string, Set<(payload: any) => void>>();

  constructor() {
    if ('BroadcastChannel' in window) {
      try {
        this.bc = new BroadcastChannel(BUS_NAME);
        this.bc.onmessage = (ev) => {
          if (ev.data && typeof ev.data.type === 'string') {
            this.emitLocal(ev.data.type, ev.data);
          }
        };
      } catch {}
    }

    window.addEventListener('message', (ev) => {
      if (!ALLOWED_ORIGINS.has(ev.origin)) return;
      const d = ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.source === 'andu-market' || d.source === 'pesaner' || d.source === 'andu-app') {
        this.emitLocal(`${d.source}:${d.type}`, d);
      }
    });
  }

  on(eventKey: string, cb: (payload: any) => void): () => void {
    if (!this.listeners.has(eventKey)) this.listeners.set(eventKey, new Set());
    this.listeners.get(eventKey)!.add(cb);
    return () => this.listeners.get(eventKey)?.delete(cb);
  }

  private emitLocal(eventKey: string, payload: any) {
    this.listeners.get(eventKey)?.forEach((fn) => {
      try { fn(payload); } catch {}
    });
  }

  syncAppearance(app: OsAppearance) {
    const html = document.documentElement;
    html.setAttribute('data-theme', app.theme);
    html.setAttribute('data-accent', app.accent);
    html.setAttribute('data-easy', app.easyMode ? '1' : '0');
    html.setAttribute('data-focus', app.focusMode ? '1' : '0');

    const pesanerTheme = app.theme === 'light' ? 'light' : 'dark';
    document.querySelectorAll<HTMLIFrameElement>('iframe.app-embed').forEach((f) => {
      try {
        f.contentWindow?.postMessage(
          {
            source: 'andu-os',
            type: 'theme',
            theme: pesanerTheme,
            osTheme: app.theme,
            accent: app.accent,
            easyMode: app.easyMode,
          },
          window.location.origin
        );
      } catch {}
    });

    try {
      this.bc?.postMessage({ type: 'appearance', ...app });
    } catch {}
  }

  sendIntent(targetAppId: string, action: string, data: Record<string, unknown>) {
    this.emitLocal('intent', { targetAppId, action, data });
    try {
      this.bc?.postMessage({ type: 'intent', targetAppId, action, data });
    } catch {}
  }
}
