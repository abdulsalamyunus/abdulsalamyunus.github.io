/**
 * =====================================================================
 * PATCH PERBAIKAN CODE.GS v5.1 (FIX CRASH doPost `params` + SAFE FCM WEB PUSH)
 * =====================================================================
 * PENYEBAB NOTIF HP & WINDOWS MATI SEBELUMNYA:
 * 1) Di doPost(e) tertulis:
 *      case 'notifyWebCall':  result = notifyWebCall(params); break;  <-- CRASH! `params` tidak ada di doPost!
 *    Seharusnya `body`, bukan `params`, dan tidak boleh ada `case` dobel.
 * 2) Header `Topic` di webpush bisa ditolak FCM (HTTP 400 INVALID_ARGUMENT)
 *    dan membuat `removeWebTokens()` menghapus token HP/laptop user!
 *
 * CARA PASANG CEPAT (100% AMAN):
 * 1) Di doGet(e) -> ganti 3 baris paling atas switch (action) jadi 2 baris bersih:
 *      case 'notifyWebCall':  result = notifyWebCall(params); break;
 *      case 'getPendingCall': result = getPendingCall(params); break;
 * 2) Di doPost(e) -> ganti 3 baris paling atas switch (body.action) jadi 2 baris bersih (PAKAI `body`!):
 *      case 'notifyWebCall':  result = notifyWebCall(body); break;
 *      case 'getPendingCall': result = getPendingCall(body); break;
 * 3) Ganti fungsi notifyWebCall(), notifyWebPush(), dan getPendingCall() dengan versi v5.1 di bawah ini.
 * 4) Klik Deploy > Manage deployments > ikon pensil > Version: "New version" > Deploy.
 * =====================================================================
 */

function notifyWebCall(params) {
  const fromUsername = String(params.fromUsername || '').toLowerCase().trim();
  const toUsername = String(params.toUsername || '').toLowerCase().trim();
  const isVideo = params.video === '1' || params.video === true || params.video === 'true';
  const callEvent = String(params.callEvent || 'ring').toLowerCase().trim();
  const callId = String(params.callId || ('call_' + Date.now()));
  const nowMs = Date.now();

  if (!fromUsername || !toUsername) {
    return { success: false, message: 'Data panggilan tidak lengkap', pushSent: false };
  }

  const cache = CacheService.getScriptCache();
  const cacheKey = 'call_pending_' + toUsername;

  // 1) Tes Push Mandiri ke perangkat sendiri (tombol "Tes Push Notif" di Telepon)
  if (callEvent === 'test') {
    const users = sheetToObjects(getSheet('Users'));
    const me = users.find(u => sameStr(String(u.username || '').toLowerCase(), toUsername));
    if (!me) return { success: false, message: 'Akun tidak ditemukan', pushSent: false };
    const tokens = parseWebTokens(me.webFcmTokens);
    const sent = notifyWebPush(me, {
      type: 'incoming_call',
      callEvent: 'test',
      callId: callId,
      caller: toUsername,
      toUsername: toUsername,
      callerName: 'Tes Panggilan andu OS',
      video: '0',
      targetRoute: '/telepon/',
      sentAt: String(nowMs),
      tag: 'andu-test-push'
    }, { ttlSeconds: 30 });
    return { success: true, pushSent: sent, webTokenCount: tokens.length };
  }

  if (fromUsername === toUsername) {
    return { success: false, message: 'Tidak bisa memanggil diri sendiri', pushSent: false };
  }

  try {
    const users = sheetToObjects(getSheet('Users'));
    const recipient = users.find(u => sameStr(String(u.username || '').toLowerCase(), toUsername));
    const sender = users.find(u => sameStr(String(u.username || '').toLowerCase(), fromUsername));
    if (!recipient) {
      return { success: false, message: 'Penerima tidak ditemukan', pushSent: false };
    }

    const senderName = (sender && sender.name) ? String(sender.name) : fromUsername;

    // Simpan status panggilan real-time di CacheService (60 detik)
    if (callEvent === 'ring') {
      cache.put(cacheKey, JSON.stringify({
        callId: callId,
        caller: fromUsername,
        callerName: senderName,
        to: toUsername,
        video: isVideo,
        status: 'ringing',
        ts: nowMs
      }), 60);
    } else if (callEvent === 'reject' || callEvent === 'cancel' || callEvent === 'accept') {
      const existingRaw = cache.get(cacheKey);
      let existing = {};
      try { if (existingRaw) existing = JSON.parse(existingRaw); } catch (e) {}
      if (!existing.callId || existing.callId === callId) {
        cache.put(cacheKey, JSON.stringify({
          callId: callId,
          caller: fromUsername,
          callerName: senderName,
          to: toUsername,
          video: isVideo,
          status: callEvent === 'reject' ? 'rejected' : (callEvent === 'accept' ? 'accepted' : 'cancelled'),
          ts: nowMs
        }), 45);
      }
    }

    // Kirim FCM Web Push (PWA HP & Laptop Windows) untuk 'ring' (TTL 45s) & 'cancel'
    let pushSent = false;
    const webTokens = parseWebTokens(recipient.webFcmTokens);
    if (callEvent === 'ring' || callEvent === 'cancel') {
      if (webTokens.length > 0) {
        pushSent = notifyWebPush(recipient, {
          type: 'incoming_call',
          callEvent: callEvent,
          callId: callId,
          caller: fromUsername,
          toUsername: toUsername,
          callerName: senderName,
          video: isVideo ? '1' : '0',
          targetRoute: '/telepon/',
          sentAt: String(nowMs),
          tag: 'andu-call-' + fromUsername
        }, {
          ttlSeconds: callEvent === 'ring' ? 45 : 3600
        });
      }

      // Jika penerima juga punya token Android APK native
      if (recipient.fcmToken && callEvent === 'ring') {
        try {
          sendPushNotification(recipient.fcmToken, {
            type: 'incoming_call',
            targetRoute: '/telepon/',
            callId: callId,
            caller: fromUsername,
            senderId: fromUsername,
            senderName: isVideo ? ('📹 Video Call: ' + senderName) : ('📞 Telepon: ' + senderName),
            message: 'Sedang menelepon Anda di andu OS (os.andu.my.id/telepon/)',
            timestamp: String(nowMs)
          });
          pushSent = true;
        } catch (e) {
          Logger.log('notifyWebCall android push error: ' + e.toString());
        }
      }
    }

    return {
      success: true,
      pushSent: pushSent,
      callId: callId,
      webTokenCount: webTokens.length
    };
  } catch (e) {
    Logger.log('notifyWebCall error: ' + e.toString());
    return { success: false, message: e.toString(), pushSent: false };
  }
}

function notifyWebPush(userRow, payload, options) {
  try {
    if (!userRow) return false;
    const tokens = parseWebTokens(userRow.webFcmTokens);
    if (!tokens.length) return false;
    const accessToken = getFcmAccessToken();
    if (!accessToken) return false;

    const opts = options || {};
    const ttl = String(opts.ttlSeconds || '86400');

    const projectId = PropertiesService.getScriptProperties().getProperty('FCM_PROJECT_ID');
    const url = 'https://fcm.googleapis.com/v1/projects/' + projectId + '/messages:send';

    // Semua nilai data FCM wajib string
    const data = {};
    Object.keys(payload || {}).forEach(k => {
      if (payload[k] !== undefined && payload[k] !== null) data[k] = String(payload[k]);
    });

    // Pakai header standar yang 100% diterima FCM tanpa risiko HTTP 400
    const headers = { Urgency: 'high', TTL: ttl };

    const requests = tokens.map(t => ({
      url: url,
      method: 'post',
      contentType: 'application/json; charset=UTF-8',
      headers: { Authorization: 'Bearer ' + accessToken },
      payload: JSON.stringify({
        message: {
          token: t,
          data: data,
          webpush: { headers: headers }
        }
      }),
      muteHttpExceptions: true
    }));

    const responses = UrlFetchApp.fetchAll(requests);
    const bad = [];
    let anyOk = false;
    responses.forEach((r, i) => {
      const code = r.getResponseCode();
      if (code === 200) { anyOk = true; return; }
      const body = r.getContentText();
      Logger.log('FCM web gagal (HTTP ' + code + '): ' + body);
      // HANYA hapus token kalau benar-benar UNREGISTERED atau token tidak valid!
      if (code === 404 || body.indexOf('UNREGISTERED') !== -1 || body.indexOf('not a valid FCM registration token') !== -1) {
        bad.push(tokens[i]);
      }
    });
    if (bad.length) removeWebTokens(userRow.username, bad);
    return anyOk;
  } catch (e) {
    Logger.log('notifyWebPush error: ' + e.toString());
    return false;
  }
}

function getPendingCall(params) {
  const username = String(params.username || '').toLowerCase().trim();
  if (!username) return { success: false, message: 'Username diperlukan' };
  const raw = CacheService.getScriptCache().get('call_pending_' + username);
  if (!raw) return { success: true, call: null };
  try {
    const call = JSON.parse(raw);
    const ageMs = Date.now() - Number(call.ts || 0);
    if (ageMs > 55000) return { success: true, call: null };
    return { success: true, call: call, ageMs: ageMs };
  } catch (e) {
    return { success: true, call: null };
  }
}
