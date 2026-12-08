/**
 * =====================================================================
 * PATCH BACKEND GOOGLE APPS SCRIPT (PESANER) — v4.4 FCM CALL PUSH
 * =====================================================================
 * Tambahkan 3 bagian kecil ini ke file code.gs Pesaner Anda, lalu:
 *   Deploy > Manage deployments > ikon pensil > Version: "New version" > Deploy
 * =====================================================================
 */

// ---------------------------------------------------------------------
// 1) Di dalam fungsi doGet(e) -> tambahkan 1 baris di dalam switch (action):
// ---------------------------------------------------------------------
//   case 'notifyWebCall': result = notifyWebCall(params); break;

// ---------------------------------------------------------------------
// 2) Di dalam fungsi doPost(e) -> tambahkan 1 baris di dalam switch (body.action):
// ---------------------------------------------------------------------
//   case 'notifyWebCall': result = notifyWebCall(body); break;

// ---------------------------------------------------------------------
// 3) Tempel fungsi ini di bagian bawah code.gs (mis. tepat di bawah callSignal):
// ---------------------------------------------------------------------

/**
 * Mengirim Push Notification FCM (Web PWA + Android) saat ada panggilan masuk
 * dari menu Telepon andu OS (os.andu.my.id/telepon/).
 * params: fromUsername, toUsername, video ('1'|'0'), callEvent ('ring'|'cancel')
 */
function notifyWebCall(params) {
  const fromUsername = String(params.fromUsername || '').toLowerCase().trim();
  const toUsername = String(params.toUsername || '').toLowerCase().trim();
  const isVideo = params.video === '1' || params.video === true || params.video === 'true';
  const callEvent = params.callEvent === 'cancel' ? 'cancel' : 'ring';

  if (!fromUsername || !toUsername) {
    return { success: false, message: 'Data panggilan tidak lengkap' };
  }
  if (fromUsername === toUsername) {
    return { success: false, message: 'Tidak bisa memanggil diri sendiri' };
  }

  try {
    const users = sheetToObjects(getSheet('Users'));
    const recipient = users.find(u => sameStr(String(u.username || '').toLowerCase(), toUsername));
    const sender = users.find(u => sameStr(String(u.username || '').toLowerCase(), fromUsername));
    if (!recipient) {
      return { success: false, message: 'Penerima tidak ditemukan', pushSent: false };
    }

    const senderName = (sender && sender.name) ? String(sender.name) : fromUsername;
    const webTokens = parseWebTokens(recipient.webFcmTokens);
    let pushSent = false;

    // 1. Kirim ke semua browser / PWA (laptop & HP) lewat webFcmTokens
    if (webTokens.length > 0) {
      notifyWebPush(recipient, {
        type: 'incoming_call',
        callEvent: callEvent,
        caller: fromUsername,
        callerName: senderName,
        video: isVideo ? '1' : '0',
        tab: 'telepon',
        tag: 'andu-call-' + fromUsername,
        title: callEvent === 'cancel'
          ? '📵 Panggilan Tak Terjawab'
          : (isVideo ? '📹 Panggilan Video Masuk — andu OS' : '📞 Panggilan Suara Masuk — andu OS'),
        body: callEvent === 'cancel'
          ? (senderName + ' (@' + fromUsername + ') menelepon Anda di andu OS')
          : (senderName + ' (@' + fromUsername + ') sedang menelepon Anda…'),
        timestamp: String(Date.now())
      });
      pushSent = true;
    }

    // 2. Opsional: juga kirim notifikasi Android jika penerima punya fcmToken
    if (recipient.fcmToken && callEvent === 'ring') {
      try {
        sendPushNotification(recipient.fcmToken, {
          type: 'personal',
          conversationId: fromUsername,
          senderId: fromUsername,
          senderName: isVideo ? ('📹 Video Call: ' + senderName) : ('📞 Telepon: ' + senderName),
          message: 'Sedang memanggil Anda di andu OS (buka os.andu.my.id/telepon/)',
          timestamp: String(Date.now())
        });
        pushSent = true;
      } catch (e) {
        Logger.log('notifyWebCall android push error: ' + e.toString());
      }
    }

    return { success: true, pushSent: pushSent, webTokenCount: webTokens.length };
  } catch (e) {
    Logger.log('notifyWebCall error: ' + e.toString());
    return { success: false, message: e.toString(), pushSent: false };
  }
}
