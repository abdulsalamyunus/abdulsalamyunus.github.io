export interface MarketAsset {
  symbol: string;
  name: string;
  group: 'Indeks & Kurs' | 'Saham Populer' | 'Aset Digital';
  price: number;
  changePct: number;
  unit: 'IDR' | 'PTS' | 'USD';
  series: number[];
}

export interface PortfolioHolding {
  symbol: string;
  lots: number;
  avgPrice: number;
}

export interface StocksStore {
  watchlist: string[];
  holdings: PortfolioHolding[];
  cashIdr: number;
  lastUpdated: string;
}

const STOCK_KEY = 'andu_stocks_v1';

export const DEFAULT_ASSETS: MarketAsset[] = [
  { symbol: 'IHSG', name: 'Indeks Harga Saham Gabungan', group: 'Indeks & Kurs', price: 7384.2, changePct: 0.68, unit: 'PTS', series: [7310, 7325, 7318, 7349, 7362, 7371, 7384.2] },
  { symbol: 'USD/IDR', name: 'Kurs Dolar AS ke Rupiah', group: 'Indeks & Kurs', price: 15840, changePct: -0.18, unit: 'IDR', series: [15890, 15882, 15875, 15860, 15855, 15848, 15840] },
  { symbol: 'BBCA', name: 'Bank Central Asia Tbk', group: 'Saham Populer', price: 10250, changePct: 1.23, unit: 'IDR', series: [10050, 10100, 10080, 10150, 10200, 10225, 10250] },
  { symbol: 'BBRI', name: 'Bank Rakyat Indonesia Tbk', group: 'Saham Populer', price: 4680, changePct: 0.86, unit: 'IDR', series: [4610, 4620, 4640, 4630, 4655, 4670, 4680] },
  { symbol: 'BMRI', name: 'Bank Mandiri Tbk', group: 'Saham Populer', price: 6525, changePct: 0.38, unit: 'IDR', series: [6475, 6480, 6490, 6500, 6510, 6520, 6525] },
  { symbol: 'TLKM', name: 'Telkom Indonesia Tbk', group: 'Saham Populer', price: 2890, changePct: -0.69, unit: 'IDR', series: [2930, 2920, 2915, 2905, 2900, 2895, 2890] },
  { symbol: 'ASII', name: 'Astra International Tbk', group: 'Saham Populer', price: 5125, changePct: 0.49, unit: 'IDR', series: [5075, 5085, 5090, 5100, 5110, 5120, 5125] },
  { symbol: 'BTC/IDR', name: 'Bitcoin / Rupiah (Simulasi)', group: 'Aset Digital', price: 1485000000, changePct: 2.15, unit: 'IDR', series: [1440000000, 1452000000, 1448000000, 1465000000, 1474000000, 1480000000, 1485000000] },
];

export function loadStocksStore(): StocksStore {
  try {
    const raw = JSON.parse(localStorage.getItem(STOCK_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return {
        watchlist: Array.isArray(raw.watchlist) && raw.watchlist.length ? raw.watchlist : ['IHSG', 'BBCA', 'BBRI', 'USD/IDR'],
        holdings: Array.isArray(raw.holdings) ? raw.holdings : [{ symbol: 'BBCA', lots: 10, avgPrice: 9950 }],
        cashIdr: typeof raw.cashIdr === 'number' ? raw.cashIdr : 50000000,
        lastUpdated: String(raw.lastUpdated || 'Snapshot Lokal'),
      };
    }
  } catch {}
  return {
    watchlist: ['IHSG', 'BBCA', 'BBRI', 'USD/IDR'],
    holdings: [{ symbol: 'BBCA', lots: 10, avgPrice: 9950 }],
    cashIdr: 50000000,
    lastUpdated: 'Snapshot Lokal',
  };
}

export function saveStocksStore(st: StocksStore) {
  try {
    localStorage.setItem(STOCK_KEY, JSON.stringify(st));
  } catch {}
}

export function formatAssetPrice(asset: MarketAsset): string {
  if (asset.unit === 'PTS') return asset.price.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (asset.unit === 'USD') return '$' + asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return 'Rp ' + Math.round(asset.price).toLocaleString('id-ID');
}

export function drawSparklineCanvas(canvas: HTMLCanvasElement, series: number[], positive: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !series.length) return;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 320;
  const h = canvas.clientHeight || 130;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const padX = 10;
  const padY = 14;

  const pts = series.map((v, i) => {
    const x = padX + (i / Math.max(1, series.length - 1)) * (w - padX * 2);
    const y = h - padY - ((v - min) / span) * (h - padY * 2);
    return [x, y] as const;
  });

  const stroke = positive ? '#10b981' : '#f43f5e';
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, positive ? 'rgba(16,185,129,0.28)' : 'rgba(244,63,94,0.28)');
  grad.addColorStop(1, 'rgba(16,185,129,0)');

  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.lineTo(pts[pts.length - 1][0], h - padY);
  ctx.lineTo(pts[0][0], h - padY);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.stroke();
}
