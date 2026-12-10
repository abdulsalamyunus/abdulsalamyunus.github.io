/**
 * andu OS Shell Controller v6.0.3 (os.andu.my.id)
 * - Fix: window.toggleSystemState didefinisikan penuh (bebas ReferenceError)
 * - Integrasi Kamera -> tombol cepat "Kirim ke Pesan" (Pesaner)
 * - Integrasi Settings -> Profil & Logout Pesaner via postMessage bridge
 * - Integrasi Menu Musik -> Dynamic Island + Widget Musik Homescreen
 * - Web API asli: Network, Battery, Fullscreen, Visibility pause & iframe cleanup
 */
(() => {
  'use strict';

  const STORAGE_KEYS = {
    SYSTEM: 'andu_os_system_state_v6',
    PROFILE: 'andu_os_pesaner_profile_v1',
    GALLERY: 'andu_os_gallery_v1',
    PENDING_PHOTO: 'andu_pending_camera_photo'
  };

  const DEFAULT_TRACKS = [
    { id: 'trk-1', title: 'Liquid Horizon', artist: 'andu Ambient', freq: 261.63, bpm: 84 },
    { id: 'trk-2', title: 'Midnight Glass', artist: 'andu Lo-Fi', freq: 293.66, bpm: 78 },
    { id: 'trk-3', title: 'Bekasi Breeze', artist: 'andu Focus', freq: 329.63, bpm: 92 }
  ];

  const state = {
    system: {
      theme: 'dark',
      focusMode: false,
      easyMode: false,
      dnd: false
    },
    activeApp: null,
    pesanerReady: false,
    profile: {
      name: 'Pengguna andu OS',
      username: '@pengguna',
      status: 'Aktif di andu OS',
      loggedIn: true
    },
    music: {
      tracks: DEFAULT_TRACKS,
      currentIndex: 0,
      isPlaying: false,
      volume: 0.35
    },
    camera: {
      stream: null,
      facingMode: 'environment',
      lastCapture: null
    }
  };

  // --- Audio Engine ringan (Web Audio API, tanpa ketergantungan link eksternal rusak) ---
  let audioCtx = null;
  let audioOsc = null;
  let audioGain = null;

  function startTone(freq) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      stopTone();
      audioOsc = audioCtx.createOscillator();
      audioGain = audioCtx.createGain();
      audioOsc.type = 'sine';
      audioOsc.frequency.setValueAtTime(freq || 261.63, audioCtx.currentTime);
      audioGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      audioGain.gain.exponentialRampToValueAtTime(Math.max(0.01, state.music.volume * 0.12), audioCtx.currentTime + 0.2);
      audioOsc.connect(audioGain);
      audioGain.connect(audioCtx.destination);
      audioOsc.start();
    } catch (_) {
      // Abaikan jika kebijakan autoplay browser menahan audio sebelum interaksi
    }
  }

  function stopTone() {
    try {
      if (audioOsc) {
        audioOsc.stop();
        audioOsc.disconnect();
        audioOsc = null;
      }
      if (audioGain) {
        audioGain.disconnect();
        audioGain = null;
      }
    } catch (_) {}
  }

  // --- Persistence Helpers ---
  function loadSavedState() {
    try {
      const savedSys = JSON.parse(localStorage.getItem(STORAGE_KEYS.SYSTEM) || 'null');
      if (savedSys && typeof savedSys === 'object') {
        Object.assign(state.system, savedSys);
      }
      const savedProfile = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE) || 'null');
      if (savedProfile && typeof savedProfile === 'object') {
        Object.assign(state.profile, savedProfile);
      }
    } catch (_) {}
  }

  function saveSystemState() {
    try {
      localStorage.setItem(STORAGE_KEYS.SYSTEM, JSON.stringify(state.system));
    } catch (_) {}
  }

  function saveProfileState() {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
    } catch (_) {}
  }

  // --- Toast Notification ---
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('os-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // --- FIX UTAMA: window.toggleSystemState ---
  function applySystemState() {
    document.body.classList.toggle('theme-light', state.system.theme === 'light');
    document.body.classList.toggle('mode-focus', Boolean(state.system.focusMode));
    document.body.classList.toggle('mode-easy', Boolean(state.system.easyMode));

    const chipMap = {
      theme: document.getElementById('chip-theme'),
      focusMode: document.getElementById('chip-focus'),
      easyMode: document.getElementById('chip-easy')
    };
    if (chipMap.theme) {
      chipMap.theme.classList.toggle('active', state.system.theme === 'light');
      chipMap.theme.textContent = state.system.theme === 'light' ? '☀️ Terang' : '🌙 Gelap';
    }
    if (chipMap.focusMode) {
      chipMap.focusMode.classList.toggle('active', Boolean(state.system.focusMode));
    }
    if (chipMap.easyMode) {
      chipMap.easyMode.classList.toggle('active', Boolean(state.system.easyMode));
    }
  }

  function toggleSystemState(key, explicitValue) {
    if (key === 'theme') {
      state.system.theme = explicitValue || (state.system.theme === 'dark' ? 'light' : 'dark');
    } else if (key === 'fullscreen') {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
      return;
    } else if (key in state.system) {
      state.system[key] = typeof explicitValue === 'boolean' ? explicitValue : !state.system[key];
    } else {
      state.system[key] = !state.system[key];
    }
    saveSystemState();
    applySystemState();
    showToast(`Pengaturan ${key} diperbarui`);
  }

  // Ekspos global agar pemanggilan inline / dari modul lain tidak pernah undefined
  window.toggleSystemState = toggleSystemState;

  // --- Music Sync: Menu Musik <-> Dynamic Island <-> Homescreen Widget <-> Pesaner ---
  function getCurrentTrack() {
    return state.music.tracks[state.music.currentIndex] || DEFAULT_TRACKS[0];
  }

  function syncMusicUI() {
    const track = getCurrentTrack();
    const playing = state.music.isPlaying;

    // 1. Homescreen Music Widget
    const wTitle = document.getElementById('widget-music-title');
    const wArtist = document.getElementById('widget-music-artist');
    const wPlayBtn = document.getElementById('widget-music-play');
    if (wTitle) wTitle.textContent = track.title;
    if (wArtist) wArtist.textContent = `${track.artist} • ${playing ? 'Diputar' : 'Dijeda'}`;
    if (wPlayBtn) wPlayBtn.textContent = playing ? '⏸ Jeda' : '▶ Putar';

    // 2. Dynamic Island
    const di = document.getElementById('dynamic-island');
    const diText = document.getElementById('di-status-text');
    const diTrack = document.getElementById('di-track-label');
    const diPlayBtn = document.getElementById('di-play-btn');
    if (di) di.classList.toggle('is-playing', playing);
    if (diText) {
      diText.textContent = playing ? `🎵 ${track.title}` : 'andu OS • Siap';
    }
    if (diTrack) diTrack.textContent = `${track.title} — ${track.artist}`;
    if (diPlayBtn) diPlayBtn.textContent = playing ? '⏸' : '▶';

    // 3. Sinkronisasi ke Pesaner iframe jika sedang terbuka
    postToPesaner({
      type: 'ANDU_MUSIC_STATE',
      payload: { track, isPlaying: playing }
    });

    // 4. Refresh tampilan jika jendela Musik sedang terbuka
    if (state.activeApp === 'music') {
      renderMusicApp();
    }
  }

  function musicPlayToggle(forcePlay) {
    const nextState = typeof forcePlay === 'boolean' ? forcePlay : !state.music.isPlaying;
    state.music.isPlaying = nextState;
    const track = getCurrentTrack();
    if (nextState) {
      startTone(track.freq);
    } else {
      stopTone();
    }
    syncMusicUI();
  }

  function musicStep(delta) {
    const len = state.music.tracks.length;
    state.music.currentIndex = (state.music.currentIndex + delta + len) % len;
    if (state.music.isPlaying) {
      startTone(getCurrentTrack().freq);
    }
    syncMusicUI();
  }

  function musicSelectTrack(index) {
    if (index < 0 || index >= state.music.tracks.length) return;
    state.music.currentIndex = index;
    state.music.isPlaying = true;
    startTone(getCurrentTrack().freq);
    syncMusicUI();
  }

  window.anduMusic = {
    toggle: musicPlayToggle,
    next: () => musicStep(1),
    prev: () => musicStep(-1),
    select: musicSelectTrack
  };

  // --- PostMessage Bridge dengan Pesaner (/apps/pesaner/) ---
  function getPesanerIframe() {
    return document.getElementById('pesaner-iframe');
  }

  function postToPesaner(message) {
    const iframe = getPesanerIframe();
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(message, window.location.origin);
    }
  }

  function flushPendingPhotoToPesaner() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEYS.PENDING_PHOTO);
      if (!raw) return;
      const payload = JSON.parse(raw);
      postToPesaner({
        type: 'ANDU_CAMERA_SEND_TO_PESAN',
        payload
      });
      sessionStorage.removeItem(STORAGE_KEYS.PENDING_PHOTO);
    } catch (_) {}
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;

    switch (data.type) {
      case 'PESANER_BRIDGE_READY':
        state.pesanerReady = true;
        postToPesaner({ type: 'ANDU_PROFILE_SYNC', payload: state.profile });
        postToPesaner({
          type: 'ANDU_MUSIC_STATE',
          payload: { track: getCurrentTrack(), isPlaying: state.music.isPlaying }
        });
        flushPendingPhotoToPesaner();
        break;

      case 'PESANER_PROFILE_SYNC':
        if (data.payload) {
          Object.assign(state.profile, data.payload);
          saveProfileState();
          if (state.activeApp === 'settings') renderSettingsApp();
        }
        break;

      case 'PESANER_OPEN_SETTINGS':
        openApp('settings');
        break;

      case 'PESANER_OPEN_MUSIC':
        openApp('music');
        break;

      case 'PESANER_MUSIC_COMMAND':
        if (data.command === 'toggle') musicPlayToggle();
        if (data.command === 'next') musicStep(1);
        if (data.command === 'prev') musicStep(-1);
        break;

      case 'PESANER_PHOTO_RECEIVED':
        showToast('Foto dari Kamera siap dikirim di Pesan');
        break;

      default:
        break;
    }
  });

  // --- Camera App + Tombol Cepat "Kirim ke Pesan" ---
  function stopCameraStream() {
    if (state.camera.stream) {
      state.camera.stream.getTracks().forEach((t) => t.stop());
      state.camera.stream = null;
    }
  }

  async function startCameraFeed() {
    stopCameraStream();
    const video = document.getElementById('cam-video');
    const preview = document.getElementById('cam-preview');
    const hint = document.getElementById('cam-hint');
    if (!video) return;

    if (preview) preview.style.display = 'none';
    video.style.display = 'block';

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: state.camera.facingMode },
        audio: false
      });
      state.camera.stream = stream;
      video.srcObject = stream;
      if (hint) hint.textContent = 'Kamera aktif. Ketuk Ambil Foto lalu pilih Kirim ke Pesan.';
    } catch (err) {
      if (hint) {
        hint.textContent = 'Akses kamera dibatasi browser. Gunakan tombol Pilih File Foto atau Jepret Demo.';
      }
    }
  }

  function captureCameraPhoto() {
    const video = document.getElementById('cam-video');
    const canvas = document.createElement('canvas');
    const width = (video && video.videoWidth) || 960;
    const height = (video && video.videoHeight) || 600;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (video && video.videoWidth > 0 && state.camera.stream) {
      ctx.drawImage(video, 0, 0, width, height);
    } else {
      // Fallback visual bersih bila kamera perangkat tidak tersedia
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1d4ed8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('andu OS Camera Capture', 48, height / 2 - 12);
      ctx.font = '20px sans-serif';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(new Date().toLocaleString('id-ID'), 48, height / 2 + 28);
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    setCapturedPhoto(dataUrl);
  }

  function setCapturedPhoto(dataUrl) {
    state.camera.lastCapture = {
      id: `cam-${Date.now()}`,
      dataUrl,
      timestamp: new Date().toISOString(),
      source: 'andu-camera'
    };

    const video = document.getElementById('cam-video');
    const preview = document.getElementById('cam-preview');
    const postActions = document.getElementById('cam-post-actions');
    if (video) video.style.display = 'none';
    if (preview) {
      preview.src = dataUrl;
      preview.style.display = 'block';
    }
    if (postActions) postActions.style.display = 'flex';
  }

  function sendCapturedPhotoToPesan() {
    if (!state.camera.lastCapture) {
      showToast('Ambil atau pilih foto terlebih dahulu');
      return;
    }
    const captionInput = document.getElementById('cam-caption-input');
    const payload = {
      ...state.camera.lastCapture,
      caption: captionInput ? captionInput.value.trim() : ''
    };

    try {
      sessionStorage.setItem(STORAGE_KEYS.PENDING_PHOTO, JSON.stringify(payload));
    } catch (_) {}

    stopCameraStream();
    openApp('pesaner');
    showToast('Mengirim foto ke Pesan...');
  }

  function saveCapturedPhotoToGallery() {
    if (!state.camera.lastCapture) return;
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.GALLERY) || '[]');
      existing.unshift(state.camera.lastCapture);
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(existing.slice(0, 12)));
      showToast('Foto disimpan ke Galeri');
    } catch (_) {
      showToast('Penyimpanan penuh, foto siap langsung dikirim ke Pesan');
    }
  }

  // --- Render Built-in App Views ---
  function renderCameraApp() {
    const body = document.getElementById('os-window-body');
    if (!body) return;
    body.innerHTML = `
      <div class="app-panel">
        <div class="camera-stage">
          <video id="cam-video" autoplay playsinline muted></video>
          <img id="cam-preview" alt="Hasil tangkapan kamera" style="display:none;" />
        </div>
        <p id="cam-hint" style="font-size:12.5px; color:var(--text-muted); text-align:center;">
          Menyiapkan kamera...
        </p>
        <div class="camera-controls">
          <button class="btn btn-primary" id="btn-cam-capture">📸 Ambil Foto</button>
          <button class="btn" id="btn-cam-flip">🔄 Putar Kamera</button>
          <label class="btn" style="cursor:pointer;">
            🖼️ Pilih File
            <input type="file" id="cam-file-input" accept="image/*" style="display:none;" />
          </label>
        </div>
        <div id="cam-post-actions" style="display:none; flex-direction:column; gap:10px; padding-top:6px; border-top:1px solid var(--glass-border);">
          <input id="cam-caption-input" class="field-input" type="text" placeholder="Tulis keterangan foto (opsional)..." />
          <div class="camera-controls">
            <button class="btn btn-success" id="btn-cam-send-pesan">💬 Kirim ke Pesan</button>
            <button class="btn" id="btn-cam-save-gallery">💾 Simpan Galeri</button>
            <button class="btn" id="btn-cam-retake">↩️ Ambil Ulang</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-cam-capture')?.addEventListener('click', captureCameraPhoto);
    document.getElementById('btn-cam-flip')?.addEventListener('click', () => {
      state.camera.facingMode = state.camera.facingMode === 'environment' ? 'user' : 'environment';
      startCameraFeed();
    });
    document.getElementById('cam-file-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => setCapturedPhoto(reader.result);
      reader.readAsDataURL(file);
    });
    document.getElementById('btn-cam-send-pesan')?.addEventListener('click', sendCapturedPhotoToPesan);
    document.getElementById('btn-cam-save-gallery')?.addEventListener('click', saveCapturedPhotoToGallery);
    document.getElementById('btn-cam-retake')?.addEventListener('click', () => {
      state.camera.lastCapture = null;
      const postActions = document.getElementById('cam-post-actions');
      if (postActions) postActions.style.display = 'none';
      startCameraFeed();
    });

    startCameraFeed();
  }

  function renderMusicApp() {
    const body = document.getElementById('os-window-body');
    if (!body) return;
    const current = getCurrentTrack();
    body.innerHTML = `
      <div class="app-panel">
        <div class="glass-card" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div class="music-cover">🎵</div>
            <div>
              <div style="font-weight:700; font-size:16px;">${current.title}</div>
              <div style="font-size:13px; color:var(--text-muted);">${current.artist}</div>
            </div>
          </div>
          <div class="music-controls">
            <button class="music-ctrl-btn" id="music-app-prev">⏮</button>
            <button class="music-ctrl-btn primary" id="music-app-play">${state.music.isPlaying ? '⏸ Jeda' : '▶ Putar'}</button>
            <button class="music-ctrl-btn" id="music-app-next">⏭</button>
          </div>
        </div>
        <div style="font-size:13px; font-weight:700; color:var(--text-muted);">Daftar Putar (Tersinkron ke Dynamic Island & Homescreen)</div>
        <div class="track-list">
          ${state.music.tracks
            .map(
              (t, idx) => `
            <div class="track-item ${idx === state.music.currentIndex ? 'active' : ''}" data-track-idx="${idx}">
              <div>
                <div style="font-weight:600;">${t.title}</div>
                <div style="font-size:12px; color:var(--text-muted);">${t.artist}</div>
              </div>
              <span>${idx === state.music.currentIndex && state.music.isPlaying ? '🔊 Diputar' : '▶'}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    document.getElementById('music-app-prev')?.addEventListener('click', () => musicStep(-1));
    document.getElementById('music-app-play')?.addEventListener('click', () => musicPlayToggle());
    document.getElementById('music-app-next')?.addEventListener('click', () => musicStep(1));
    body.querySelectorAll('[data-track-idx]').forEach((el) => {
      el.addEventListener('click', () => musicSelectTrack(Number(el.getAttribute('data-track-idx'))));
    });
  }

  function renderSettingsApp() {
    const body = document.getElementById('os-window-body');
    if (!body) return;
    body.innerHTML = `
      <div class="app-panel">
        <div class="glass-card" style="display:flex; flex-direction:column; gap:12px;">
          <div style="font-weight:700; font-size:15px;">👤 Profil & Akun Pesaner (Dipindahkan dari Menu Pesan)</div>
          <div style="font-size:12.5px; color:var(--text-muted);">
            Status Sesi: <strong>${state.profile.loggedIn ? 'Masuk (Aktif)' : 'Keluar (Tamu)'}</strong>
          </div>
          <div class="field-group">
            <label for="set-profile-name">Nama Tampilan</label>
            <input id="set-profile-name" class="field-input" type="text" value="${state.profile.name.replace(/"/g, '&quot;')}" />
          </div>
          <div class="field-group">
            <label for="set-profile-user">Username</label>
            <input id="set-profile-user" class="field-input" type="text" value="${state.profile.username.replace(/"/g, '&quot;')}" />
          </div>
          <div class="field-group">
            <label for="set-profile-status">Status / Bio Singkat</label>
            <input id="set-profile-status" class="field-input" type="text" value="${state.profile.status.replace(/"/g, '&quot;')}" />
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:4px;">
            <button class="btn btn-primary" id="btn-save-profile">💾 Simpan Profil</button>
            ${
              state.profile.loggedIn
                ? '<button class="btn btn-danger" id="btn-logout-pesaner">🚪 Keluar (Logout)</button>'
                : '<button class="btn btn-success" id="btn-login-pesaner">🔑 Masuk Kembali</button>'
            }
          </div>
        </div>

        <div class="glass-card" style="display:flex; flex-direction:column; gap:12px;">
          <div style="font-weight:700; font-size:15px;">⚙️ Tampilan & Performa andu OS</div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button class="btn" onclick="toggleSystemState('theme')">Ganti Tema (${state.system.theme})</button>
            <button class="btn" onclick="toggleSystemState('focusMode')">Mode Fokus (${state.system.focusMode ? 'Aktif' : 'Mati'})</button>
            <button class="btn" onclick="toggleSystemState('easyMode')">Mode Mudah (${state.system.easyMode ? 'Aktif' : 'Mati'})</button>
            <button class="btn" onclick="toggleSystemState('fullscreen')">Layar Penuh</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-save-profile')?.addEventListener('click', () => {
      state.profile.name = document.getElementById('set-profile-name')?.value.trim() || 'Pengguna andu OS';
      state.profile.username = document.getElementById('set-profile-user')?.value.trim() || '@pengguna';
      state.profile.status = document.getElementById('set-profile-status')?.value.trim() || 'Aktif';
      saveProfileState();
      postToPesaner({ type: 'ANDU_UPDATE_PROFILE', payload: state.profile });
      showToast('Profil tersimpan & disinkronkan ke Pesaner');
    });

    document.getElementById('btn-logout-pesaner')?.addEventListener('click', () => {
      state.profile.loggedIn = false;
      saveProfileState();
      postToPesaner({ type: 'ANDU_PESANER_LOGOUT' });
      renderSettingsApp();
      showToast('Sesi Pesaner berhasil keluar (Logout)');
    });

    document.getElementById('btn-login-pesaner')?.addEventListener('click', () => {
      state.profile.loggedIn = true;
      saveProfileState();
      postToPesaner({ type: 'ANDU_PROFILE_SYNC', payload: state.profile });
      renderSettingsApp();
      showToast('Sesi Pesaner aktif kembali');
    });
  }

  function renderPesanerApp() {
    const body = document.getElementById('os-window-body');
    if (!body) return;
    state.pesanerReady = false;
    body.innerHTML = `<iframe id="pesaner-iframe" src="/apps/pesaner/" title="Pesaner" allow="camera; microphone; clipboard-write"></iframe>`;
    const iframe = document.getElementById('pesaner-iframe');
    iframe?.addEventListener('load', () => {
      // Kirim sinkronisasi awal & foto tertunda bila Pesaner sudah selesai dimuat
      postToPesaner({ type: 'ANDU_PROFILE_SYNC', payload: state.profile });
      postToPesaner({
        type: 'ANDU_MUSIC_STATE',
        payload: { track: getCurrentTrack(), isPlaying: state.music.isPlaying }
      });
      flushPendingPhotoToPesaner();
    });
  }

  function renderGalleryApp() {
    const body = document.getElementById('os-window-body');
    if (!body) return;
    let items = [];
    try {
      items = JSON.parse(localStorage.getItem(STORAGE_KEYS.GALLERY) || '[]');
    } catch (_) {}

    body.innerHTML = `
      <div class="app-panel">
        <div style="font-size:13px; color:var(--text-muted);">
          ${items.length ? `${items.length} foto tersimpan lokal. Ketuk Kirim ke Pesan untuk membagikan.` : 'Belum ada foto di Galeri. Ambil foto dari aplikasi Kamera.'}
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(160px, 1fr)); gap:12px;">
          ${items
            .map(
              (item, i) => `
            <div class="glass-card" style="padding:10px; display:flex; flex-direction:column; gap:8px;">
              <img src="${item.dataUrl}" alt="Foto ${i + 1}" style="width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:10px;" />
              <button class="btn btn-success" style="padding:7px 10px; font-size:12px;" data-gal-send="${i}">💬 Kirim ke Pesan</button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    body.querySelectorAll('[data-gal-send]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-gal-send'));
        if (!items[idx]) return;
        sessionStorage.setItem(STORAGE_KEYS.PENDING_PHOTO, JSON.stringify(items[idx]));
        openApp('pesaner');
      });
    });
  }

  // --- Window Manager (Pause background animation & clean iframe on close) ---
  const APP_TITLES = {
    pesaner: '💬 Pesan (Pesaner)',
    camera: '📷 Kamera',
    music: '🎵 Musik',
    settings: '⚙️ Settings',
    gallery: '🖼️ Galeri'
  };

  function openApp(appId) {
    const backdrop = document.getElementById('os-window-backdrop');
    const titleEl = document.getElementById('os-window-title');
    if (!backdrop || !titleEl) return;

    if (state.activeApp === 'camera' && appId !== 'camera') {
      stopCameraStream();
    }

    state.activeApp = appId;
    titleEl.textContent = APP_TITLES[appId] || appId;
    backdrop.classList.add('open');
    document.body.classList.add('os-paused');

    if (appId === 'camera') renderCameraApp();
    else if (appId === 'music') renderMusicApp();
    else if (appId === 'settings') renderSettingsApp();
    else if (appId === 'gallery') renderGalleryApp();
    else if (appId === 'pesaner') renderPesanerApp();
  }

  function closeApp() {
    const backdrop = document.getElementById('os-window-backdrop');
    const body = document.getElementById('os-window-body');
    stopCameraStream();

    // Kosongkan iframe eksternal saat kembali ke beranda untuk menghemat RAM/GPU
    if (body) {
      const iframe = body.querySelector('iframe');
      if (iframe) iframe.src = 'about:blank';
      body.innerHTML = '';
    }

    state.activeApp = null;
    state.pesanerReady = false;
    backdrop?.classList.remove('open');
    if (!document.hidden) document.body.classList.remove('os-paused');
  }

  window.openApp = openApp;
  window.closeApp = closeApp;

  // --- Live Web APIs (Clock, Network, Battery, Visibility) ---
  function initSystemIndicators() {
    const updateClock = () => {
      const now = new Date();
      const hhmm = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      const dateStr = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      const topClock = document.getElementById('status-clock');
      const wClock = document.getElementById('widget-clock-time');
      const wDate = document.getElementById('widget-clock-date');
      if (topClock) topClock.textContent = hhmm;
      if (wClock) wClock.textContent = hhmm;
      if (wDate) wDate.textContent = dateStr;
    };
    updateClock();
    setInterval(updateClock, 15000);

    // Network API
    const netEl = document.getElementById('status-network');
    const updateNet = () => {
      if (!netEl) return;
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!navigator.onLine) {
        netEl.textContent = 'Offline';
      } else {
        netEl.textContent = conn?.effectiveType ? conn.effectiveType.toUpperCase() : 'Online';
      }
    };
    updateNet();
    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);

    // Battery API (asli jika didukung browser, tidak dipalsukan)
    const batEl = document.getElementById('status-battery');
    if (batEl && 'getBattery' in navigator) {
      navigator.getBattery().then((battery) => {
        const renderBat = () => {
          const pct = Math.round(battery.level * 100);
          batEl.textContent = `${battery.charging ? '⚡' : '🔋'} ${pct}%`;
        };
        renderBat();
        battery.addEventListener('levelchange', renderBat);
        battery.addEventListener('chargingchange', renderBat);
      }).catch(() => {
        batEl.style.display = 'none';
      });
    } else if (batEl) {
      batEl.style.display = 'none';
    }

    // Pause animasi latar saat tab tidak terlihat
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        document.body.classList.add('os-paused');
      } else if (!state.activeApp) {
        document.body.classList.remove('os-paused');
      }
    });
  }

  // --- Root Service Worker Registration ---
  function registerRootSW() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
      });
    }
  }

  // --- Boot ---
  document.addEventListener('DOMContentLoaded', () => {
    loadSavedState();
    applySystemState();
    initSystemIndicators();
    syncMusicUI();
    registerRootSW();

    // Dynamic Island expand/collapse
    const di = document.getElementById('dynamic-island');
    di?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      di.classList.toggle('expanded');
    });

    // Backdrop close
    document.getElementById('os-window-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'os-window-backdrop') closeApp();
    });
  });
})();
