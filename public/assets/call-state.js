/* andu OS — catatan status panggilan, dipakai bersama oleh shell OS & app Telepon (localStorage satu origin).
 * Mencegah panggilan yang sudah ditolak / diterima / lewat muncul berulang. */
(function () {
  const KEY = 'andu_call_state_v1';
  const RING_TTL = 60000;      // umur maksimal dering sejak pertama terlihat
  const STALE_AGE = 90000;     // umur maksimal dari waktu kirim (longgar: jam perangkat bisa beda)
  function load() {
    let m = {};
    try { m = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    const now = Date.now();
    Object.keys(m).forEach(k => { if (now - m[k].s > 6 * 3600000) delete m[k]; });
    return m;
  }
  function save(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  const keyOf = (id, caller) => id ? String(id) : 'noid:' + String(caller || '');
  window.AnduCalls = {
    isDead(id, caller, sentAt) {
      const m = load(), k = keyOf(id, caller), now = Date.now();
      let r = m[k];
      if (r && !id && now - r.s > RING_TTL) r = null; // tanpa callId: jangan blokir panggilan baru
      if (!r) { r = m[k] = { s: now }; save(m); }
      const sent = Number(sentAt) || Number((String(id).match(/^call_(\d{12,})/) || [])[1]) || 0;
      return !!r.done || now - r.s > RING_TTL || (sent > 0 && now - sent > STALE_AGE);
    },
    done(id, caller, why) {
      if (!id && !caller) return;
      const m = load(), k = keyOf(id, caller);
      m[k] = { s: Date.now(), done: why || (m[k] && m[k].done) || 'end' };
      save(m);
    },
    wasRejected(id) { const r = load()[String(id)]; return !!r && r.done === 'reject'; }
  };
})();
