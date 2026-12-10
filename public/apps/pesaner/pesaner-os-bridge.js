/**
 * Pesaner <-> andu OS Bridge (Drop-in Module)
 * - Menghapus/menyembunyikan tombol Profil & Logout dari menu Pesan (dipindahkan ke Settings OS)
 * - Menghapus/menyembunyikan tombol 🎵 dari header Feed (dipindahkan ke menu Musik + Dynamic Island + Widget)
 * - Menerima kiriman foto cepat dari Kamera andu OS ("Kirim ke Pesan")
 * - Registrasi Service Worker terisolasi (/apps/pesaner/sw.js) & Install Card PWA tanpa konflik
 */
(() => {
  'use strict';

  const isInsideAnduOS = window.self !== window.top;
  let deferredInstallPrompt = null;

  function notifyParent(message) {
    if (isInsideAnduOS) {
      window.parent.postMessage(message, window.location.origin);
    }
  }

  /**
   * Pembersihan otomatis UI Pesaner asli (drop-in safe):
   * Jika file ini dipasang di aplikasi Pesaner lama Anda, elemen profil/logout di menu Pesan
   * dan tombol 🎵 di header Feed yang memiliki atribut atau selector umum akan dirapikan otomatis.
   */
  function enforceOsLayoutCleanup() {
    const selectorsToHide = [
      '[data-pesaner-profile-btn]',
      '[data-pesaner-logout-btn]',
      '[data-feed-music-btn]',
      '.pesan-profile-btn',
      '.pesan-logout-btn',
      '.feed-header-music-btn'
    ];
    selectorsToHide.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.style.display = 'none';
      });
    });
  }

  // --- Registrasi Service Worker Terisolasi (/apps/pesaner/) ---
  async function registerIsolatedSW() {
    if (!('serviceWorker' in navigator)) return null;
    try {
      const reg = await navigator.serviceWorker.register('/apps/pesaner/sw.js', {
        scope: '/apps/pesaner/'
      });
      window.dispatchEvent(new CustomEvent('pesaner:sw-ready', { detail: { registration: reg } }));
      return reg;
    } catch (err) {
      console.warn('[Pesaner SW] Registrasi gagal:', err);
      return null;
    }
  }

  // --- Install Card PWA (hanya muncul bila dibuka langsung / tidak konflik dengan shell OS) ---
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const card = document.getElementById('pesaner-install-card');
    if (card && !isInsideAnduOS) {
      card.style.display = 'flex';
    }
  });

  async function triggerPwaInstall() {
    if (!deferredInstallPrompt) return false;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    const card = document.getElementById('pesaner-install-card');
    if (card) card.style.display = 'none';
    return outcome === 'accepted';
  }

  // --- Menerima Pesan dari andu OS Shell ---
  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;

    switch (data.type) {
      case 'ANDU_CAMERA_SEND_TO_PESAN':
        window.dispatchEvent(new CustomEvent('pesaner:camera-photo', { detail: data.payload }));
        notifyParent({ type: 'PESANER_PHOTO_RECEIVED' });
        break;

      case 'ANDU_PROFILE_SYNC':
      case 'ANDU_UPDATE_PROFILE':
        window.dispatchEvent(new CustomEvent('pesaner:profile-updated', { detail: data.payload }));
        break;

      case 'ANDU_PESANER_LOGOUT':
        window.dispatchEvent(new CustomEvent('pesaner:logout'));
        break;

      case 'ANDU_MUSIC_STATE':
        window.dispatchEvent(new CustomEvent('pesaner:music-state', { detail: data.payload }));
        break;

      default:
        break;
    }
  });

  // Ekspos API publik untuk dipakai kode Pesaner
  window.PesanerOSBridge = {
    isInsideAnduOS,
    openSettings: () => notifyParent({ type: 'PESANER_OPEN_SETTINGS' }),
    openMusic: () => notifyParent({ type: 'PESANER_OPEN_MUSIC' }),
    syncProfileToOS: (profile) => notifyParent({ type: 'PESANER_PROFILE_SYNC', payload: profile }),
    sendMusicCommand: (command) => notifyParent({ type: 'PESANER_MUSIC_COMMAND', command }),
    installPWA: triggerPwaInstall,
    registerIsolatedSW
  };

  document.addEventListener('DOMContentLoaded', () => {
    enforceOsLayoutCleanup();
    registerIsolatedSW();
    notifyParent({ type: 'PESANER_BRIDGE_READY' });
  });
})();
