
    /* ==========================================================================
       1. BILINGUAL DICTIONARY (ID / EN) & BASELINE DATA (5 DES 2026)
       ========================================================================== */
    const I18N = {
      id: {
        subtitle: "Jatisampurna Digital Arena • Kota Bekasi",
        btn_guide: "Panduan",
        tab_arena: "Arena & Capaian",
        tab_news: "Berita Wilayah",
        tab_calendar: "Kalender & Reminder",
        tab_monster: "Partner Monster",
        instruksi_no: "Instruksi Wali Kota Bekasi No. 100/135/SETDA.Tapem",
        hero_title: "Misi 50% Digitalisasi Perlinsos Jatisampurna!",
        hero_desc: "Peringkat 3 se-Kota Bekasi (per 9 Des, 41,75%)! Mari kejar target minimal 50% cakupan KK (19.674 KK dari 39.348 KK) pada akhir Desember 2026.",
        total_registered: "Data Resmi Baseline (Total KK)",
        btn_customize: "🎨 Ganti Monster",
        kelurahan_progress_title: "📊 Data Resmi (Baseline) 5 Kelurahan",
        target_badge: "Target Masing-Masing: ≥ 50% KK",
        form_agent_title: "⚡ Input Capaian Agen",
        lbl_kelurahan: "Kelurahan Wilayah Tugas",
        lbl_agent_name: "Nama Petugas / Agen",
        lbl_unsur: "Unsur Satgas",
        lbl_kk_count: "Total KK Terdaftar (angka terakhir di aplikasi)",
        lbl_pick_monster: "Pilih Karakter Monster Agen",
        lbl_eviden: "Upload Eviden Screenshot Aplikasi (Otomatis Kompres)",
        btn_submit_agent: "Simpan Capaian & Klaim +50 XP",
        leaderboard_title: "🏅 Peringkat Agen Perlinsos",
        news_portal_title: "📰 Kabar & Instruksi Perlinsos Jatisampurna",
        news_portal_sub: "Baca berita untuk otomatis mencatat ke Kalender (+25 XP), pasang reminder, atau bagikan ke grup WA RW!",
        agenda_day_title: "Agenda & Log Aktivitas",
        studio_title: "🎮 Pilih & Kustomisasi Partner Petugas"
      },
      en: {
        subtitle: "Jatisampurna Digital Arena • Bekasi City",
        btn_guide: "Guide",
        tab_arena: "Arena & Progress",
        tab_news: "District News",
        tab_calendar: "Calendar & Reminder",
        tab_monster: "Monster Partner",
        instruksi_no: "Bekasi Mayor Instruction No. 100/135/SETDA.Tapem",
        hero_title: "50% Perlinsos Digitalization Mission!",
        hero_desc: "Ranked #3 across Bekasi City (as of Dec 9, 41.75%)! Let's achieve at least 50% household coverage (19,674 of 39,348 HH) by end of December 2026.",
        total_registered: "Total Registered Households",
        btn_customize: "🎨 Switch Monster",
        kelurahan_progress_title: "📊 Official Baseline Data – 5 Sub-Districts",
        target_badge: "Sub-District Goal: ≥ 50% HH",
        form_agent_title: "⚡ Submit Agent Achievement",
        lbl_kelurahan: "Assigned Sub-District (Kelurahan)",
        lbl_agent_name: "Officer / Agent Name",
        lbl_unsur: "Task Force Unit",
        lbl_kk_count: "Registered Households (KK)",
        lbl_pick_monster: "Select Agent Monster Companion",
        lbl_eviden: "Upload App Screenshot Evidence (Auto-Compressed)",
        btn_submit_agent: "Save Progress & Claim +50 XP",
        leaderboard_title: "🏅 Perlinsos Agent Leaderboard",
        news_portal_title: "📰 Jatisampurna Perlinsos News & Directives",
        news_portal_sub: "Read articles to auto-log into Calendar (+25 XP), set reminders, or share to RW WhatsApp groups!",
        agenda_day_title: "Daily Agenda & Activity Log",
        studio_title: "🎮 Choose & Customize Officer Partner"
      }
    };

    // Baseline Real Data (9 Desember 2026)
    const BASELINE_KELURAHAN = [
      { name: "Jatirangga", baseKK: 3232, totalKK: 6536, activeAgents: 90, totalAgents: 224 },
      { name: "Jatiraden", baseKK: 3265, totalKK: 7272, activeAgents: 102, totalAgents: 224 },
      { name: "Jatiranggon", baseKK: 3868, totalKK: 9505, activeAgents: 146, totalAgents: 337 },
      { name: "Jatisampurna", baseKK: 4258, totalKK: 10495, activeAgents: 192, totalAgents: 514 },
      { name: "Jatikarya", baseKK: 2006, totalKK: 5540, activeAgents: 58, totalAgents: 118 }
    ];

    /* ==========================================================================
       2. 5 FULL-BODY SVG MONSTERS (CUTE TO ROCK-METAL STYLE)
       ========================================================================== */
    const MONSTERS = {
      puffi: {
        id: "puffi",
        name: "Puffi",
        type: "Cute Cloud Spirit",
        desc_id: "Roh awan lembut berwarna pastel yang menyemangati agen saat mendata warga dari rumah ke rumah.",
        desc_en: "A fluffy pastel cloud spirit cheering agents during door-to-door household registration.",
        svg: (acc = "none") => `
          <svg viewBox="0 0 160 160" width="100%" height="100%" aria-label="Puffi Monster">
            <defs>
              <radialGradient id="puffiGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#FFFFFF"/>
                <stop offset="55%" stop-color="#FFD6E8"/>
                <stop offset="100%" stop-color="#FF8EC7"/>
              </radialGradient>
            </defs>
            <ellipse cx="80" cy="144" rx="36" ry="8" fill="rgba(72,52,212,0.18)"/>
            <!-- Feet -->
            <ellipse cx="62" cy="132" rx="14" ry="9" fill="#FF6B9D"/>
            <ellipse cx="98" cy="132" rx="14" ry="9" fill="#FF6B9D"/>
            <!-- Arms -->
            <g class="monster-arm-left"><ellipse cx="34" cy="90" rx="14" ry="10" fill="#FFB8D9"/></g>
            <g class="monster-arm-right"><ellipse cx="126" cy="90" rx="14" ry="10" fill="#FFB8D9"/></g>
            <!-- Fluffy Cloud Body -->
            <path d="M46 118 C28 116 24 92 38 80 C30 62 48 44 66 50 C74 36 96 36 102 52 C120 46 134 66 124 84 C136 96 130 118 112 120 Z" fill="url(#puffiGrad)" stroke="#FF6B9D" stroke-width="3"/>
            <!-- Cheeks -->
            <ellipse cx="56" cy="88" rx="8" ry="5" fill="#FF5E99" opacity="0.55"/>
            <ellipse cx="104" cy="88" rx="8" ry="5" fill="#FF5E99" opacity="0.55"/>
            <!-- Eyes & Smile -->
            <g class="monster-eyes">
              <circle cx="64" cy="76" r="7" fill="#2D1E5F"/>
              <circle cx="66" cy="73" r="2.6" fill="#FFF"/>
              <circle cx="96" cy="76" r="7" fill="#2D1E5F"/>
              <circle cx="98" cy="73" r="2.6" fill="#FFF"/>
            </g>
            <path d="M73 88 Q80 96 87 88" fill="none" stroke="#2D1E5F" stroke-width="3.5" stroke-linecap="round"/>
            ${renderAccessorySVG(acc, 44)}
          </svg>`
      },
      sproutling: {
        id: "sproutling",
        name: "Sproutling",
        type: "Playful Leaf Dino",
        desc_id: "Dino hijau mint ceria dengan tunas daun emas yang tumbuh makin subur setiap KK terverifikasi.",
        desc_en: "A cheerful mint dino whose golden leaf sprout thrives with every verified household.",
        svg: (acc = "none") => `
          <svg viewBox="0 0 160 160" width="100%" height="100%" aria-label="Sproutling Monster">
            <defs>
              <linearGradient id="dinoGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#55EFC4"/>
                <stop offset="100%" stop-color="#00B894"/>
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="145" rx="38" ry="8" fill="rgba(0,184,148,0.2)"/>
            <!-- Tail -->
            <path d="M112 114 Q142 104 136 86 Q122 96 110 98 Z" fill="#00B894"/>
            <!-- Feet -->
            <rect x="54" y="122" width="18" height="16" rx="8" fill="#009473"/>
            <rect x="88" y="122" width="18" height="16" rx="8" fill="#009473"/>
            <!-- Arms -->
            <g class="monster-arm-left"><ellipse cx="42" cy="96" rx="12" ry="8" fill="#55EFC4"/></g>
            <g class="monster-arm-right"><ellipse cx="118" cy="96" rx="12" ry="8" fill="#55EFC4"/></g>
            <!-- Body & Head -->
            <rect x="46" y="44" width="68" height="84" rx="34" fill="url(#dinoGrad)" stroke="#009473" stroke-width="3"/>
            <ellipse cx="80" cy="102" rx="22" ry="20" fill="#FFEAA7"/>
            <!-- Leaf Sprout -->
            <path d="M80 44 Q80 24 66 22 Q68 38 80 42 Z" fill="#FECA57" stroke="#E1B12C" stroke-width="2"/>
            <path d="M80 44 Q84 22 98 24 Q94 38 80 42 Z" fill="#1DD1A1" stroke="#10AC84" stroke-width="2"/>
            <!-- Eyes & Mouth -->
            <g class="monster-eyes">
              <circle cx="64" cy="68" r="6.5" fill="#1E272E"/>
              <circle cx="66" cy="66" r="2.4" fill="#FFF"/>
              <circle cx="96" cy="68" r="6.5" fill="#1E272E"/>
              <circle cx="98" cy="66" r="2.4" fill="#FFF"/>
            </g>
            <path d="M72 78 Q80 86 88 78" fill="none" stroke="#1E272E" stroke-width="3" stroke-linecap="round"/>
            ${renderAccessorySVG(acc, 44)}
          </svg>`
      },
      voltfox: {
        id: "voltfox",
        name: "Voltfox",
        type: "Energetic Spark Kitsune",
        desc_id: "Rubah petir super gesit yang mempercepat sinkronisasi data Perlinsos di seluruh RW.",
        desc_en: "A hyper-agile lightning fox accelerating Perlinsos data sync across every neighborhood.",
        svg: (acc = "none") => `
          <svg viewBox="0 0 160 160" width="100%" height="100%" aria-label="Voltfox Monster">
            <defs>
              <linearGradient id="foxGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FECA57"/>
                <stop offset="100%" stop-color="#FF9F43"/>
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="145" rx="36" ry="8" fill="rgba(255,159,67,0.22)"/>
            <!-- Lightning Tail -->
            <path class="monster-flame-tail" d="M108 118 L138 98 L124 94 L144 74 L112 88 L122 94 Z" fill="#00CEC9" stroke="#0984E3" stroke-width="2"/>
            <!-- Ears -->
            <polygon points="48,58 38,24 68,46" fill="#FF9F43" stroke="#EE5A24" stroke-width="2.5"/>
            <polygon points="112,58 122,24 92,46" fill="#FF9F43" stroke="#EE5A24" stroke-width="2.5"/>
            <!-- Legs -->
            <rect x="56" y="120" width="15" height="18" rx="7" fill="#EE5A24"/>
            <rect x="89" y="120" width="15" height="18" rx="7" fill="#EE5A24"/>
            <!-- Arms -->
            <g class="monster-arm-left"><ellipse cx="42" cy="96" rx="11" ry="8" fill="#FECA57"/></g>
            <g class="monster-arm-right"><ellipse cx="118" cy="96" rx="11" ry="8" fill="#FECA57"/></g>
            <!-- Torso & Head -->
            <ellipse cx="80" cy="104" rx="28" ry="24" fill="url(#foxGrad)"/>
            <ellipse cx="80" cy="64" rx="34" ry="27" fill="url(#foxGrad)" stroke="#EE5A24" stroke-width="2.5"/>
            <path d="M52 68 Q80 86 108 68 Q104 88 80 90 Q56 88 52 68 Z" fill="#FFF"/>
            <!-- Eyes -->
            <g class="monster-eyes">
              <circle cx="65" cy="62" r="6.5" fill="#1E1B4B"/>
              <circle cx="67" cy="60" r="2.4" fill="#00CEC9"/>
              <circle cx="95" cy="62" r="6.5" fill="#1E1B4B"/>
              <circle cx="97" cy="60" r="2.4" fill="#00CEC9"/>
            </g>
            <polygon points="77,70 83,70 80,74" fill="#1E1B4B"/>
            ${renderAccessorySVG(acc, 38)}
          </svg>`
      },
      golemox: {
        id: "golemox",
        name: "Golemox",
        type: "Crystal Defender Turtle",
        desc_id: "Kura-kura kristal tangguh penjaga validitas data keluarga penerima manfaat.",
        desc_en: "A sturdy crystal-shelled guardian safeguarding beneficiary household data accuracy.",
        svg: (acc = "none") => `
          <svg viewBox="0 0 160 160" width="100%" height="100%" aria-label="Golemox Monster">
            <ellipse cx="80" cy="145" rx="42" ry="8" fill="rgba(108,92,231,0.22)"/>
            <!-- Crystal Shell -->
            <path d="M36 108 C36 62 124 62 124 108 Z" fill="#6C5CE7" stroke="#4834D4" stroke-width="3"/>
            <polygon points="80,50 70,68 90,68" fill="#00CEC9"/>
            <polygon points="56,62 48,78 66,78" fill="#A29BFE"/>
            <polygon points="104,62 94,78 112,78" fill="#A29BFE"/>
            <!-- Feet -->
            <rect x="46" y="122" width="22" height="16" rx="8" fill="#00B894"/>
            <rect x="92" y="122" width="22" height="16" rx="8" fill="#00B894"/>
            <!-- Body & Head -->
            <rect x="44" y="96" width="72" height="30" rx="14" fill="#55EFC4" stroke="#00B894" stroke-width="2.5"/>
            <circle cx="80" cy="84" r="24" fill="#55EFC4" stroke="#00B894" stroke-width="2.5"/>
            <g class="monster-eyes">
              <circle cx="70" cy="80" r="5.5" fill="#1E1B4B"/>
              <circle cx="71" cy="78" r="2" fill="#FFF"/>
              <circle cx="90" cy="80" r="5.5" fill="#1E1B4B"/>
              <circle cx="91" cy="78" r="2" fill="#FFF"/>
            </g>
            <path d="M74 91 L86 91" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round"/>
            ${renderAccessorySVG(acc, 56)}
          </svg>`
      },
      ignisaur: {
        id: "ignisaur",
        name: "Ignisaur",
        type: "Rock-Metal Fire Dragon",
        desc_id: "Naga rock-metal legendaris bersemangat membara untuk menembus target 50% Kecamatan Jatisampurna!",
        desc_en: "A legendary rock-metal dragon blazing with energy to smash Jatisampurna's 50% target!",
        svg: (acc = "none") => `
          <svg viewBox="0 0 160 160" width="100%" height="100%" aria-label="Ignisaur Rock Dragon">
            <defs>
              <linearGradient id="rockGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FF5252"/>
                <stop offset="100%" stop-color="#B33939"/>
              </linearGradient>
            </defs>
            <ellipse cx="80" cy="146" rx="40" ry="8" fill="rgba(255,82,82,0.28)"/>
            <!-- Flame Tail -->
            <path class="monster-flame-tail" d="M110 116 Q146 110 138 78 Q128 92 122 82 Q114 98 106 106 Z" fill="#FF9F43" stroke="#FF5252" stroke-width="2"/>
            <!-- Rock Wings -->
            <polygon points="46,84 16,56 32,96" fill="#2C2C54" stroke="#FF5252" stroke-width="2"/>
            <polygon points="114,84 144,56 128,96" fill="#2C2C54" stroke="#FF5252" stroke-width="2"/>
            <!-- Horns -->
            <polygon points="56,46 42,20 68,40" fill="#FECA57" stroke="#E1B12C" stroke-width="2"/>
            <polygon points="104,46 118,20 92,40" fill="#FECA57" stroke="#E1B12C" stroke-width="2"/>
            <!-- Legs -->
            <rect x="52" y="120" width="20" height="18" rx="7" fill="#842029"/>
            <rect x="88" y="120" width="20" height="18" rx="7" fill="#842029"/>
            <!-- Arms -->
            <g class="monster-arm-left"><polygon points="46,88 26,98 42,108" fill="#FF5252"/></g>
            <g class="monster-arm-right"><polygon points="114,88 134,98 118,108" fill="#FF5252"/></g>
            <!-- Armored Body & Head -->
            <rect x="46" y="42" width="68" height="84" rx="28" fill="url(#rockGrad)" stroke="#2C2C54" stroke-width="3"/>
            <ellipse cx="80" cy="102" rx="21" ry="20" fill="#FECA57"/>
            <!-- Rock Star Visor Eyes -->
            <g class="monster-eyes">
              <polygon points="54,62 76,68 56,74" fill="#00CEC9"/>
              <polygon points="106,62 84,68 104,74" fill="#00CEC9"/>
            </g>
            <path d="M68 82 L75 78 L80 83 L85 78 L92 82" fill="none" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/>
            ${renderAccessorySVG(acc, 38)}
          </svg>`
      }
    };

    function renderAccessorySVG(acc, topY) {
      if (acc === "cap") {
        return `<g transform="translate(0, ${topY - 40})">
          <path d="M54 44 Q80 26 106 44 Z" fill="#0984E3" stroke="#FFF" stroke-width="2"/>
          <rect x="52" y="42" width="66" height="6" rx="3" fill="#00CEC9"/>
        </g>`;
      }
      if (acc === "star") {
        return `<g transform="translate(0, ${topY - 40})">
          <polygon points="62,64 66,72 74,72 68,78 70,86 62,81 54,86 56,78 50,72 58,72" fill="#FECA57" opacity="0.88"/>
          <polygon points="98,64 102,72 110,72 104,78 106,86 98,81 90,86 92,78 86,72 94,72" fill="#FECA57" opacity="0.88"/>
        </g>`;
      }
      if (acc === "crown") {
        return `<g transform="translate(0, ${topY - 44})">
          <polygon points="60,44 64,28 74,38 80,24 86,38 96,28 100,44" fill="#FECA57" stroke="#E1B12C" stroke-width="2"/>
        </g>`;
      }
      return "";
    }

    /* ==========================================================================
       3. INDEXEDDB NATIVE WRAPPER (PerlinsosJatisampurnaDB)
       ========================================================================== */
    const DB_NAME = "PerlinsosJatisampurnaDB";
    const DB_VERSION = 1;
    let dbInstance = null;

    function openDatabase() {
      return new Promise((resolve, reject) => {
        if (dbInstance) return resolve(dbInstance);
        const req = indexedDB.open(DB_NAME, DB_VERSION);

        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("capaian_agen")) {
            db.createObjectStore("capaian_agen", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("berita_wilayah")) {
            db.createObjectStore("berita_wilayah", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("kalender_kegiatan")) {
            db.createObjectStore("kalender_kegiatan", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("user_profile")) {
            db.createObjectStore("user_profile", { keyPath: "id" });
          }
        };

        req.onsuccess = (e) => {
          dbInstance = e.target.result;
          resolve(dbInstance);
        };
        req.onerror = (e) => reject(e.target.error);
      });
    }

    async function dbGetAll(storeName) {
      const db = await openDatabase();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const req = tx.objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    }

    async function dbGet(storeName, key) {
      const db = await openDatabase();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const req = tx.objectStore(storeName).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function dbPut(storeName, item) {
      if (storeName === "user_profile" && window.onProfileSaved) setTimeout(() => window.onProfileSaved(item), 0);
      const db = await openDatabase();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        const req = tx.objectStore(storeName).put(item);
        req.onsuccess = () => resolve(item);
        req.onerror = () => reject(req.error);
      });
    }

    async function dbDelete(storeName, key) {
      const db = await openDatabase();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        const req = tx.objectStore(storeName).delete(key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    }

    /* ==========================================================================
       4. SEED DATA INITIALIZATION
       ========================================================================== */
    async function seedInitialData() {
      // 1. User Profile
      let profile = await dbGet("user_profile", "current");
      if (!profile) {
        profile = {
          id: "current",
          nama_petugas: "Petugas Jatisampurna",
          kelurahan_default: "Jatisampurna",
          selected_monster: "puffi",
          monster_nickname: "Puffi",
          aura: "aura-pink",
          accessory: "none",
          total_xp: 120,
          level: 2,
          theme: "light",
          lang: "id",
          sound: true
        };
        await dbPut("user_profile", profile);
      }

      // 2. Seed News (4 Bilingual Articles)
      const existingNews = await dbGetAll("berita_wilayah");
      if (existingNews.length === 0) {
        const initialNews = [
          {
            id: "news-1",
            judul_id: "Instruksi Wali Kota Bekasi No. 100/135/SETDA.Tapem: Target 50% Digitalisasi Perlinsos Akhir Desember 2026",
            judul_en: "Bekasi Mayor Instruction No. 100/135/SETDA.Tapem: 50% Perlinsos Digitalization Target by End of Dec 2026",
            ringkasan_id: "Pemerintah Kota Bekasi menginstruksikan seluruh Camat dan Lurah menggerakkan Pamor, RW/RT, PKK, Dasawisma, dan Karang Taruna mencapai minimal 50% cakupan KK.",
            ringkasan_en: "Bekasi City Government instructs all Sub-District and Village Heads to mobilize Pamor, RW/RT, PKK, Dasawisma, and Karang Taruna to reach at least 50% HH coverage.",
            konten_id: "Menindaklanjuti Instruksi Wali Kota Bekasi Nomor: 100/135/SETDA.Tapem tentang Percepatan Digitalisasi Perlindungan Sosial (Perlinsos), seluruh jajaran Kecamatan Jatisampurna bersama 5 Kelurahan (Jatisampurna, Jatirangga, Jatikarya, Jatiraden, dan Jatiranggon) melaksanakan pendataan aktif berbasis aplikasi.\n\nTarget strategis yang ditetapkan adalah minimal 50% dari total 39.348 Kepala Keluarga (atau 19.674 KK) telah terdaftar dan terverifikasi pada akhir Desember 2026.",
            konten_en: "Following Bekasi Mayor Instruction No. 100/135/SETDA.Tapem on Accelerating Social Protection (Perlinsos) Digitalization, Kecamatan Jatisampurna across all 5 sub-districts is executing active app-based household registration.\n\nThe strategic milestone requires at least 50% of the total 39,348 households (19,674 HH) to be verified by the end of December 2026.",
            kategori: "Instruksi Wali Kota",
            tanggal: "2026-11-21",
            is_read: false,
            has_reminder: false,
            reminder_time: "",
            komentar: [
              { author: "Admin Kecamatan", text: "Mari seluruh agen Pamor & RW laporkan capaian harian melalui menu Arena!", time: "2026-11-21 08:30" }
            ]
          },
          {
            id: "news-2",
            judul_id: "Jatisampurna Raih Peringkat 2 Capaian Perlinsos se-Kota Bekasi (32,14% / 12.646 KK)",
            judul_en: "Jatisampurna Ranks #2 Across Bekasi City in Perlinsos Coverage (32.14% / 12,646 HH)",
            ringkasan_id: "Berdasarkan rekapitulasi 21 November 2026, Kecamatan Jatisampurna menempati posisi runner-up se-Kota Bekasi tepat di bawah Kecamatan Bantargebang.",
            ringkasan_en: "Based on the November 21, 2026 recapitulation, Jatisampurna stands as runner-up across Bekasi City right behind Bantargebang.",
            konten_id: "Kerja keras 519 agen aktif dari total 1.255 agen terdaftar di Kecamatan Jatisampurna membuahkan hasil membanggakan. Hingga 21 November 2026, tercatat 12.646 KK dari 39.348 KK (32,14%) telah berhasil didaftarkan.\n\nCapaian ini menempatkan Kecamatan Jatisampurna di Peringkat 2 se-Kota Bekasi setelah Bantargebang. Diperlukan tambahan 7.028 KK lagi untuk menembus ambang batas 50%.",
            konten_en: "The dedication of 519 active agents out of 1,255 registered agents in Jatisampurna has yielded strong results. As of November 21, 2026, 12,646 of 39,348 households (32.14%) have been registered.\n\nThis places Jatisampurna #2 citywide after Bantargebang, needing 7,028 more households to pass the 50% threshold.",
            kategori: "Capaian Wilayah",
            tanggal: "2026-11-22",
            is_read: false,
            has_reminder: false,
            reminder_time: "",
            komentar: []
          },
          {
            id: "news-3",
            judul_id: "Panduan Verifikasi BPNT & PKH via Portal Perlinsos oleh Satgas RW (Pamor, PKK, Karang Taruna)",
            judul_en: "BPNT & PKH Verification Guide via Perlinsos Portal for RW Task Force",
            ringkasan_id: "Langkah teknis penginputan NIK/KK, validasi foto rumah, dan unggah eviden dashboard aplikasi oleh agen lapangan.",
            ringkasan_en: "Technical steps for NIK/KK input, household photo validation, and uploading app dashboard evidence by field agents.",
            konten_id: "Agar setiap input KK valid dan tidak tertolak sistem, agen Satgas RW (Pamor, Pengurus RW/RT, Kader PKK, Kader Dasawisma, dan Karang Taruna) wajib memastikan:\n1. Kesesuaian nomor KK dan NIK dengan KTP elektronik warga.\n2. Pengambilan foto eviden yang jelas.\n3. Mengunggah screenshot ringkasan capaian dashboard pada formulir Arena Perlinsos Quest.",
            konten_en: "To ensure valid household entries, RW Task Force agents (Pamor, RW/RT, PKK, Dasawisma, and Karang Taruna) should verify:\n1. Exact match of KK and NIK numbers with electronic ID cards.\n2. Clear evidence photos.\n3. Uploading dashboard progress screenshots in the Perlinsos Quest Arena form.",
            kategori: "Panduan Teknis",
            tanggal: "2026-11-23",
            is_read: false,
            has_reminder: false,
            reminder_time: "",
            komentar: []
          },
          {
            id: "news-4",
            judul_id: "Kelurahan Jatirangga Pimpin Capaian Tertinggi di Jatisampurna dengan 40,84%",
            judul_en: "Jatirangga Sub-District Leads Jatisampurna Coverage at 40.84%",
            ringkasan_id: "Jatirangga mencatat 2.669 KK terdaftar dari 6.536 KK, disusul ketat oleh Kelurahan Jatiraden di posisi kedua dengan 35,27%.",
            ringkasan_en: "Jatirangga records 2,669 registered HH out of 6,536 HH, closely followed by Jatiraden in second place at 35.27%.",
            konten_id: "Rincian capaian 5 Kelurahan di Kecamatan Jatisampurna:\n• Jatirangga: 2.669 / 6.536 KK (40,84%) — 79 agen aktif.\n• Jatiraden: 2.565 / 7.272 KK (35,27%) — 93 agen aktif.\n• Jatiranggon: 2.798 / 9.505 KK (29,44%) — 128 agen aktif.\n• Jatisampurna: 3.086 / 10.495 KK (29,40%) — 176 agen aktif.\n• Jatikarya: 1.528 / 5.540 KK (27,58%) — 43 agen aktif.",
            konten_en: "Breakdown across all 5 sub-districts in Jatisampurna:\n• Jatirangga: 2,669 / 6,536 HH (40.84%) — 79 active agents.\n• Jatiraden: 2,565 / 7,272 HH (35.27%) — 93 active agents.\n• Jatiranggon: 2,798 / 9,505 HH (29.44%) — 128 active agents.\n• Jatisampurna: 3,086 / 10,495 HH (29.40%) — 176 active agents.\n• Jatikarya: 1,528 / 5,540 HH (27.58%) — 43 active agents.",
            kategori: "Capaian Wilayah",
            tanggal: "2026-11-24",
            is_read: false,
            has_reminder: false,
            reminder_time: "",
            komentar: []
          }
        ];
        for (const item of initialNews) {
          await dbPut("berita_wilayah", item);
        }
      }

      // 3. Seed Sample Agents (if empty)
      const existingAgents = await dbGetAll("capaian_agen");
      if (false) { // data contoh dinonaktifkan: ranking hanya berisi inputan nyata
        const sampleAgents = [
          {
            id: "ag-1",
            kelurahan: "Jatirangga",
            nama: "Hendra Wijaya (RW 04)",
            unsur: "Pamor",
            jumlah_kk: 64,
            eviden_base64: "",
            waktu: "2026-11-25 09:15",
            monster_id: "ignisaur",
            xp_earned: 150
          },
          {
            id: "ag-2",
            kelurahan: "Jatisampurna",
            nama: "Siti Nurhaliza (PKK RW 02)",
            unsur: "Kader PKK",
            jumlah_kk: 52,
            eviden_base64: "",
            waktu: "2026-11-25 10:20",
            monster_id: "puffi",
            xp_earned: 120
          },
          {
            id: "ag-3",
            kelurahan: "Jatiraden",
            nama: "Rizky Pratama",
            unsur: "Karang Taruna",
            jumlah_kk: 45,
            eviden_base64: "",
            waktu: "2026-11-25 11:05",
            monster_id: "voltfox",
            xp_earned: 100
          }
        ];
        for (const ag of sampleAgents) {
          await dbPut("capaian_agen", ag);
        }
      }

      // 4. Seed Sample Calendar Note (if empty)
      const existingCal = await dbGetAll("kalender_kegiatan");
      if (existingCal.length === 0) {
        await dbPut("kalender_kegiatan", {
          id: "cal-init-1",
          tanggal: "2026-11-25",
          judul: "Rapat Evaluasi Percepatan Perlinsos Kecamatan",
          catatan: "Koordinasi target 50% KK bersama 5 Kelurahan dan unsur Pamor/RW.",
          kelurahan: "Kecamatan Jatisampurna",
          tipe: "field_note",
          berita_id: ""
        });
      }
    }

    /* ==========================================================================
       5. GLOBAL STATE & AUDIO SYNTHESIZER (WEB AUDIO API)
       ========================================================================== */
    let state = {
      profile: null,
      agents: [],
      news: [],
      calendarEvents: [],
      activeTab: "arena",
      currentNewsId: null,
      calYear: new Date().getFullYear(),
      calMonth: new Date().getMonth(),
      selectedDate: new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10),
      pendingEvidenBase64: ""
    };

    function playTone(type = "pop") {
      if (!state.profile || !state.profile.sound) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const now = ctx.currentTime;
        if (type === "success") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.1);
          osc.frequency.setValueAtTime(783.99, now + 0.2);
          gain.gain.setValueAtTime(0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
          osc.start(now);
          osc.stop(now + 0.45);
        } else if (type === "alarm") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.setValueAtTime(1046.5, now + 0.15);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
          osc.start(now);
          osc.stop(now + 0.5);
        } else {
          osc.type = "sine";
          osc.frequency.setValueAtTime(600, now);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.start(now);
          osc.stop(now + 0.12);
        }
      } catch (e) {}
    }

    function showToast(msg, icon = "✨") {
      const box = document.getElementById("toastContainer");
      const el = document.createElement("div");
      el.className = "toast";
      el.innerHTML = `<span style="font-size:1.25rem;">${icon}</span><span>${msg}</span>`;
      box.appendChild(el);
      setTimeout(() => {
        el.style.opacity = "0";
        el.style.transform = "translateX(20px)";
        setTimeout(() => el.remove(), 300);
      }, 3600);
    }

    async function addXP(points) {
      state.profile.total_xp = (state.profile.total_xp || 0) + points;
      state.profile.level = Math.floor(state.profile.total_xp / 100) + 1;
      await dbPut("user_profile", state.profile);
      renderCompanionUI();
    }

    /* ==========================================================================
       6. IMAGE COMPRESSION VIA HTML5 CANVAS
       ========================================================================== */
    function compressImageToBase64(file, maxWidth = 720, quality = 0.72) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            let w = img.width;
            let h = img.height;
            if (w > maxWidth) {
              h = Math.round((h * maxWidth) / w);
              w = maxWidth;
            }
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL("image/jpeg", quality));
          };
          img.onerror = reject;
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    /* ==========================================================================
       7. RENDERING FUNCTIONS (ARENA, KELURAHAN, LEADERBOARD, NEWS, CALENDAR)
       ========================================================================== */
    function formatNum(n) {
      return Number(n).toLocaleString("id-ID");
    }

    function applyThemeAndLang() {
      const { theme, lang, sound } = state.profile;
      document.documentElement.setAttribute("data-theme", theme || "light");
      document.documentElement.setAttribute("lang", lang || "id");
      document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
      document.getElementById("langLabel").textContent = (lang || "id").toUpperCase();
      document.getElementById("soundIcon").textContent = sound ? "🔊" : "🔇";
      syncBgm(!!sound);

      const dict = I18N[lang || "id"];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
      });
    }

    function renderCompanionUI() {
      const p = state.profile;
      const m = MONSTERS[p.selected_monster] || MONSTERS.puffi;
      const svgHTML = m.svg(p.accessory || "none");

      document.getElementById("companionLevelBadge").textContent = `LV. ${p.level} • ${p.total_xp} XP`;
      document.getElementById("companionAura").className = `monster-arena-bg ${p.aura || "aura-pink"}`;
      document.getElementById("companionSvgBox").innerHTML = svgHTML;
      document.getElementById("companionNameDisplay").textContent = `${p.monster_nickname || m.name} (${m.name})`;
      document.getElementById("companionRoleDisplay").textContent = `${p.nama_petugas} • Kel. ${p.kelurahan_default}`;

      // Studio tab sync
      document.getElementById("studioLevelTag").textContent = `LEVEL ${p.level} • ${p.total_xp} XP`;
      document.getElementById("studioAuraBg").className = `monster-arena-bg ${p.aura || "aura-pink"}`;
      document.getElementById("studioMonsterSvg").innerHTML = svgHTML;
      document.getElementById("studioMonsterTitle").textContent = `${p.monster_nickname || m.name} — ${m.type}`;
      document.getElementById("studioMonsterDesc").textContent = p.lang === "en" ? m.desc_en : m.desc_id;
    }

    function renderArenaStatsAndLeaderboard() {
      // Calculate additional KK per kelurahan from IndexedDB agents
      const extraByKel = {
        Jatirangga: 0,
        Jatiraden: 0,
        Jatiranggon: 0,
        Jatisampurna: 0,
        Jatikarya: 0
      };
      // Data TERAKHIR tiap agen; tambahan kelurahan = peningkatan sejak input pertama agen (bukan penjumlahan semua unggahan)
      const latestAgents = agentLatest();
      latestAgents.forEach((a) => {
        if (extraByKel[a.kelurahan] !== undefined) {
          extraByKel[a.kelurahan] += a.inc;
        }
      });

      let grandRegistered = 0;
      let grandBase = 0;
      let grandTotalKK = 0;

      const computedKels = BASELINE_KELURAHAN.map((k) => {
        const extra = extraByKel[k.name] || 0;
        const reg = k.baseKK + extra;
        const pct = (k.baseKK / k.totalKK) * 100;      // data resmi 5 Des
        const estPct = (reg / k.totalKK) * 100;        // estimasi + inputan agen
        grandRegistered += reg;
        grandBase += k.baseKK;
        grandTotalKK += k.totalKK;
        return { ...k, reg, extra, pct, estPct };
      }).sort((a, b) => b.pct - a.pct);


      renderKelTickers(computedKels, latestAgents);

      renderAgentTicker(latestAgents);
      renderWeeklyRecap(latestAgents);
      maybeCelebrate(latestAgents, computedKels);

      // Update Hero Progress
      const totalPct = (grandBase / grandTotalKK) * 100;
      const target50KK = Math.ceil(grandTotalKK * 0.5); // 19.674 KK
      const diff50 = Math.max(0, target50KK - grandBase);

      document.getElementById("heroTotalKK").textContent = formatNum(grandBase);
      document.getElementById("heroPercent").textContent = `${totalPct.toFixed(2).replace(".", ",")}%`;
      document.getElementById("heroProgressBar").style.width = `${Math.min(100, totalPct)}%`;
      document.getElementById("heroRemainingText").textContent =
        diff50 > 0
          ? (state.profile.lang === "en"
              ? `${formatNum(diff50)} HH left to reach 50%`
              : `Kurang ${formatNum(diff50)} KK menuju 50%`)
          : "🎉 TARGET 50% TERCAPAI!";
      document.getElementById("heroRemainingText").textContent += ` · ✍️ +${formatNum(grandRegistered - grandBase)} KK dari inputan agen`;

      // Filter & Sort Agents Automatically
      const filterKel = document.getElementById("filterLeaderboardKel").value;
      const query = document.getElementById("searchAgentInput").value.trim().toLowerCase();

      const sortedAgents = [...latestAgents]
        .filter((a) => (filterKel === "ALL" ? true : a.kelurahan === filterKel))
        .filter((a) => !query || a.nama.toLowerCase().includes(query) || a.unsur.toLowerCase().includes(query))
        .sort(rankCmp);
      window.__rankRows = sortedAgents;
      if (window.raceUpdate) window.raceUpdate();

      // Render Top 3 Podium
      const podium = document.getElementById("podiumContainer");
      podium.innerHTML = "";
      if (sortedAgents.length > 0) {
        const order = [1, 0, 2]; // 2nd, 1st, 3rd visual layout
        order.forEach((rankIdx) => {
          const ag = sortedAgents[rankIdx];
          if (!ag) {
            podium.innerHTML += `<div></div>`;
            return;
          }
          const m = MONSTERS[ag.monster_id] || MONSTERS.puffi;
          const medal = rankIdx === 0 ? "🥇 #1" : rankIdx === 1 ? "🥈 #2" : "🥉 #3";
          const crownBg = rankIdx === 0 ? "#FECA57" : rankIdx === 1 ? "#D6D2FF" : "#FFBE76";
          podium.innerHTML += `
            <div class="podium-item podium-${rankIdx + 1}">
              <span class="rank-crown" style="background:${crownBg};">${medal}</span>
              <div style="width:66px; height:66px; margin:2px auto;">${m.svg("none")}</div>
              <div style="font-weight:800; font-size:0.82rem; line-height:1.2; margin-top:4px;"><button type="button" class="agent-name-link" style="text-align:center;" onclick="openAgentHistory('${encArg(ag.kelurahan)}','${encArg(ag.nama)}')" title="Klik untuk melihat riwayat capaian (${ag.n || 1} catatan)">${escapeHTML(ag.nama)}</button></div>
              <div style="font-size:0.7rem; color:var(--text-muted);">${ag.kelurahan}</div>
              <div class="font-display" style="font-size:1.05rem; font-weight:700; color:var(--primary); margin-top:4px;">
                ${formatNum(ag.jumlah_kk)} KK
              </div>
            </div>
          `;
        });
      }

      // Render Full List
      const listEl = document.getElementById("agentLeaderboardList");
      listEl.innerHTML = "";
      if (sortedAgents.length === 0) {
        listEl.innerHTML = `<div class="clay-card-sm" style="text-align:center; color:var(--text-muted);">Belum ada data capaian agen pada filter ini.</div>`;
        return;
      }

      sortedAgents.forEach((ag, index) => {
        const m = MONSTERS[ag.monster_id] || MONSTERS.puffi;
        const row = document.createElement("div");
        row.className = "agent-row";
        row.innerHTML = `
          <div style="display:flex; align-items:center; gap:12px;">
            <div class="font-display" style="min-width:32px; height:32px; padding:0 8px; font-size:0.85rem; border-radius:10px; background:var(--primary); color:#fff; display:grid; place-items:center; font-weight:700; flex-shrink:0;">
              #${index + 1}
            </div>
            <div style="width:46px; height:46px; flex-shrink:0;">${m.svg("none")}</div>
            <div>
              <div style="font-weight:800; font-size:0.94rem;"><button type="button" class="agent-name-link" onclick="openAgentHistory('${encArg(ag.kelurahan)}','${encArg(ag.nama)}')" title="Klik untuk melihat riwayat capaian (${ag.n || 1} catatan)">${escapeHTML(ag.nama)}</button> ${ag.akun ? `<span class="badge-tag" style="background:rgba(108,92,231,0.12); color:var(--primary);" title="Akun Pesaner penginput">@${escapeHTML(ag.akun)}</span>` : ""}</div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:3px;">
                <span class="badge-tag">📍 ${ag.kelurahan}</span>
                <span class="badge-tag" style="background:rgba(0,206,201,0.14); color:var(--secondary);">${escapeHTML(ag.unsur)}</span>
              </div>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:8px; margin-left:auto;">
            <div style="text-align:right; margin-right:6px;">
              <div class="font-display" style="font-size:1.15rem; font-weight:700; color:var(--primary);">${formatNum(ag.jumlah_kk)} KK</div>
              <div style="font-size:0.68rem; color:var(--text-muted);">${ag.waktu}</div>
              ${deltaBadge(ag.delta)}
            </div>
            ${(ag.eviden_base64 || ag.eviden_id) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="viewEviden('${ag.id}')" title="Lihat Eviden">📸</button>` : ""}
            ${rowActions(ag, index)}
            
          </div>
        `;
        listEl.appendChild(row);
      });
    }

    function renderNewsList() {
      return; // portal berita dinonaktifkan, diganti Laporan Kegiatan
      const lang = state.profile.lang || "id";
      const search = document.getElementById("newsSearchInput").value.trim().toLowerCase();
      const cat = document.getElementById("newsCategoryFilter").value;

      const unreadCount = state.news.filter((n) => !n.is_read).length;
      document.getElementById("unreadNewsBadge").textContent = unreadCount;

      const filtered = state.news.filter((n) => {
        const title = lang === "en" ? n.judul_en : n.judul_id;
        const body = lang === "en" ? n.konten_en : n.konten_id;
        const matchSearch = !search || title.toLowerCase().includes(search) || body.toLowerCase().includes(search);
        const matchCat =
          cat === "ALL" ? true : cat === "UNREAD" ? !n.is_read : n.kategori === cat;
        return matchSearch && matchCat;
      });

      const grid = document.getElementById("newsListGrid");
      grid.innerHTML = "";

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="clay-card" style="grid-column:1/-1; text-align:center; color:var(--text-muted);">Tidak ditemukan berita yang sesuai filter.</div>`;
        return;
      }

      filtered.forEach((n) => {
        const title = lang === "en" ? n.judul_en : n.judul_id;
        const summary = lang === "en" ? n.ringkasan_en : n.ringkasan_id;
        const card = document.createElement("article");
        card.className = "clay-card news-card";
        card.innerHTML = `
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
              <span class="badge-tag">${escapeHTML(n.kategori)}</span>
              <div style="display:flex; gap:6px; align-items:center;">
                ${n.has_reminder ? `<span class="badge-tag" style="background:rgba(255,159,67,0.2); color:var(--accent-orange);">⏰ Reminder</span>` : ""}
                <span class="badge-tag ${n.is_read ? "status-read" : "status-unread"}">
                  ${n.is_read ? (lang === "en" ? "✓ Read" : "✓ Sudah Dibaca") : (lang === "en" ? "● Unread" : "● Belum Dibaca")}
                </span>
              </div>
            </div>
            <h3 style="font-size:1.12rem; margin-bottom:8px; line-height:1.35;">${escapeHTML(title)}</h3>
            <p style="font-size:0.86rem; color:var(--text-secondary);">${escapeHTML(summary)}</p>
          </div>

          <div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:10px;">
              📅 ${n.tanggal} • 💬 ${(n.komentar || []).length} komentar
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" onclick="openNewsReader('${n.id}')">
                📖 ${lang === "en" ? "Read Full" : "Baca Lengkap"}
              </button>
              <button type="button" class="btn btn-wa btn-sm" onclick="shareNewsWA('${n.id}')">
                📲 WA
              </button>
              <button type="button" class="btn btn-orange btn-sm" onclick="openReminderModal('${n.id}')">
                ⏰ Reminder
              </button>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    function renderCalendar() {
      const monthNames = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
      ];
      document.getElementById("calMonthTitle").textContent = `${monthNames[state.calMonth]} ${state.calYear}`;

      const firstDay = new Date(state.calYear, state.calMonth, 1).getDay();
      const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();

      const grid = document.getElementById("calDaysGrid");
      grid.innerHTML = "";

      for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="cal-day empty"></div>`;
      }

      const todayStr = _ymd(new Date());
      const inputDates = new Set(allEntries().map((e) => String(e.waktu || "").slice(0, 10)).filter(Boolean));

      for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${state.calYear}-${String(state.calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const dayEvents = state.calendarEvents.filter((ev) => ev.tanggal === dateStr);
        const hasInput = inputDates.has(dateStr);
        const hasRead = dayEvents.some((e) => e.tipe === "news_read");
        const hasRem = dayEvents.some((e) => e.tipe === "reminder");
        const hasNote = dayEvents.some((e) => e.tipe === "field_note");

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cal-day ${dateStr === todayStr ? "today" : ""} ${dateStr === state.selectedDate ? "selected" : ""}`;
        btn.innerHTML = `
          <span>${d}</span>
          <div class="cal-dots">
            ${hasInput ? `<span class="dot-input" title="Ada input capaian agen"></span>` : ""}
            ${hasRead ? `<span class="dot-read"></span>` : ""}
            ${hasRem ? `<span class="dot-rem"></span>` : ""}
            ${hasNote ? `<span class="dot-note"></span>` : ""}
          </div>
        `;
        btn.onclick = () => {
          state.selectedDate = dateStr;
          renderCalendar();
        };
        grid.appendChild(btn);
      }

      // Render Selected Date Agenda List
      document.getElementById("selectedDateBadge").textContent = state.selectedDate;
      const list = document.getElementById("calEventList");
      list.innerHTML = "";

      const selectedEvents = state.calendarEvents.filter((ev) => ev.tanggal === state.selectedDate);
      if (selectedEvents.length === 0) {
        list.innerHTML = `<div class="clay-card-sm" style="text-align:center; color:var(--text-muted);">
          Belum ada catatan atau riwayat baca pada tanggal ${state.selectedDate}. Klik <strong>+ Catatan</strong> untuk menambahkan.
        </div>`;
      } else {
        selectedEvents.forEach((ev) => {
          const typeLabel =
            ev.tipe === "news_read" ? "🟢 Berita Dibaca" :
            ev.tipe === "reminder" ? "⏰ Reminder" : "📝 Catatan Lapangan";

          const item = document.createElement("div");
          item.className = "clay-card-sm";
          item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <span class="badge-tag" style="margin-bottom:4px;">${typeLabel} • ${escapeHTML(ev.kelurahan || "Jatisampurna")}</span>
                <h4 style="font-size:0.96rem;">${escapeHTML(ev.judul)}</h4>
                ${ev.pemilik ? `<div style="font-size:0.7rem;color:var(--text-muted);">👤 ${escapeHTML(ev.pemilik)}</div>` : ""}
                <p style="font-size:0.82rem; color:var(--text-secondary); margin-top:4px;">${escapeHTML(ev.catatan || "-")}</p>
              </div>
              <div style="display:flex; gap:6px; flex-shrink:0;">
                <button type="button" class="btn btn-ghost btn-sm" onclick="openEditCalEvent('${ev.id}')">✏️</button>
                <button type="button" class="btn btn-danger btn-sm" onclick="deleteCalEvent('${ev.id}')">🗑️</button>
              </div>
            </div>
          `;
          list.appendChild(item);
        });
      }

      renderCalendarAgents();
    }

    function renderCalendarAgents() {
      const dateStr = state.selectedDate;
      const listEl = document.getElementById("calAgentList");
      const dateBadge = document.getElementById("calAgentDateBadge");
      const countBadge = document.getElementById("calAgentCountBadge");
      const filterEl = document.getElementById("calAgentFilterKel");
      if (!listEl) return;

      const filterKel = filterEl ? filterEl.value : "ALL";
      const dt = new Date(dateStr + "T00:00:00");
      const fmtDate = isNaN(dt) ? dateStr : dt.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      if (dateBadge) dateBadge.textContent = fmtDate;

      const latest = agentLatest();
      const rows = [];
      let totalInputs = 0;

      latest.forEach((ag) => {
        if (filterKel !== "ALL" && ag.kelurahan !== filterKel) return;
        const hist = ag.history || [];
        const dayEntries = hist.filter((e) => String(e.waktu || "").slice(0, 10) === dateStr);
        if (!dayEntries.length) return;
        totalInputs += dayEntries.length;
        const lastDay = dayEntries[dayEntries.length - 1];
        const prevEntries = hist.filter((e) => String(e.waktu || "").slice(0, 10) < dateStr);
        const refEntry = prevEntries.length ? prevEntries[prevEntries.length - 1] : (dayEntries.length > 1 ? dayEntries[0] : null);
        const dayDelta = refEntry ? Number(lastDay.jumlah_kk) - Number(refEntry.jumlah_kk) : null;
        rows.push({
          ...lastDay,
          akun: ag.akun || lastDay.akun || "",
          dayCount: dayEntries.length,
          dayDelta
        });
      });

      rows.sort((a, b) => String(b.waktu || "").localeCompare(String(a.waktu || "")) || Number(b.jumlah_kk) - Number(a.jumlah_kk));

      if (countBadge) {
        countBadge.textContent = `${rows.length} Agen${totalInputs > rows.length ? ` • ${totalInputs} Input` : ""}`;
      }

      if (!rows.length) {
        listEl.innerHTML = `<div class="clay-card-sm" style="text-align:center; color:var(--text-muted);">
          Belum ada agen yang menginput capaian pada tanggal ${escapeHTML(dateStr)}${filterKel !== "ALL" ? ` untuk Kelurahan ${escapeHTML(filterKel)}` : ""}.
        </div>`;
        return;
      }

      listEl.innerHTML = rows.map((ag, idx) => {
        const m = MONSTERS[ag.monster_id] || MONSTERS.puffi;
        const jam = String(ag.waktu || "").slice(11, 16);
        return `
          <div class="agent-row">
            <div style="display:flex; align-items:center; gap:12px;">
              <div class="font-display" style="min-width:30px; height:30px; padding:0 7px; font-size:0.82rem; border-radius:10px; background:var(--secondary); color:#fff; display:grid; place-items:center; font-weight:700; flex-shrink:0;">
                #${idx + 1}
              </div>
              <div style="width:40px; height:40px; flex-shrink:0;">${m.svg("none")}</div>
              <div>
                <div style="font-weight:800; font-size:0.92rem;">
                  <button type="button" class="agent-name-link" onclick="openAgentHistory('${encArg(ag.kelurahan)}','${encArg(ag.nama)}')" title="Klik untuk melihat riwayat capaian">${escapeHTML(ag.nama)}</button>
                  ${ag.akun ? `<span class="badge-tag" style="background:rgba(108,92,231,0.12); color:var(--primary);">@${escapeHTML(ag.akun)}</span>` : ""}
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:3px;">
                  <span class="badge-tag">📍 ${escapeHTML(ag.kelurahan)}</span>
                  <span class="badge-tag" style="background:rgba(0,206,201,0.14); color:var(--secondary);">${escapeHTML(ag.unsur)}</span>
                  ${ag.dayCount > 1 ? `<span class="badge-tag" style="background:rgba(255,159,67,0.18); color:var(--accent-orange);">${ag.dayCount}x input</span>` : ""}
                </div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; margin-left:auto;">
              <div style="text-align:right; margin-right:4px;">
                <div class="font-display" style="font-size:1.1rem; font-weight:700; color:var(--primary);">${formatNum(ag.jumlah_kk)} KK</div>
                <div style="font-size:0.68rem; color:var(--text-muted);">🕒 ${escapeHTML(jam || ag.waktu)}</div>
                ${deltaBadge(ag.dayDelta)}
              </div>
              ${(ag.eviden_base64 || ag.eviden_id) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="viewEviden('${ag.id}')" title="Lihat Eviden">📸</button>` : ""}
            </div>
          </div>
        `;
      }).join("");
    }

    function renderMonsterStudioPicker() {
      const grid = document.getElementById("monsterPickerGrid");
      grid.innerHTML = "";
      Object.values(MONSTERS).forEach((m) => {
        const isSelected = state.profile.selected_monster === m.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "clay-card-sm";
        btn.style.cursor = "pointer";
        btn.style.textAlign = "center";
        btn.style.border = isSelected ? "2.5px solid var(--primary)" : "1px solid var(--border-soft)";
        btn.innerHTML = `
          <div style="width:74px; height:74px; margin:0 auto;">${m.svg("none")}</div>
          <div style="font-weight:800; font-size:0.86rem; margin-top:4px;">${m.name}</div>
          <div style="font-size:0.68rem; color:var(--text-muted);">${m.type}</div>
        `;
        btn.onclick = async () => {
          state.profile.selected_monster = m.id;
          state.profile.monster_nickname = m.name;
          document.getElementById("profMonsterNick").value = m.name;
          await dbPut("user_profile", state.profile);
          renderCompanionUI();
          renderMonsterStudioPicker();
          playTone("pop");
        };
        grid.appendChild(btn);
      });

      // Sync profile inputs
      document.getElementById("profOfficerName").value = state.profile.nama_petugas || "";
      document.getElementById("profMonsterNick").value = state.profile.monster_nickname || "";
      document.getElementById("profKelurahan").value = state.profile.kelurahan_default || "Jatisampurna";
      document.getElementById("profAura").value = state.profile.aura || "aura-pink";
      document.getElementById("profAccessory").value = state.profile.accessory || "none";
    }

    /* ==========================================================================
       8. INTERACTIVE ACTIONS: AGENTS CRUD, CSV, WA SHARE, PDF PRINT
       ========================================================================== */
    document.getElementById("agentEviden").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const compressed = await compressImageToBase64(file);
        state.pendingEvidenBase64 = compressed;
        document.getElementById("evidenPreviewImg").src = compressed;
        document.getElementById("evidenPreviewBox").classList.remove("hidden");
        showToast("Screenshot berhasil dikompres!", "📸");
      } catch (err) {
        showToast("Gagal memproses gambar", "⚠️");
      }
    });

    document.getElementById("agentForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("editAgentId").value;
      const kelurahan = document.getElementById("agentKelurahan").value;
      const nama = document.getElementById("agentName").value.trim();
      let unsur = document.getElementById("agentUnsur").value;
      if (unsur === "__lain__") unsur = document.getElementById("agentUnsurManual").value.replace(/\s+/g, " ").trim().slice(0, 40);
      const jumlah_kk = parseInt(document.getElementById("agentKK").value, 10);
      const monster_id = document.getElementById("agentMonster").value;

      if (!nama || isNaN(jumlah_kk) || jumlah_kk <= 0 || unsur.length < 2) { showToast("Lengkapi nama, unsur (min. 2 huruf), dan jumlah KK", "⚠️"); return; }
      addUnsurOption(unsur);
      if (Date.now() - (window.__ls || 0) < 1500) return; // cegah klik ganda
      window.__ls = Date.now();
      if (!session) { // TAMU: simpan ke server, langsung tampil di ranking
        if (editId) return;
        const sb = document.getElementById("btnSubmitAgent");
        sb.disabled = true;
        try {
          const entry = { cid: "g" + Date.now() + Math.random().toString(36).slice(2, 6), kelurahan, nama, unsur, jumlah_kk, waktu: localNow(), monster_id: "puffi" };
          const rg = await api("guest", { entry, foto: state.pendingEvidenBase64 ? state.pendingEvidenBase64.split(",")[1] : "" });
          if (!rg.success) throw new Error(rg.message);
          state.remote.push({ sid: rg.id || entry.cid, kelurahan, nama, unsur, jumlah_kk, waktu: entry.waktu, monster_id: "puffi", eviden_id: "", akun: "" });
          renderArenaStatsAndLeaderboard();
          showToast(`Capaian ${nama} (${jumlah_kk} KK) tersimpan & tampil di peringkat`, "✅");
          resetAgentForm();
          loadRemote();
        } catch (err) { showToast("Gagal menyimpan: " + err.message, "⚠️"); }
        sb.disabled = false;
        return;
      }

      const nowStr = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16).replace("T", " ");
      let existingEviden = "";
      if (editId) {
        const old = state.agents.find((x) => x.id === editId);
        if (old) existingEviden = old.eviden_base64 || "";
      }

      const record = {
        id: editId || `ag-${Date.now()}`,
        kelurahan,
        nama,
        unsur,
        jumlah_kk,
        eviden_base64: state.pendingEvidenBase64 || existingEviden,
        waktu: nowStr,
        monster_id,
        xp_earned: 50
      };

      const oldRec = editId ? state.agents.find((x) => x.id === editId) : null;
      record.owner = session.username;
      if (oldRec) {
        record.eviden_id = oldRec.eviden_id || "";
        if (state.pendingEvidenBase64) record.eviden_id = "";
        if (oldRec.sid) { record.sid = oldRec.sid; record.synced = false; }
      }
      const prevAg = agentLatest().find((x) => norm(x.kelurahan) === norm(kelurahan) && norm(x.nama) === norm(nama));

      await dbPut("capaian_agen", record);
      state.agents = await dbGetAll("capaian_agen");
      syncPending().then(loadRemote).catch(() => {});

      if (!editId) {
        await addXP(50);
        playTone("success");
        const box = document.getElementById("companionSvgBox");
        box.classList.remove("celebrate");
        void box.offsetWidth;
        box.classList.add("celebrate");
        showToast(prevAg ? `${nama}: ${jumlah_kk} KK (${jumlah_kk - prevAg.jumlah_kk >= 0 ? "+" : ""}${jumlah_kk - prevAg.jumlah_kk} dari input sebelumnya) +50 XP` : `Capaian pertama ${nama}: ${jumlah_kk} KK! +50 XP`, "🎉");
      } else {
        showToast("Data capaian agen diperbarui!", "✅");
      }

      resetAgentForm();
      document.getElementById("agentKelurahan").value = kelurahan;
      document.getElementById("agentName").value = nama;
      document.getElementById("agentUnsur").value = unsur;
      document.getElementById("agentMonster").value = monster_id;
      renderArenaStatsAndLeaderboard();
    });

    function resetAgentForm() {
      document.getElementById("agentForm").reset();
      document.getElementById("editAgentId").value = "";
      document.getElementById("btnCancelEditAgent").classList.add("hidden");
      document.getElementById("btnSubmitAgentText").textContent = I18N[state.profile.lang].btn_submit_agent;
      state.pendingEvidenBase64 = "";
      document.getElementById("evidenPreviewBox").classList.add("hidden");
      if (typeof prefillAgent === "function") setTimeout(prefillAgent, 0);
    }

    document.getElementById("btnCancelEditAgent").addEventListener("click", resetAgentForm);

    window.editAgent = function (id) {
      if (!session) return;
      const ag = state.agents.find((a) => a.id === id);
      if (!ag) return;
      document.getElementById("editAgentId").value = ag.id;
      document.getElementById("agentKelurahan").value = ag.kelurahan;
      document.getElementById("agentName").value = ag.nama;
      addUnsurOption(ag.unsur);
      document.getElementById("agentUnsur").value = ag.unsur;
      document.getElementById("agentKK").value = ag.jumlah_kk;
      document.getElementById("agentMonster").value = ag.monster_id || "puffi";
      document.getElementById("btnCancelEditAgent").classList.remove("hidden");
      document.getElementById("btnSubmitAgentText").textContent = "💾 Update Data Capaian";
      if (ag.eviden_base64) {
        document.getElementById("evidenPreviewImg").src = ag.eviden_base64;
        document.getElementById("evidenPreviewBox").classList.remove("hidden");
      }
      document.getElementById("agentForm").scrollIntoView({ behavior: "smooth" });
    };

    window.deleteAgent = async function (id) {
      if (!session) return;
      const ag0 = state.agents.find((a) => a.id === id);
      let stale = false; // server menjawab "tidak ditemukan" -> salinan lokal ini yatim, jangan dibiarkan menyangkut
      if (ag0 && ag0.sid) {
        try {
          const r = await api("delete", { id: ag0.sid });
          if (!r.success) {
            if (/tidak ditemukan|not found/i.test(String(r.message || ""))) stale = true;
            else { showToast(r.message, "⚠️"); return; }
          }
        } catch (e) { showToast("Gagal menghapus di server", "⚠️"); return; }
      }
      await dbDelete("capaian_agen", id);
      state.agents = await dbGetAll("capaian_agen");
      if (stale) {
        await loadRemote(); // muat ulang data server untuk memastikan kondisi sebenarnya
        if (state.remote.some((x) => x.sid === ag0.sid)) {
          showToast("Salinan di perangkat dihapus. Data ini tercatat sebagai data tamu di server dan hanya bisa dihapus admin.", "ℹ️");
        } else {
          showToast("Data sudah tidak ada di server, salinan lama dibersihkan", "🧹");
        }
      } else {
        showToast("Data agen dihapus", "🗑️");
      }
      renderArenaStatsAndLeaderboard();
    };

    window.viewEviden = function (id) {
      const ag = allEntries().find((a) => a.id === id);
      if (!ag || !(ag.eviden_base64 || ag.eviden_id)) return;
      document.getElementById("evidenModalTitle").textContent = `📸 Eviden: ${ag.nama}`;
      document.getElementById("evidenModalImg").src = ag.eviden_base64 || ("https://drive.google.com/thumbnail?id=" + ag.eviden_id + "&sz=w1000");
      document.getElementById("evidenModalMeta").textContent = `Kelurahan ${ag.kelurahan} • Unsur ${ag.unsur} • ${ag.jumlah_kk} KK (${ag.waktu})`;
      openModal("evidenModal");
    };

    function encArg(s) {
      return encodeURIComponent(String(s || "")).replace(/'/g, "%27");
    }

    window.openAgentHistory = function (encKel, encNama) {
      const kel = decodeURIComponent(encKel || "");
      const nama = decodeURIComponent(encNama || "");
      const ag = agentLatest().find((a) => norm(a.kelurahan) === norm(kel) && norm(a.nama) === norm(nama));
      if (!ag) {
        showToast("Riwayat agen tidak ditemukan", "⚠️");
        return;
      }

      const hist = [...(ag.history || [])].sort((x, y) => String(y.waktu).localeCompare(String(x.waktu)));
      const totalDiff = hist.length > 1 ? Number(ag.jumlah_kk) - Number(ag.first_kk) : null;

      document.getElementById("historyModalTitle").textContent = `📈 Riwayat: ${ag.nama}`;
      document.getElementById("historyModalMeta").innerHTML = `
        <span class="badge-tag">📍 ${escapeHTML(ag.kelurahan)}</span>
        <span class="badge-tag" style="background:rgba(0,206,201,0.14); color:var(--secondary);">${escapeHTML(ag.unsur)}</span>
        ${ag.akun ? `<span class="badge-tag" style="background:rgba(108,92,231,0.12); color:var(--primary);">@${escapeHTML(ag.akun)}</span>` : ""}
      `;

      document.getElementById("historyModalSummary").innerHTML = `
        <div class="clay-card-sm" style="padding:11px 13px;">
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">Total KK Terakhir</div>
          <div class="font-display" style="font-size:1.25rem; font-weight:700; color:var(--primary);">${formatNum(ag.jumlah_kk)} KK</div>
        </div>
        <div class="clay-card-sm" style="padding:11px 13px;">
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">Jumlah Input</div>
          <div class="font-display" style="font-size:1.25rem; font-weight:700; color:var(--text-primary);">${hist.length} Catatan</div>
        </div>
        <div class="clay-card-sm" style="padding:11px 13px;">
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">Selisih Awal → Akhir</div>
          <div class="font-display" style="font-size:1.15rem; font-weight:700; color:${totalDiff > 0 ? "var(--accent-green)" : totalDiff < 0 ? "var(--accent-red)" : "var(--text-muted)"};">
            ${totalDiff === null ? "Input pertama" : (totalDiff > 0 ? `+${formatNum(totalDiff)} KK` : `${formatNum(totalDiff)} KK`)}
          </div>
        </div>
      `;

      const listEl = document.getElementById("historyModalList");
      listEl.innerHTML = hist.map((e, i) => {
        const prev = hist[i + 1];
        const diff = prev ? Number(e.jumlah_kk) - Number(prev.jumlah_kk) : null;
        const seq = hist.length - i;
        return `
          <div class="clay-card-sm" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:12px 14px;">
            <div>
              <div style="font-weight:800; font-size:0.86rem;">
                <span class="badge-tag" style="margin-right:4px;">#${seq}</span>
                ${escapeHTML(e.waktu)}
              </div>
              <div style="font-size:0.74rem; color:var(--text-muted); margin-top:3px;">
                Unsur: ${escapeHTML(e.unsur || ag.unsur)}
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; margin-left:auto;">
              <div style="text-align:right;">
                <div class="font-display" style="font-size:1.1rem; font-weight:700; color:var(--primary);">${formatNum(e.jumlah_kk)} KK</div>
                ${deltaBadge(diff)}
              </div>
              ${(e.eviden_base64 || e.eviden_id) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="viewEviden('${e.id}')" title="Lihat Eviden">📸</button>` : ""}
            </div>
          </div>
        `;
      }).join("");

      playTone("pop");
      openModal("agentHistoryModal");
    };

    // Export CSV
    document.getElementById("btnExportCSV").addEventListener("click", () => {
      const sorted = agentLatest().sort(rankCmp);
      let csv = "Peringkat,Kelurahan,Nama Petugas,Unsur Satgas,Jumlah KK,Waktu Input\n";
      sorted.forEach((a, i) => {
        csv += `${i + 1},"${a.kelurahan}","${a.nama.replace(/"/g, '""')}","${a.unsur}",${a.jumlah_kk},"${a.waktu}"\n`;
      });
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Rekap_Agen_Perlinsos_Jatisampurna_${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showToast("File CSV berhasil diunduh!", "📥");
    });

    // Share Leaderboard Recap to WhatsApp
    document.getElementById("btnShareRecapWA").addEventListener("click", () => {
      const sorted = agentLatest().sort(rankCmp).slice(0, 10);
      let text = `*🏆 REKAP CAPAIAN AGEN PERLINSOS*\n*Kecamatan Jatisampurna — Kota Bekasi*\n_(Instruksi Wali Kota No. 100/135/SETDA.Tapem)_\n\n`;
      sorted.forEach((a, idx) => {
        text += `${idx + 1}. *${a.nama}* (${a.kelurahan} - ${a.unsur}): *${a.jumlah_kk} KK*\n`;
      });
      text += `\n🎯 Mari bersama capai target minimal 50% cakupan KK akhir Desember 2026!`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    });

    // Print PDF Recap
    document.getElementById("btnPrintRecapPDF").addEventListener("click", () => {
      const sorted = agentLatest().sort(rankCmp);
      const printEl = document.getElementById("printArea");
      printEl.innerHTML = `
        <div class="print-header">
          <h2 style="margin:0;">PEMERINTAH KOTA BEKASI — KECAMATAN JATISAMPURNA</h2>
          <p style="margin:4px 0 0; font-size:13px;">Laporan Rekapitulasi Capaian Agen Percepatan Digitalisasi Perlinsos (Instruksi Wali Kota No. 100/135/SETDA.Tapem)</p>
        </div>
        <p style="font-size:12px;">Tanggal Cetak: ${new Date().toLocaleString("id-ID")}</p>
        <table class="print-table">
          <thead>
            <tr>
              <th>Peringkat</th>
              <th>Kelurahan</th>
              <th>Nama Petugas / Agen</th>
              <th>Unsur Satgas</th>
              <th>Jumlah KK</th>
              <th>Waktu Input</th>
            </tr>
          </thead>
          <tbody>
            ${sorted.map((a, idx) => `
              <tr>
                <td>#${idx + 1}</td>
                <td>${escapeHTML(a.kelurahan)}</td>
                <td>${escapeHTML(a.nama)}</td>
                <td>${escapeHTML(a.unsur)}</td>
                <td><strong>${formatNum(a.jumlah_kk)} KK</strong></td>
                <td>${a.waktu}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
      window.print();
    });

    /* ==========================================================================
       9. NEWS READER, AUTO-CALENDAR LOGGING, COMMENTS, WA/PDF & RSS XML
       ========================================================================== */
    window.openNewsReader = async function (newsId) {
      const item = state.news.find((n) => n.id === newsId);
      if (!item) return;
      state.currentNewsId = newsId;
      const lang = state.profile.lang || "id";

      document.getElementById("readerCategory").textContent = item.kategori;
      document.getElementById("readerDate").textContent = item.tanggal;
      document.getElementById("readerTitle").textContent = lang === "en" ? item.judul_en : item.judul_id;
      document.getElementById("readerBody").textContent = lang === "en" ? item.konten_en : item.konten_id;

      // Mark as read & auto-record into Calendar
      if (!item.is_read) {
        item.is_read = true;
        await dbPut("berita_wilayah", item);
        await addXP(25);

        const todayStr = new Date().toISOString().slice(0, 10);
        await dbPut("kalender_kegiatan", {
          id: `cal-read-${item.id}`,
          tanggal: todayStr,
          judul: `Dibaca: ${item.judul_id}`,
          catatan: item.ringkasan_id,
          kelurahan: "Kecamatan Jatisampurna",
          tipe: "news_read",
          berita_id: item.id
        });
        state.calendarEvents = await dbGetAll("kalender_kegiatan");
        renderCalendar();
        renderNewsList();
        playTone("success");
        showToast("Berita dibaca (+25 XP) & otomatis masuk Kalender!", "📅");
      }

      renderComments(item);
      openModal("newsReaderModal");
    };

    function renderComments(newsItem) {
      const list = document.getElementById("commentsList");
      const comments = newsItem.komentar || [];
      document.getElementById("commentCount").textContent = comments.length;
      list.innerHTML = "";

      if (comments.length === 0) {
        list.innerHTML = `<div class="clay-card-sm" style="font-size:0.82rem; color:var(--text-muted);">Belum ada komentar. Jadilah agen pertama yang memberi catatan!</div>`;
        return;
      }

      comments.forEach((c, idx) => {
        const div = document.createElement("div");
        div.className = "clay-card-sm";
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong style="font-size:0.84rem; color:var(--primary);">${escapeHTML(c.author)}</strong>
            <div style="display:flex; gap:6px; align-items:center;">
              <span style="font-size:0.7rem; color:var(--text-muted);">${c.time}</span>
              <button type="button" class="btn btn-ghost btn-sm" style="padding:3px 7px;" onclick="editComment(${idx})">✏️</button>
              <button type="button" class="btn btn-danger btn-sm" style="padding:3px 7px;" onclick="deleteComment(${idx})">🗑️</button>
            </div>
          </div>
          <p style="font-size:0.85rem; margin-top:4px;">${escapeHTML(c.text)}</p>
        `;
        list.appendChild(div);
      });
    }

    document.getElementById("commentForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const item = state.news.find((n) => n.id === state.currentNewsId);
      if (!item) return;
      const text = document.getElementById("commentInput").value.trim();
      const editIdx = parseInt(document.getElementById("editCommentIdx").value, 10);
      if (!text) return;

      item.komentar = item.komentar || [];
      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
      if (editIdx >= 0 && item.komentar[editIdx]) {
        item.komentar[editIdx].text = text;
        item.komentar[editIdx].time = `${nowStr} (diedit)`;
      } else {
        item.komentar.push({
          author: `${state.profile.nama_petugas} (${state.profile.kelurahan_default})`,
          text,
          time: nowStr
        });
      }

      await dbPut("berita_wilayah", item);
      document.getElementById("commentInput").value = "";
      document.getElementById("editCommentIdx").value = "-1";
      document.getElementById("btnCommentSubmit").textContent = "Kirim";
      renderComments(item);
      renderNewsList();
      showToast("Komentar tersimpan!", "💬");
    });

    window.editComment = function (idx) {
      const item = state.news.find((n) => n.id === state.currentNewsId);
      if (!item || !item.komentar[idx]) return;
      document.getElementById("commentInput").value = item.komentar[idx].text;
      document.getElementById("editCommentIdx").value = idx;
      document.getElementById("btnCommentSubmit").textContent = "Update";
    };

    window.deleteComment = async function (idx) {
      const item = state.news.find((n) => n.id === state.currentNewsId);
      if (!item) return;
      item.komentar.splice(idx, 1);
      await dbPut("berita_wilayah", item);
      renderComments(item);
      renderNewsList();
      showToast("Komentar dihapus", "🗑️");
    };

    window.shareNewsWA = function (newsId) {
      const item = state.news.find((n) => n.id === newsId);
      if (!item) return;
      const lang = state.profile.lang || "id";
      const title = lang === "en" ? item.judul_en : item.judul_id;
      const summary = lang === "en" ? item.ringkasan_en : item.ringkasan_id;
      const waText = `*📢 INFO PERLINSOS JATISAMPURNA*\n\n*${title}*\n📅 _${item.tanggal} | ${item.kategori}_\n\n${summary}\n\n_Sumber: Portal Perlinsos Quest — Kecamatan Jatisampurna, Kota Bekasi_`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(waText)}`, "_blank");
    };

    document.getElementById("btnReaderShareWA").addEventListener("click", () => {
      if (state.currentNewsId) shareNewsWA(state.currentNewsId);
    });

    document.getElementById("btnReaderPrintPDF").addEventListener("click", () => {
      const item = state.news.find((n) => n.id === state.currentNewsId);
      if (!item) return;
      const printEl = document.getElementById("printArea");
      printEl.innerHTML = `
        <div class="print-header">
          <h2 style="margin:0;">PEMERINTAH KOTA BEKASI — KECAMATAN JATISAMPURNA</h2>
          <p style="margin:4px 0 0; font-size:13px;">Ringkasan Informasi & Instruksi Percepatan Digitalisasi Perlinsos</p>
        </div>
        <p style="font-size:12px;"><strong>Kategori:</strong> ${escapeHTML(item.kategori)} | <strong>Tanggal:</strong> ${item.tanggal} | <strong>Status:</strong> ${item.is_read ? "Sudah Dibaca" : "Belum Dibaca"}</p>
        <h3 style="margin:12px 0;">${escapeHTML(item.judul_id)}</h3>
        <div style="font-size:13px; line-height:1.6; white-space:pre-line;">${escapeHTML(item.konten_id)}</div>
        <hr style="margin:18px 0;" />
        <p style="font-size:11px; color:#4B5563;">Dicetak melalui Perlinsos Quest — Jatisampurna Digital Arena pada ${new Date().toLocaleString("id-ID")}</p>
      `;
      window.print();
    });

    // Add News Modal
    document.getElementById("btnOpenAddNewsModal").addEventListener("click", () => openModal("addNewsModal"));
    document.getElementById("addNewsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const cat = document.getElementById("newNewsCat").value;
      const title = document.getElementById("newNewsTitle").value.trim();
      const body = document.getElementById("newNewsBody").value.trim();
      if (!title || !body) return;

      const today = new Date().toISOString().slice(0, 10);
      const newArticle = {
        id: `news-${Date.now()}`,
        judul_id: title,
        judul_en: title,
        ringkasan_id: body.slice(0, 130) + (body.length > 130 ? "..." : ""),
        ringkasan_en: body.slice(0, 130) + (body.length > 130 ? "..." : ""),
        konten_id: body,
        konten_en: body,
        kategori: cat,
        tanggal: today,
        is_read: false,
        has_reminder: false,
        reminder_time: "",
        komentar: []
      };

      await dbPut("berita_wilayah", newArticle);
      state.news = await dbGetAll("berita_wilayah");
      document.getElementById("addNewsForm").reset();
      closeModal("addNewsModal");
      renderNewsList();
      showToast("Informasi baru berhasil diterbitkan!", "📢");
    });

    // RSS 2.0 XML Generator
    document.getElementById("btnOpenRssModal").addEventListener("click", () => {
      const itemsXml = state.news.map((n) => `
    <item>
      <title><![CDATA[${n.judul_id}]]></title>
      <link>https://perlinsos.jatisampurna.bekasikota.go.id/#${n.id}</link>
      <guid isPermaLink="false">${n.id}</guid>
      <category><![CDATA[${n.kategori}]]></category>
      <pubDate>${new Date(n.tanggal).toUTCString()}</pubDate>
      <description><![CDATA[${n.ringkasan_id}]]></description>
    </item>`).join("");

      const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>PERLINSOS QUEST — Kecamatan Jatisampurna Kota Bekasi</title>
    <link>https://perlinsos.jatisampurna.bekasikota.go.id</link>
    <description>Feed Berita dan Instruksi Percepatan Digitalisasi Perlinsos Kecamatan Jatisampurna</description>
    <language>id-ID</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${itemsXml}
  </channel>
</rss>`;

      document.getElementById("rssXmlOutput").value = rssXml;
      openModal("rssModal");
    });

    document.getElementById("btnCopyRss").addEventListener("click", async () => {
      await navigator.clipboard.writeText(document.getElementById("rssXmlOutput").value);
      showToast("RSS XML disalin ke clipboard!", "📋");
    });

    document.getElementById("btnDownloadRss").addEventListener("click", () => {
      const blob = new Blob([document.getElementById("rssXmlOutput").value], { type: "application/rss+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "feed.xml";
      a.click();
      URL.revokeObjectURL(url);
    });

    /* ==========================================================================
       10. REMINDER ENGINE & CALENDAR CRUD
       ========================================================================== */
    window.openReminderModal = function (newsId) {
      document.getElementById("remNewsId").value = newsId;
      const future = new Date(Date.now() + 5 * 60000);
      const localIso = new Date(future.getTime() - future.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      document.getElementById("remDateTime").value = localIso;
      openModal("reminderModal");
    };

    document.getElementById("btnReaderOpenReminder").addEventListener("click", () => {
      if (state.currentNewsId) openReminderModal(state.currentNewsId);
    });

    document.getElementById("reminderForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const newsId = document.getElementById("remNewsId").value;
      const dt = document.getElementById("remDateTime").value;
      const note = document.getElementById("remNote").value.trim();

      const item = state.news.find((n) => n.id === newsId);
      if (item) {
        item.has_reminder = true;
        item.reminder_time = dt;
        item.reminder_note = note;
        await dbPut("berita_wilayah", item);
      }

      const dateOnly = dt.slice(0, 10);
      await dbPut("kalender_kegiatan", {
        id: `cal-rem-${Date.now()}`,
        tanggal: dateOnly,
        judul: `⏰ Reminder: ${item ? item.judul_id : "Pengingat Perlinsos"}`,
        catatan: `${note} (Pukul ${dt.slice(11, 16)})`,
        kelurahan: "Kecamatan Jatisampurna",
        tipe: "reminder",
        berita_id: newsId
      });

      state.news = await dbGetAll("berita_wilayah");
      state.calendarEvents = await dbGetAll("kalender_kegiatan");
      closeModal("reminderModal");
      renderNewsList();
      renderCalendar();
      showToast("Reminder aktif & tercatat di Kalender!", "⏰");
    });

    // Background Reminder Checker (Every 10 Seconds)
    setInterval(async () => {
      if (!session) return; // pengingat hanya untuk akun yang sudah login
      const now = new Date();
      for (const n of state.news) {
        if (n.has_reminder && n.reminder_time) {
          const target = new Date(n.reminder_time);
          if (now >= target) {
            n.has_reminder = false;
            await dbPut("berita_wilayah", n);
            playTone("alarm");
            showToast(`⏰ PENGINGAT: ${n.reminder_note || n.judul_id}`, "🔔");
            renderNewsList();
          }
        }
      }
    }, 10000);

    // Calendar Navigation & CRUD
    document.getElementById("btnPrevMonth").addEventListener("click", () => {
      state.calMonth--;
      if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
      renderCalendar();
    });
    document.getElementById("btnNextMonth").addEventListener("click", () => {
      state.calMonth++;
      if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
      renderCalendar();
    });

    document.getElementById("btnAddCalNote").addEventListener("click", () => {
      if (!session) { showToast("Masuk akun Pesaner untuk membuat catatan kalender", "🔐"); switchTab("akun"); return; }
      document.getElementById("editCalEventId").value = "";
      document.getElementById("calModalTitle").textContent = "📝 Tambah Catatan Kalender";
      document.getElementById("calEventDate").value = state.selectedDate;
      document.getElementById("calEventTitle").value = "";
      document.getElementById("calEventNote").value = "";
      document.getElementById("calEventRem").value = "";
      openModal("calNoteModal");
    });

    window.openEditCalEvent = function (id) {
      if (!session) { showToast("Masuk akun Pesaner untuk mengubah catatan kalender", "🔐"); switchTab("akun"); return; }
      const ev = state.calendarEvents.find((x) => x.id === id);
      if (!ev) return;
      document.getElementById("editCalEventId").value = ev.id;
      document.getElementById("calModalTitle").textContent = "✏️ Edit Agenda Kalender";
      document.getElementById("calEventDate").value = ev.tanggal;
      document.getElementById("calEventKel").value = ev.kelurahan || "Kecamatan Jatisampurna";
      document.getElementById("calEventTitle").value = ev.judul;
      document.getElementById("calEventNote").value = ev.catatan || "";
      document.getElementById("calEventRem").value = ev.reminder_time || "";
      openModal("calNoteModal");
    };

    document.getElementById("calNoteForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!session) { showToast("Masuk akun untuk menyimpan catatan & pengingat", "🔐"); return; }
      const editId = document.getElementById("editCalEventId").value;
      const tanggal = document.getElementById("calEventDate").value;
      const kelurahan = document.getElementById("calEventKel").value;
      const judul = document.getElementById("calEventTitle").value.trim();
      const catatan = document.getElementById("calEventNote").value.trim();
      const rem = document.getElementById("calEventRem").value;

      const existing = editId ? state.calendarEvents.find((x) => x.id === editId) : null;
      await dbPut("kalender_kegiatan", {
        id: editId || `cal-note-${Date.now()}`,
        tanggal,
        judul,
        catatan,
        kelurahan,
        tipe: existing ? existing.tipe : "field_note",
        sid: existing ? existing.sid : undefined, synced: false, reminder_time: rem, reminded: false,
        berita_id: existing ? existing.berita_id : ""
      });

      state.selectedDate = tanggal;
      state.calendarEvents = await dbGetAll("kalender_kegiatan");
      closeModal("calNoteModal");
      renderCalendar();
      showToast("Agenda kalender berhasil disimpan!", "📅");
      syncCal().catch(() => {});
    });

    window.deleteCalEvent = async function (id) {
      const ev0 = state.calendarEvents.find((e) => e.id === id);
      if (ev0 && ev0.tipe === "field_note") {
        if (!session) { showToast("Masuk akun untuk mengubah catatan", "🔐"); return; }
        if (ev0.sid) {
          try { const r = await api("calDel", { id: ev0.sid }); if (!r.success) { showToast(r.message, "⚠️"); return; } }
          catch (e) { showToast("Gagal menghapus di server", "⚠️"); return; }
        }
      }
      await dbDelete("kalender_kegiatan", id);
      state.calendarEvents = await dbGetAll("kalender_kegiatan");
      renderCalendar();
      showToast("Item kalender dihapus", "🗑️");
    };

    /* ==========================================================================
       11. PROFILE FORM, NAVIGATION, TABS & HELPERS
       ========================================================================== */
    document.getElementById("profileForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      state.profile.nama_petugas = document.getElementById("profOfficerName").value.trim() || "Petugas Jatisampurna";
      state.profile.monster_nickname = document.getElementById("profMonsterNick").value.trim() || "Puffi";
      state.profile.kelurahan_default = document.getElementById("profKelurahan").value;
      state.profile.aura = document.getElementById("profAura").value;
      state.profile.accessory = document.getElementById("profAccessory").value;

      await dbPut("user_profile", state.profile);
      document.getElementById("agentKelurahan").value = state.profile.kelurahan_default;
      renderCompanionUI();
      playTone("success");
      showToast("Profil & Partner Monster berhasil diperbarui!", "👾");
    });

    window.switchTab = function (tabName) {
      state.activeTab = tabName;
      document.querySelectorAll(".nav-tab").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
      });
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("hidden", panel.id !== `tab-${tabName}`);
      });
      playTone("pop");
      if (tabName === "akun") renderAkun();
      if (tabName === "laporan") loadKeg();
      if (tabName === "calendar") renderCalendar();
    };

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.getElementById("btnThemeToggle").addEventListener("click", async () => {
      state.profile.theme = state.profile.theme === "dark" ? "light" : "dark";
      await dbPut("user_profile", state.profile);
      applyThemeAndLang();
    });

    document.getElementById("btnLangToggle").addEventListener("click", async () => {
      state.profile.lang = state.profile.lang === "id" ? "en" : "id";
      await dbPut("user_profile", state.profile);
      applyThemeAndLang();
      renderCompanionUI();
      renderArenaStatsAndLeaderboard();
      renderNewsList();
    });

    document.getElementById("btnSoundToggle").addEventListener("click", async () => {
      state.profile.sound = !state.profile.sound;
      await dbPut("user_profile", state.profile);
      applyThemeAndLang();
      if (state.profile.sound) playTone("pop");
    });

    document.getElementById("btnTutorial").addEventListener("click", () => openModal("tutorialModal"));
    document.getElementById("companionSvgBox").addEventListener("click", () => {
      const box = document.getElementById("companionSvgBox");
      box.classList.remove("celebrate");
      void box.offsetWidth;
      box.classList.add("celebrate");
      playTone("success");
      showToast(`${state.profile.monster_nickname}: "Semangat kejar 50% KK Jatisampurna!"`, "⚡");
    });

    document.getElementById("filterLeaderboardKel").addEventListener("change", renderArenaStatsAndLeaderboard);
    document.getElementById("calAgentFilterKel").addEventListener("change", renderCalendarAgents);
    document.getElementById("searchAgentInput").addEventListener("input", renderArenaStatsAndLeaderboard);
    document.getElementById("newsSearchInput").addEventListener("input", renderNewsList);
    document.getElementById("newsCategoryFilter").addEventListener("change", renderNewsList);

    window.openModal = function (id) {
      document.getElementById(id).classList.add("open");
    };
    window.closeModal = function (id) {
      document.getElementById(id).classList.remove("open");
    };

    function escapeHTML(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    /* ==========================================================================
       12. APPLICATION BOOTSTRAP
       ========================================================================== */
    /* ==========================================================================
       AKUN PESANER + SINKRONISASI SERVER (Google Apps Script)
       ========================================================================== */
    // Tempel URL Web App dari code.gs (berakhiran /exec)
    const API_URL = "https://script.google.com/macros/s/AKfycbxL8I02fjAo7Sfd-Ten1DWg1UzDTC6q6TStn0Cpt6O2Z6JjpJ-glwp5HsR-6kL-KnUL/exec";

    let session = null;
    try { session = JSON.parse(localStorage.getItem("plq_session") || "null"); } catch (e) {}
    state.remote = [];
    const norm = (s) => String(s || "").trim().toLowerCase();
    const setSession = (s) => { session = s; try { localStorage.setItem("plq_session", JSON.stringify(s)); } catch (e) {} };

    // v6.14: pil loading Piner untuk aksi yang diminta pengguna (ranking/profile berjalan di latar, tanpa pil)
    const BG_ACTIONS = { ranking: 1, profile: 1, mine: 1, calMine: 1, kegAll: 1 };
    async function api(action, data = {}) {
      if (window.PinerBusy && !BG_ACTIONS[action]) { window.PinerBusy.begin('Memproses…'); try { return await apiRaw(action, data); } finally { window.PinerBusy.end(); } }
      return apiRaw(action, data);
    }
    async function apiRaw(action, data = {}) {
      if (!/^https:\/\/script\.google\.com\//.test(API_URL)) throw new Error("API_URL belum diisi di file HTML");
      const r = await fetch(API_URL, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "follow",
        body: JSON.stringify({ action, token: session && session.token, ...data })
      });
      const t = await r.text();
      try { return JSON.parse(t); } catch (e) { throw new Error("Respons server tidak valid"); }
    }

    // Semua catatan: lokal + milik akun lain dari server (tanpa duplikat)
    // Waktu dinormalkan ke "yyyy-MM-dd HH:mm" (sel tanggal Google Sheets bisa berbentuk "Wed Nov 25 2026 ..." sehingga urutan 'data terakhir' kacau)
    const nw = (v) => {
      const s = String(v == null ? "" : v).trim();
      if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(s)) return s.slice(0, 10) + " " + s.slice(11, 16);
      const d = new Date(s);
      return isNaN(d) ? s : new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16).replace("T", " ");
    };
    function allEntries() {
      const sids = new Set(state.agents.map((a) => a.sid).filter(Boolean));
      // Pemilik (akun) diambil dari SERVER; salinan lokal tidak boleh otomatis dianggap milik akun yang sedang login
      const srv = {};
      state.remote.forEach((x) => { srv[x.sid] = x.akun || ""; });
      const ownerOf = (a) => {
        if (a.sid && Object.prototype.hasOwnProperty.call(srv, a.sid)) return srv[a.sid];
        if (a.owner) return a.owner;
        if (a.pemilik) return a.pemilik === "(tamu)" ? "" : a.pemilik;
        return a.sid ? "" : (session ? session.username : ""); // belum tersinkron = baru dibuat akun ini
      };
      const mine = state.agents.map((a) => ({ ...a, waktu: nw(a.waktu), akun: ownerOf(a) }));
      const rem = state.remote.filter((r) => !sids.has(r.sid)).map((r) => ({ ...r, waktu: nw(r.waktu), akun: r.akun || "", id: "sv-" + r.sid, remote: true }));
      return mine.concat(rem);
    }

    let BASELINE_DATE = "2026-12-09";
    // Newsticker 3D: hanya agen yang capaiannya naik (inc > 0), urut dari kenaikan terbanyak
    // Konfeti: dua kali setiap halaman dibuka (peringkat 1 capaian terbanyak, lalu agen teraktif harian)
    function launchConfetti(ms = 3200) {
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cv = document.createElement("canvas");
      cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
      const W = (cv.width = innerWidth), H = (cv.height = innerHeight);
      document.body.appendChild(cv);
      const ctx = cv.getContext("2d"), cols = ["#6C5CE7", "#FF6B9D", "#FECA57", "#1DD1A1", "#00CEC9", "#FF9F43", "#4C8DFF"];
      const ps = Array.from({ length: 150 }, (_, i) => {
        const left = i % 2 === 0;
        return { x: left ? -10 : W + 10, y: H * 0.35 + Math.random() * H * 0.2,
          vx: (left ? 1 : -1) * (4 + Math.random() * 9), vy: -(6 + Math.random() * 11),
          w: 6 + Math.random() * 7, h: 4 + Math.random() * 6, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
          c: cols[(Math.random() * cols.length) | 0], round: Math.random() < 0.3 };
      });
      const t0 = performance.now();
      (function tick(now) {
        const t = now - t0;
        ctx.clearRect(0, 0, W, H);
        ctx.globalAlpha = t > ms - 700 ? Math.max(0, (ms - t) / 700) : 1;
        ps.forEach((p) => {
          p.vy += 0.28; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
          if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.28); ctx.fill(); } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });
        if (t < ms) requestAnimationFrame(tick); else cv.remove();
      })(t0);
    }
    var _celebrated = false;
    function maybeCelebrate(agents, kels) {
      if (_celebrated || !agents.length || !state.remote.length) return;   // tunggu data server termuat
      _celebrated = true;
      const pct = (n) => n.toFixed(2).replace(".", ",") + "%";
      const top = [...agents].sort(rankCmp)[0];
      const board = window.__dailyBoard || { list: [], isToday: true };
      const best = board.list[0];
      const kelBase = kels && kels[0];                                    // sudah urut persentase data resmi
      const sumKel = {};
      board.list.forEach((a) => { sumKel[a.kelurahan] = (sumKel[a.kelurahan] || 0) + a.gain; });
      const kelDay = Object.entries(sumKel).sort((a, b) => b[1] - a[1])[0];
      const hari = board.isToday ? "Hari Ini" : "Terakhir";
      const steps = [
        [`Peringkat 1 Capaian Terbanyak: ${escapeHTML(top.nama)} (${formatNum(top.jumlah_kk)} KK)`, "🥇"],
        best && [`Agen Teraktif ${hari}: ${escapeHTML(best.nama)} (+${formatNum(best.gain)} KK)`, "🚀"],
        kelBase && [`Kelurahan Capaian Terbanyak (Data Resmi): ${escapeHTML(kelBase.name)} (${pct(kelBase.pct)})`, "🏆"],
        kelDay && [`Kelurahan Inputan Terbanyak ${hari}: ${escapeHTML(kelDay[0])} (+${formatNum(kelDay[1])} KK)`, "✍️"]
      ].filter(Boolean);
      steps.forEach((st, i) => setTimeout(() => { launchConfetti(); showToast(st[0], st[1]); }, 900 + i * 3700));
    }

    var _tkReg = {}, _tkSig = {};
    function _ymd(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
    // kenaikan HARIAN: nilai terakhir pada tanggal D dikurangi nilai terakhir sebelum D (bila belum ada, input pertama hari itu)
    function gainOn(a, day) {
      const h = a.history || [];
      const dayRows = h.filter((e) => String(e.waktu).slice(0, 10) === day);
      if (!dayRows.length) return 0;
      const prev = h.filter((e) => String(e.waktu).slice(0, 10) < day);
      const ref = prev.length ? prev[prev.length - 1] : dayRows[0];
      return Math.max(0, Number(dayRows[dayRows.length - 1].jumlah_kk) - Number(ref.jumlah_kk));
    }
    // hari acuan: hari ini bila sudah ada kenaikan, kalau belum pakai hari terakhir yang punya kenaikan
    function dailyBoard(agents) {
      const today = _ymd(new Date());
      const days = [...new Set(agents.flatMap((a) => (a.history || []).map((e) => String(e.waktu).slice(0, 10))))]
        .filter((d) => d <= today).sort().reverse();
      for (const d of days) {
        const list = agents.map((a) => ({ ...a, gain: gainOn(a, d) })).filter((a) => a.gain > 0)
          .sort((a, b) => b.gain - a.gain || String(a.nama).localeCompare(String(b.nama)));
        if (list.length) return { day: d, isToday: d === today, list };
      }
      return { day: today, isToday: true, list: [] };
    }

    // =========================================================================
    // REKAPITULASI MINGGUAN (RABU SEBELUMNYA -> RABU BERIKUTNYA) + EXPORT
    // =========================================================================
    let weekOffset = 0; // 0 = minggu berjalan, -1 = minggu sebelumnya
    let weeklyShowAll = false;

    function getWedWindow(offset = 0) {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      // 3 = Rabu (0=Min, 1=Sen, 2=Sel, 3=Rab, 4=Kam, 5=Jum, 6=Sab)
      const diffToWed = (now.getDay() - 3 + 7) % 7;
      const start = new Date(now);
      start.setDate(now.getDate() - diffToWed + offset * 7);
      const end = new Date(start);
      end.setDate(start.getDate() + 7);
      return { start, end, startStr: _ymd(start), endStr: _ymd(end) };
    }

    // Total seluruh selisih capaian agen dari tanggal sebelumnya (< startStr) sepanjang minggu [startStr, endStr)
    // Contoh: Rab 2 Des — Rab 9 Des menjumlahkan seluruh selisih input pada 2 Des s/d 8 Des terhadap data terakhir sebelum 2 Des
    function weeklyDetailInRange(a, startStr, endStr) {
      const h = [...(a.history || [])].sort((x, y) => String(x.waktu).localeCompare(String(y.waktu)));
      const inRange = h.filter((e) => {
        const d = String(e.waktu).slice(0, 10);
        return d >= startStr && d < endStr;
      });
      if (!inRange.length) return { wkGain: 0, startKK: 0, endKK: 0, updateCount: 0, lastTime: "" };

      const before = h.filter((e) => String(e.waktu).slice(0, 10) < startStr);
      let prevKK = before.length ? (Number(before[before.length - 1].jumlah_kk) || 0) : null;
      const startKK = prevKK !== null ? prevKK : (Number(inRange[0].jumlah_kk) || 0);
      let sumDelta = 0;

      inRange.forEach((e) => {
        const currKK = Number(e.jumlah_kk) || 0;
        if (prevKK !== null) {
          sumDelta += (currKK - prevKK);
        }
        prevKK = currKK;
      });

      const last = inRange[inRange.length - 1];
      const endKK = Number(last.jumlah_kk) || 0;
      return {
        wkGain: Math.max(0, sumDelta),
        startKK,
        endKK,
        updateCount: inRange.length,
        lastTime: last.waktu || ""
      };
    }

    function renderWeeklyRecap(agents) {
      const w = getWedWindow(weekOffset);
      const fmt = (d) => d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
      const statusTxt = weekOffset === 0 ? " (Minggu Berjalan)" : weekOffset === -1 ? " (Minggu Lalu)" : "";

      const lbl = document.getElementById("weeklyPeriodLabel");
      if (!lbl) return;
      lbl.textContent = `${fmt(w.start)} — ${fmt(w.end)}${statusTxt} · Total seluruh selisih dari tanggal sebelumnya`;
      document.getElementById("btnWeekNext").disabled = weekOffset >= 0;

      const list = agents
        .map((a) => ({ ...a, ...weeklyDetailInRange(a, w.startStr, w.endStr) }))
        .filter((a) => a.wkGain > 0)
        .sort((a, b) => b.wkGain - a.wkGain || String(a.nama).localeCompare(String(b.nama)));

      const totalGain = list.reduce((s, a) => s + a.wkGain, 0);
      const kelMap = {};
      BASELINE_KELURAHAN.forEach((k) => { kelMap[k.name] = { name: k.name, gain: 0, count: 0 }; });
      list.forEach((a) => {
        if (!kelMap[a.kelurahan]) kelMap[a.kelurahan] = { name: a.kelurahan, gain: 0, count: 0 };
        kelMap[a.kelurahan].gain += a.wkGain;
        kelMap[a.kelurahan].count += 1;
      });
      const kelRows = Object.values(kelMap).sort((a, b) => b.gain - a.gain);

      document.getElementById("wkTotalGain").textContent = `+${formatNum(totalGain)} KK`;
      document.getElementById("wkActiveAgents").textContent = `${list.length} Agen`;
      document.getElementById("wkTopKel").textContent =
        kelRows[0] && kelRows[0].gain > 0 ? `${kelRows[0].name} (+${formatNum(kelRows[0].gain)} KK)` : "Belum ada kenaikan";

      document.getElementById("wkKelList").innerHTML = kelRows.map((k) => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:4px 0; border-bottom:1px dashed var(--border-soft);">
          <span><strong>${escapeHTML(k.name)}</strong> <span style="color:var(--text-muted); font-size:0.74rem;">(${k.count} agen)</span></span>
          <span style="font-weight:800; color:${k.gain > 0 ? "var(--accent-green)" : "var(--text-muted)"};">+${formatNum(k.gain)} KK</span>
        </div>
      `).join("");

      const topTitle = document.getElementById("wkTopAgentTitle");
      const topEl = document.getElementById("wkTopAgentList");
      const btnAll = document.getElementById("btnToggleWeeklyAll");
      const showAll = weeklyShowAll && list.length > 5;
      const visibleList = showAll ? list : list.slice(0, 5);

      if (topTitle) {
        topTitle.textContent = showAll
          ? `🚀 Semua Agen Minggu Ini (${list.length} Agen)`
          : "🚀 Top 5 Agen Minggu Ini";
      }

      topEl.innerHTML = visibleList.length
        ? visibleList.map((a, i) => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:5px 0; border-bottom:1px dashed var(--border-soft);">
            <div>
              <div><strong>#${i + 1} <button type="button" class="agent-name-link" onclick="openAgentHistory('${encArg(a.kelurahan)}','${encArg(a.nama)}')" title="Klik untuk melihat riwayat capaian">${escapeHTML(a.nama)}</button></strong> <span style="color:var(--text-muted); font-size:0.74rem;">(${escapeHTML(a.kelurahan)})</span></div>
              <div style="font-size:0.71rem; color:var(--text-muted);">${formatNum(a.startKK)} → ${formatNum(a.endKK)} KK · ${a.updateCount}x input</div>
            </div>
            <span style="font-weight:800; color:var(--accent-green); white-space:nowrap;">▲ +${formatNum(a.wkGain)} KK</span>
          </div>
        `).join("")
        : `<div style="color:var(--text-muted);">Belum ada kenaikan capaian pada periode ini.</div>`;

      if (btnAll) {
        btnAll.classList.toggle("hidden", list.length <= 5);
        btnAll.textContent = showAll
          ? "🔼 Tampilkan Top 5 Saja"
          : `📋 Lihat Data Seluruhnya (+${list.length - 5} agen lainnya)`;
      }

      window.__weeklyRecapData = { w, list, kelRows, totalGain, fmt, statusTxt };
    }

    document.getElementById("btnToggleWeeklyAll").addEventListener("click", () => {
      weeklyShowAll = !weeklyShowAll;
      renderWeeklyRecap(agentLatest());
    });
    document.getElementById("btnWeekPrev").addEventListener("click", () => {
      weekOffset--;
      weeklyShowAll = false;
      renderWeeklyRecap(agentLatest());
    });
    document.getElementById("btnWeekCurrent").addEventListener("click", () => {
      weekOffset = 0;
      weeklyShowAll = false;
      renderWeeklyRecap(agentLatest());
    });
    document.getElementById("btnWeekNext").addEventListener("click", () => {
      if (weekOffset < 0) { weekOffset++; weeklyShowAll = false; renderWeeklyRecap(agentLatest()); }
    });

    // Share Rekap Mingguan ke WhatsApp
    document.getElementById("btnShareWeeklyWA").addEventListener("click", () => {
      const d = window.__weeklyRecapData;
      if (!d) return;
      let text = `*📅 REKAP MINGGUAN PERLINSOS (RABU – RABU)*\n*Kecamatan Jatisampurna — Kota Bekasi*\n_${d.fmt(d.w.start)} s/d ${d.fmt(d.w.end)}${d.statusTxt}_\n\n`;
      text += `📈 Total Kenaikan: *+${formatNum(d.totalGain)} KK* (${d.list.length} agen mengalami kenaikan)\n\n*Rincian per Kelurahan:*\n`;
      d.kelRows.forEach((k) => { text += `• ${k.name}: *+${formatNum(k.gain)} KK* (${k.count} agen)\n`; });
      if (d.list.length) {
        text += `\n*Top 5 Agen Minggu Ini:*\n`;
        d.list.slice(0, 5).forEach((a, i) => { text += `${i + 1}. ${a.nama} (${a.kelurahan}): *+${formatNum(a.wkGain)} KK*\n`; });
      }
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    });

    // Export CSV Khusus Rekap Mingguan (Rabu - Rabu)
    document.getElementById("btnExportWeeklyCSV").addEventListener("click", () => {
      const d = window.__weeklyRecapData;
      if (!d) return;
      const esc = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
      let csv = "\uFEFF";
      csv += `REKAPITULASI CAPAIAN MINGGUAN PERLINSOS (RABU - RABU)\n`;
      csv += `Periode,${esc(d.fmt(d.w.start) + " s/d " + d.fmt(d.w.end) + d.statusTxt)}\n`;
      csv += `Total Kenaikan KK,${d.totalGain}\n`;
      csv += `Jumlah Agen Mengalami Kenaikan,${d.list.length}\n\n`;

      csv += `RINGKASAN PER KELURAHAN\n`;
      csv += `Kelurahan,Agen Mengalami Kenaikan,Total Kenaikan KK\n`;
      d.kelRows.forEach((k) => {
        csv += `${esc(k.name)},${k.count},${k.gain}\n`;
      });

      csv += `\nRINCIAN KENAIKAN PER AGEN\n`;
      csv += `Peringkat,Kelurahan,Nama Petugas,Unsur Satgas,KK Awal Periode,KK Akhir Periode,Total Kenaikan KK,Jumlah Input Minggu Ini,Waktu Input Terakhir\n`;
      if (d.list.length) {
        d.list.forEach((a, i) => {
          csv += `${i + 1},${esc(a.kelurahan)},${esc(a.nama)},${esc(a.unsur)},${a.startKK},${a.endKK},${a.wkGain},${a.updateCount},${esc(a.lastTime)}\n`;
        });
      } else {
        csv += `Belum ada kenaikan capaian pada periode ini,,,,,,,,\n`;
      }

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Rekap_Mingguan_Perlinsos_${d.w.startStr}_sd_${d.w.endStr}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showToast("CSV Rekap Mingguan berhasil diunduh!", "📥");
    });

    // Export / Cetak PDF Khusus Rekap Mingguan (Rabu - Rabu)
    document.getElementById("btnPrintWeeklyPDF").addEventListener("click", () => {
      const d = window.__weeklyRecapData;
      if (!d) return;
      const printEl = document.getElementById("printArea");
      printEl.innerHTML = `
        <div class="print-header">
          <h2 style="margin:0;">PEMERINTAH KOTA BEKASI — KECAMATAN JATISAMPURNA</h2>
          <p style="margin:4px 0 0; font-size:13px;">Laporan Rekapitulasi Mingguan Capaian Agen Perlinsos (Rabu – Rabu)</p>
        </div>
        <p style="font-size:12px; margin:0 0 4px;"><strong>Periode:</strong> ${escapeHTML(d.fmt(d.w.start))} s/d ${escapeHTML(d.fmt(d.w.end))}${escapeHTML(d.statusTxt)}</p>
        <p style="font-size:12px; margin:0 0 10px;"><strong>Total Kenaikan:</strong> +${formatNum(d.totalGain)} KK (${d.list.length} agen mengalami kenaikan) &nbsp;|&nbsp; <strong>Tanggal Cetak:</strong> ${new Date().toLocaleString("id-ID")}</p>

        <h3 style="margin:12px 0 4px; font-size:14px;">1. Ringkasan Kenaikan per Kelurahan</h3>
        <table class="print-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Kelurahan</th>
              <th>Agen Mengalami Kenaikan</th>
              <th>Total Kenaikan KK</th>
            </tr>
          </thead>
          <tbody>
            ${d.kelRows.map((k, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHTML(k.name)}</td>
                <td>${k.count} agen</td>
                <td><strong>+${formatNum(k.gain)} KK</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <h3 style="margin:18px 0 4px; font-size:14px;">2. Rincian Kenaikan Capaian Agen</h3>
        <table class="print-table">
          <thead>
            <tr>
              <th>Peringkat</th>
              <th>Kelurahan</th>
              <th>Nama Petugas / Agen</th>
              <th>Unsur Satgas</th>
              <th>KK Awal</th>
              <th>KK Akhir</th>
              <th>Total Kenaikan</th>
              <th>Input</th>
              <th>Waktu Terakhir</th>
            </tr>
          </thead>
          <tbody>
            ${d.list.length ? d.list.map((a, idx) => `
              <tr>
                <td>#${idx + 1}</td>
                <td>${escapeHTML(a.kelurahan)}</td>
                <td>${escapeHTML(a.nama)}</td>
                <td>${escapeHTML(a.unsur)}</td>
                <td>${formatNum(a.startKK)}</td>
                <td>${formatNum(a.endKK)}</td>
                <td><strong>+${formatNum(a.wkGain)} KK</strong></td>
                <td>${a.updateCount}x</td>
                <td>${escapeHTML(a.lastTime)}</td>
              </tr>
            `).join("") : `<tr><td colspan="9" style="text-align:center;">Belum ada kenaikan capaian pada periode ini.</td></tr>`}
          </tbody>
        </table>
      `;
      window.print();
    });

    // ---- pembangun newsticker generik ----
    function tkColor(i) { return i === 0 ? "#F5B400" : i === 1 ? "#8C94B8" : i === 2 ? "#E0762B" : ["#6C5CE7", "#FF6B9D", "#00B8B3", "#FF9F43", "#4C8DFF", "#A66CFF"][i % 6]; }
    function tkRank(i) { return i < 3 ? `<span class="tk-rank medal">${["🥇", "🥈", "🥉"][i]}</span>` : `<span class="tk-rank">#${i + 1}</span>`; }
    function tkPill(i, o) { // o: {name, sub, badge, alt, bar, color}
      return `<div class="tk-pill" style="--c:${o.color || tkColor(i)};--d:${((i % 6) * -0.45).toFixed(2)}s">${tkRank(i)}
        <div><div class="tk-name">${escapeHTML(o.name)}</div><div class="tk-sub">${escapeHTML(o.sub)}</div>${o.bar != null ? `<div class="tk-bar"><i style="width:${Math.max(2, Math.min(100, o.bar))}%"></i></div>` : ""}</div>
        <span class="tk-inc${o.alt ? " alt" : ""}">${escapeHTML(o.badge)}</span></div>`;
    }
    function tickerFill(key, pills) {
      _tkReg[key] = pills;
      const wrap = document.getElementById(key), track = document.getElementById(key + "Track");
      if (!wrap || !track) return;
      if (!pills) { track.innerHTML = ""; _tkSig[key] = ""; return; }
      const w = wrap.clientWidth;
      if (!w) { _tkSig[key] = ""; return; }       // tab tersembunyi: dibangun saat terlihat (ResizeObserver)
      const sig = w + "#" + pills;
      if (_tkSig[key] === sig) return;            // tidak berubah: jangan mulai ulang animasi
      _tkSig[key] = sig;
      // ulang isi sampai satu set lebih lebar dari layar, lalu gandakan untuk loop mulus
      track.innerHTML = `<div class="tk-set">${pills}</div>`;
      const setW = track.firstElementChild.scrollWidth || 1;
      const one = `<div class="tk-set">${pills.repeat(Math.max(1, Math.ceil((w + 40) / setW)))}</div>`;
      track.innerHTML = one + one;
      _tkState = _tkState || {};
      const st = (_tkState[key] = _tkState[key] || { x: 0, mom: 0, drag: false, hover: false });
      st.half = track.firstElementChild.scrollWidth;
      tkApply(key);
    }
    function setSection(id, show) { const el = document.getElementById(id); if (el) el.classList.toggle("hidden", !show); }

    function renderAgentTicker(agents) {
      // 10 agen capaian terbanyak (total KK terakhir)
      const top = [...agents].sort(rankCmp).slice(0, 10);
      setSection("tkTopSection", top.length > 0);
      tickerFill("tkTop", top.map((a, i) => tkPill(i, { name: a.nama, sub: a.kelurahan, badge: formatNum(a.jumlah_kk) + " KK", alt: true })).join(""));
      // agen teraktif per hari
      const board = dailyBoard(agents);
      window.__dailyBoard = board;
      const ttl = document.getElementById("agentTickerTitle");
      if (ttl) {
        const dt = new Date(board.day + "T00:00:00");
        ttl.textContent = board.isToday ? "🚀 Agen Teraktif Hari Ini"
          : "🚀 Agen Teraktif · " + dt.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
      }
      setSection("agentTickerSection", board.list.length > 0);
      tickerFill("agentTicker", board.list.map((a, i) => tkPill(i, { name: a.nama, sub: a.kelurahan, badge: "▲ +" + formatNum(a.gain) + " KK" })).join(""));
    }
    function renderKelTickers(kels, agents) {
      const p2 = (n) => n.toFixed(2).replace(".", ",") + "%";
      tickerFill("tkBase", [...kels].sort((a, b) => b.pct - a.pct).map((k, i) => tkPill(i, {
        name: k.name, sub: `${formatNum(k.baseKK)} / ${formatNum(k.totalKK)} KK · 👥 ${k.activeAgents}/${k.totalAgents} agen aktif`,
        badge: p2(k.pct), bar: k.pct, alt: k.pct < 50 })).join(""));
      tickerFill("tkIn", [...kels].sort((a, b) => b.extra - a.extra).map((k, i) => {
        const n = agents.filter((a) => a.kelurahan === k.name).length;
        return tkPill(i, { name: k.name, sub: `Estimasi ${formatNum(k.reg)} / ${formatNum(k.totalKK)} KK (${p2(k.estPct)}) · 👥 ${n} agen menginput`,
          badge: "+" + formatNum(k.extra) + " KK", bar: k.estPct });
      }).join(""));
    }
    // ---- gerak ticker lewat JS: otomatis ±55 px/detik, bisa digeser manual (sentuh/mouse/trackpad) dengan momentum ----
    var _tkState = _tkState || {};
    const TK_SPEED = 55;
    function tkApply(key) {
      const st = _tkState[key], track = document.getElementById(key + "Track");
      if (!st || !track || !st.half) return;
      st.x = ((st.x % st.half) - st.half) % st.half;        // jaga tetap dalam (-half, 0] agar loop tanpa putus
      track.style.transform = `translate3d(${st.x.toFixed(1)}px,0,0)`;
    }
    (function initTicker() {
      const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelectorAll(".tk-wrap").forEach((wrap) => {
        const key = wrap.id;
        let t; const re = () => { clearTimeout(t); t = setTimeout(() => tickerFill(key, _tkReg[key] || ""), 200); };
        if (window.ResizeObserver) new ResizeObserver(re).observe(wrap); else window.addEventListener("resize", re);
        wrap.addEventListener("contextmenu", (e) => e.preventDefault());
        if (reduce) return;                                  // pengguna kurangi animasi: geser lewat scroll bawaan
        const st = () => (_tkState[key] = _tkState[key] || { x: 0, mom: 0, drag: false, hover: false, half: 0 });
        let sx = 0, sx0 = 0, lx = 0, lt = 0, id = null;
        wrap.addEventListener("pointerdown", (e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          const s0 = st(); s0.drag = true; s0.mom = 0; id = e.pointerId;
          sx = lx = e.clientX; sx0 = s0.x; lt = performance.now();
          wrap.classList.add("hold");
          try { wrap.setPointerCapture(id); } catch (x) {}
        });
        wrap.addEventListener("pointermove", (e) => {
          const s0 = st();
          if (!s0.drag || e.pointerId !== id) return;
          const now = performance.now(), dt = Math.max(1, now - lt);
          s0.x = sx0 + (e.clientX - sx);
          s0.mom = 0.8 * s0.mom + 0.2 * ((e.clientX - lx) / dt) * 1000;   // kecepatan (px/detik) untuk momentum
          lx = e.clientX; lt = now; tkApply(key);
        });
        const end = (e) => {
          const s0 = st();
          if (!s0.drag) return;
          s0.drag = false; id = null; wrap.classList.remove("hold");
          if (performance.now() - lt > 120) s0.mom = 0;      // berhenti dulu sebelum lepas: tanpa momentum
          s0.mom = Math.max(-1800, Math.min(1800, s0.mom));
        };
        ["pointerup", "pointercancel"].forEach((ev) => wrap.addEventListener(ev, end));
        wrap.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") st().hover = true; });
        wrap.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") st().hover = false; });
        wrap.addEventListener("wheel", (e) => {              // trackpad / mouse horizontal
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault(); const s0 = st(); s0.x -= e.deltaX; s0.mom = 0; tkApply(key);
        }, { passive: false });
      });
      if (reduce) return;
      let last = performance.now();
      (function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        for (const key in _tkState) {
          const s0 = _tkState[key];
          if (!s0.half || s0.drag) continue;
          if (Math.abs(s0.mom) > 1) { s0.x += s0.mom * dt; s0.mom *= Math.exp(-3 * dt); } else s0.mom = 0;
          if (!s0.hover) s0.x -= TK_SPEED * dt;
          tkApply(key);
        }
        requestAnimationFrame(loop);
      })(last);
    })();

    function rankCmp(a, b) {
      return Number(b.jumlah_kk) - Number(a.jumlah_kk)
        || String(a.reach || a.waktu || "").localeCompare(String(b.reach || b.waktu || ""))
        || String(a.nama).localeCompare(String(b.nama));
    }
    function agentLatest() {
      const g = {};
      allEntries().forEach((e) => { const k = norm(e.kelurahan) + "|" + norm(e.nama); (g[k] = g[k] || []).push(e); });
      return Object.values(g).map((a) => {
        a.sort((x, y) => String(x.waktu).localeCompare(String(y.waktu)));
        const last = a[a.length - 1], prev = a[a.length - 2];
        // inputan dihitung hanya SETELAH tanggal baseline; acuan = data terakhir s/d tanggal baseline (atau input pertama bila belum ada)
        const before = a.filter((e) => String(e.waktu).slice(0, 10) <= BASELINE_DATE);
        const after = a.filter((e) => String(e.waktu).slice(0, 10) > BASELINE_DATE);
        const ref = before.length ? before[before.length - 1] : after[0];
        const inc = after.length ? Math.max(0, last.jumlah_kk - ref.jumlah_kk) : 0;
        // seri KK: waktu PERTAMA kali agen mencapai angka terakhirnya (lebih dulu = peringkat lebih tinggi)
        const reachE = a.find((e) => Number(e.jumlah_kk) === Number(last.jumlah_kk)) || last;
        return { ...last, reach: reachE.waktu, first_kk: a[0].jumlah_kk, inc, delta: prev ? last.jumlah_kk - prev.jumlah_kk : null, n: a.length, history: a };
      });
    }

    function deltaBadge(d) {
      if (d === null || d === undefined) return `<div style="font-size:0.68rem;font-weight:700;color:var(--text-muted);">input pertama</div>`;
      if (d > 0) return `<div style="font-size:0.74rem;font-weight:800;color:var(--accent-green);">▲ +${formatNum(d)} KK</div>`;
      if (d < 0) return `<div style="font-size:0.74rem;font-weight:800;color:var(--accent-red);">▼ ${formatNum(d)} KK</div>`;
      return `<div style="font-size:0.68rem;font-weight:700;color:var(--text-muted);">tetap</div>`;
    }

    const pickE = (a) => ({ cid: a.id, kelurahan: a.kelurahan, nama: a.nama, unsur: a.unsur, jumlah_kk: a.jumlah_kk, waktu: a.waktu, monster_id: a.monster_id });

    const evFoto = (a) => (!a.eviden_id && a.eviden_base64 ? a.eviden_base64.split(",")[1] : "");
    async function syncPending() {
      if (!session) return;
      for (const a of state.agents.filter((x) => x.sid && x.synced === false)) {
        const r = await api("update", { id: a.sid, entry: pickE(a), foto: evFoto(a) });
        if (r.success) { a.synced = true; if (r.eviden_id) a.eviden_id = r.eviden_id; await dbPut("capaian_agen", a); }
      }
      for (const a of state.agents.filter((x) => !x.sid && (!x.owner || x.owner === session.username))) { // satu per satu (ada foto eviden)
        const r = await api("save", { entries: [pickE(a)], foto: evFoto(a) });
        if (!r.success) throw new Error(r.message);
        const s = r.saved[0];
        if (s) { a.sid = s.id; a.synced = true; if (r.eviden_id) a.eviden_id = r.eviden_id; await dbPut("capaian_agen", a); }
      }
    }

    async function pullMine() {
      const r = await api("mine");
      if (!r.success) throw new Error(r.message);
      const sids = new Set(state.agents.map((a) => a.sid).filter(Boolean));
      for (const s of r.entries) {
        if (!sids.has(s.sid)) await dbPut("capaian_agen", { ...s, id: "sv-" + s.sid, synced: true, eviden_base64: "", xp_earned: 0 });
      }
      state.agents = await dbGetAll("capaian_agen");
      renderArenaStatsAndLeaderboard();
    }

    function addUnsurOption(u) {
      const sel = document.getElementById("agentUnsur");
      if (!u || [...sel.options].some((o) => o.value.toLowerCase() === String(u).toLowerCase())) return;
      const o = document.createElement("option"); o.value = o.textContent = u;
      sel.insertBefore(o, sel.querySelector('option[value="__lain__"]'));
    }
    document.getElementById("agentUnsur").addEventListener("change", (e) => document.getElementById("agentUnsurManual").classList.toggle("hidden", e.target.value !== "__lain__"));
    document.getElementById("agentForm").addEventListener("reset", () => setTimeout(() => document.getElementById("agentUnsurManual").classList.add("hidden")));

    async function loadRemote() {
      try {
        const r = await api("ranking");
        if (!r.success) return;
        try { localStorage.setItem("perlinsos_ranking_cache", JSON.stringify(r)); } catch (e) {}
        applyRemote(r);
      } catch (e) { /* offline / belum dikonfigurasi */ }
    }
    // v6.13: dipakai bersama oleh data server segar & salinan terakhir
    function applyRemote(r) {
      {
        state.remote = r.entries;
        (r.unsur || []).forEach(addUnsurOption);
        if (r.baseline && r.baseline.rows && r.baseline.rows.length && String(r.baseline.tanggal) >= BASELINE_DATE) {   // baseline dari sheet "Baseline" (diupdate admin)
          BASELINE_KELURAHAN.splice(0, BASELINE_KELURAHAN.length, ...r.baseline.rows);
          BASELINE_DATE = r.baseline.tanggal;
          const d = new Date(BASELINE_DATE + "T00:00:00");
          document.getElementById("baselineBadge").textContent = "Data resmi per " + d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) + " · diperbarui oleh admin";
        }
        renderArenaStatsAndLeaderboard();
        renderCalendar();
        suggestClaim();
      }
    }

    function setAkunLoading(on, text) {
      document.getElementById("akunLoading").classList.toggle("hidden", !on);
      if (text) document.getElementById("akunLoadingText").textContent = text;
      ["akunOut", "akunIn"].forEach((id) => document.getElementById(id).classList.toggle("akun-busy", on));
      const b = document.getElementById("akunSubmit"), sy = document.getElementById("akunSync");
      b.disabled = on; sy.disabled = on;
      if (on) { b.dataset.t = b.dataset.t || b.textContent; b.innerHTML = '<span class="piner-loader pl-xs"></span>Mohon tunggu…'; }
      else if (b.dataset.t) { b.textContent = akunMode === "login" ? "Masuk" : "Daftar & Masuk"; delete b.dataset.t; }
    }

    // Isi otomatis form capaian: nama dari akun Pesaner, unsur dari input terakhir (jika ada)
    let autoName = "";
    function prefillAgent() {
      const nm = document.getElementById("agentName");
      if (!session) { if (autoName && nm.value === autoName) nm.value = ""; autoName = ""; return; }
      if (document.getElementById("editAgentId").value) return; // sedang mengedit
      if (!nm.value.trim() || nm.value === autoName) { nm.value = session.name; autoName = session.name; }
      const own = state.agents.filter((a) => a.unsur && (!a.pemilik || a.pemilik === session.username))
        .sort((x, y) => String(x.waktu).localeCompare(String(y.waktu)));
      const last = own[own.length - 1];
      if (last) {
        addUnsurOption(last.unsur);
        const sel = document.getElementById("agentUnsur");
        if ([...sel.options].some((o) => o.value === last.unsur)) sel.value = last.unsur;
      }
    }

    function akunMsg(t, ok) {
      const el = document.getElementById("akunMsg");
      el.textContent = t || ""; el.style.color = ok ? "var(--accent-green)" : "var(--accent-red)";
    }

    const localNow = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16).replace("T", " ");

    function paintAkun() {
      const on = !!session;
      document.getElementById("akunOut").classList.toggle("hidden", on);
      document.getElementById("akunIn").classList.toggle("hidden", !on);
      document.getElementById("akunMember").classList.toggle("hidden", !on);
      ["monsterGroup"].forEach((id) => document.getElementById(id).classList.toggle("hidden", !on));
      document.getElementById("guestNote").classList.toggle("hidden", on);
      document.getElementById("kegForm").classList.toggle("hidden", !on);
      document.getElementById("laporanLock").classList.toggle("hidden", on);
      document.getElementById("monsterLock").classList.toggle("hidden", on);
      document.getElementById("tab-monster").classList.toggle("locked", !on);
      prefillAgent();
      if (on) { document.getElementById("akunNm").textContent = session.name + (session.role === "admin" ? " 🛡️ Admin" : ""); document.getElementById("akunUn").textContent = session.username; }
    }

    function renderAkun() {
      paintAkun();
      if (!session) return;
      const box = document.getElementById("riwayatList");
      const g = {};
      allEntries().filter((e) => !e.remote).forEach((e) => { const k = norm(e.kelurahan) + "|" + norm(e.nama); (g[k] = g[k] || []).push(e); });
      const groups = Object.values(g);
      if (!groups.length) { box.innerHTML = `<div style="color:var(--text-muted);font-size:0.85rem;">Belum ada riwayat. Isi capaian di tab Arena.</div>`; }
      else box.innerHTML = groups.map((a) => {
        a.sort((x, y) => String(y.waktu).localeCompare(String(x.waktu)));
        return `<div class="clay-card-sm" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
            <div><b>${escapeHTML(a[0].nama)}</b><div class="badge-tag" style="margin-top:3px;">📍 ${a[0].kelurahan}</div>${a[0].pemilik ? `<div style="font-size:0.7rem;color:var(--text-muted);margin-top:2px;">👤 ${escapeHTML(a[0].pemilik)}</div>` : ""}</div>
            <div style="text-align:right;"><div class="font-display" style="font-size:1.2rem;font-weight:700;color:var(--primary);">${formatNum(a[0].jumlah_kk)} KK</div>${deltaBadge(a[1] ? a[0].jumlah_kk - a[1].jumlah_kk : null)}</div>
          </div>
          ${a.map((e, i) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 0;border-top:1px dashed var(--border-soft);font-size:0.8rem;">
            <span>${e.waktu} · <b>${formatNum(e.jumlah_kk)}</b> ${e.synced ? "☁️" : "📱"}</span>
            <span style="display:flex;align-items:center;gap:6px;">${a[i + 1] ? deltaBadge(e.jumlah_kk - a[i + 1].jumlah_kk) : ""}
              <button type="button" class="btn btn-ghost btn-sm" onclick="editFromRiwayat('${e.id}')">✏️</button>
              <button type="button" class="btn btn-danger btn-sm" onclick="delRiwayat('${e.id}')">🗑️</button></span></div>`).join("")}
        </div>`;
      }).join("");
    }
    window.editFromRiwayat = (id) => { switchTab("arena"); editAgent(id); };
    window.delRiwayat = async (id) => { if (confirm("Hapus catatan ini?")) { await deleteAgent(id); renderAkun(); } };

    // ---- klaim nama lama setelah mendaftar ----
    // 1 akun = 1 nama: bila akun sudah punya catatan sendiri di daftar, klaim tidak ditawarkan lagi
    const ownsName = () => !!session && allEntries().some((e) => e.akun === session.username);
    window.claimAgent = async (i) => {
      const ag = (window.__rankRows || [])[i];
      if (!ag || !session) return needLogin();
      if (ag.akun) return;
      if (ownsName()) { showToast("Nama Anda sudah ada di daftar, klaim tidak diperlukan lagi", "ℹ️"); return; }
      if (!confirm(`Klaim nama "${ag.nama}" (${ag.kelurahan}) sebagai milik akun @${session.username}?\n\nKlaim HANYA BOLEH 1 KALI dan tidak bisa diubah sendiri. Seluruh catatan tamu atas nama ini akan dipindahkan ke akun Anda. Pastikan ini benar-benar nama Anda; klaim dicatat admin.`)) return;
      try {
        const r = await api("claim", { kelurahan: ag.kelurahan, nama: ag.nama });
        if (!r.success) { showToast(r.message, "⚠️"); return; }
        showToast(`${r.claimed} catatan "${ag.nama}" kini milik akun Anda`, "🙋");
        await loadRemote();
        pullMine().catch(() => {});
      } catch (e) { showToast("Gagal klaim: " + e.message, "⚠️"); }
    };
    let claimHinted = false;
    function suggestClaim() {
      if (!session || claimHinted || ownsName()) return;
      const me = norm(session.name);
      if (agentLatest().some((a) => !a.akun && norm(a.nama) === me)) {
        claimHinted = true;
        showToast("Ada catatan tamu atas nama Anda di peringkat. Tekan 🙋 Klaim agar masuk ke akun.", "🙋");
      }
    }

    // ---- tombol di baris ranking: Update (milik sendiri) | Masuk (belum login) | Chat ke akun Pesaner ----
    const PESANER_PAGE = "https://andu.my.id/pesaner";
    function rowActions(ag, i) {
      let b = "";
      if (!session) b += `<button type="button" class="btn btn-ghost btn-sm" style="white-space:nowrap;" onclick="needLogin()" title="Masuk untuk mengedit capaian">🔐 Masuk</button>`;
      else if (ag.akun && ag.akun === session.username) b += `<button type="button" class="btn btn-primary btn-sm" style="white-space:nowrap;" onclick="updateAgent(${i})" title="Update capaian terbaru">✏️ Update</button>`;
      if (session && !ag.akun && !ownsName()) b += `<button type="button" class="btn btn-orange btn-sm" style="white-space:nowrap;" onclick="claimAgent(${i})" title="Ini nama saya: pindahkan catatan tamu ini ke akun saya">🙋 Klaim</button>`;
      if (ag.akun && (!session || ag.akun !== session.username)) b += `<button type="button" class="btn btn-secondary btn-sm" style="white-space:nowrap;" onclick="chatPesaner(${i})" title="Chat @${escapeHTML(ag.akun)} di Pesaner">💬 Chat</button>`;
      return b ? `<div style="display:flex; flex-direction:column; gap:6px;">${b}</div>` : "";
    }
    window.needLogin = () => { showToast("Masuk dengan akun Pesaner untuk mengedit capaian", "🔐"); switchTab("akun"); };
    // Pesaner (tanpa diubah) memulihkan tab & percakapan terakhir dari localStorage domain yang sama (andu.my.id)
    window.chatPesaner = (i) => {
      const ag = (window.__rankRows || [])[i];
      if (!ag || !ag.akun) return;
      if (!session) return needLogin();
      try {
        localStorage.setItem("pesaner_last_tab_" + session.username, "chat");
        localStorage.setItem("pesaner_last_chat_" + session.username, JSON.stringify({ type: "user", key: ag.akun, name: ag.nama, t: Date.now() }));
      } catch (e) {}
      window.open(PESANER_PAGE, "_blank", "noopener");
    };
    // Update capaian = tambah angka terbaru (riwayat & selisih tetap tercatat); data lama dikoreksi lewat tab Riwayat
    window.updateAgent = (i) => {
      const ag = (window.__rankRows || [])[i];
      if (!ag || !session) return needLogin();
      switchTab("arena");
      resetAgentForm();
      document.getElementById("agentKelurahan").value = ag.kelurahan;
      document.getElementById("agentName").value = ag.nama;
      addUnsurOption(ag.unsur);
      document.getElementById("agentUnsur").value = ag.unsur;
      document.getElementById("agentMonster").value = ag.monster_id || "puffi";
      document.getElementById("agentKK").value = "";
      document.getElementById("agentForm").scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => document.getElementById("agentKK").focus(), 450);
      showToast(`Isi total KK terbaru untuk ${ag.nama} (saat ini ${formatNum(ag.jumlah_kk)})`, "✏️");
    };
    // Ranking selalu segar: refresh tiap 60 detik & saat tab dibuka kembali
    setInterval(() => { if (!document.hidden) loadRemote(); }, 60000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) loadRemote(); });

    // ---- profil / monster ----
    let skipPush = false, pushT = null;
    window.onProfileSaved = (it) => {
      if (!session || skipPush) return;
      clearTimeout(pushT);
      pushT = setTimeout(() => {
        const { selected_monster, monster_nickname, aura, accessory, nama_petugas, kelurahan_default, total_xp, level } = it;
        api("profile", { profile: { selected_monster, monster_nickname, aura, accessory, nama_petugas, kelurahan_default, total_xp, level } }).catch(() => {});
      }, 1500);
    };
    async function pullProfile() {
      const r = await api("profile");
      if (!r.success || !r.profile) { window.onProfileSaved(state.profile); return; }
      const sp = r.profile;
      sp.total_xp = Math.max(sp.total_xp || 0, state.profile.total_xp || 0);
      sp.level = Math.max(sp.level || 1, state.profile.level || 1);
      Object.assign(state.profile, sp);
      skipPush = true; await dbPut("user_profile", state.profile); skipPush = false;
      document.getElementById("agentMonster").value = state.profile.selected_monster || "puffi";
      document.getElementById("agentKelurahan").value = state.profile.kelurahan_default || "Jatisampurna";
      renderCompanionUI(); renderMonsterStudioPicker();
    }

    // ---- kalender (catatan lapangan) ----
    async function syncCal() {
      if (!session) return;
      const pend = state.calendarEvents.filter((e) => e.tipe === "field_note" && !String(e.id).startsWith("cal-init") && (!e.sid || e.synced === false));
      if (!pend.length) return;
      const r = await api("calSave", { entries: pend.map((e) => ({ cid: e.id, sid: e.sid, tanggal: e.tanggal, judul: e.judul, catatan: e.catatan, kelurahan: e.kelurahan, reminder: e.reminder_time || "" })) });
      if (!r.success) throw new Error(r.message);
      for (const s of r.saved) {
        const e = state.calendarEvents.find((x) => x.id === s.cid);
        if (e) { e.sid = s.id; e.synced = true; await dbPut("kalender_kegiatan", e); }
      }
    }
    async function pullCal() {
      const r = await api("calMine");
      if (!r.success) throw new Error(r.message);
      const sids = new Set(state.calendarEvents.map((e) => e.sid).filter(Boolean));
      for (const s of r.entries) if (!sids.has(s.sid)) await dbPut("kalender_kegiatan", { id: "cs-" + s.sid, sid: s.sid, synced: true, tanggal: s.tanggal, judul: s.judul, catatan: s.catatan, kelurahan: s.kelurahan, reminder_time: (s.pemilik && session && s.pemilik !== session.username) ? "" : (s.reminder || ""), pemilik: s.pemilik || "", reminded: false, tipe: "field_note", berita_id: "" });
      state.calendarEvents = await dbGetAll("kalender_kegiatan");
      renderCalendar();
    }

    // ---- pengingat kalender (hanya akun login) ----
    setInterval(async () => {
      if (!session) return;
      const now = Date.now();
      for (const e of state.calendarEvents) {
        if (e.tipe !== "field_note" || !e.reminder_time || e.reminded) continue;
        const t = new Date(e.reminder_time).getTime();
        if (now < t) continue;
        e.reminded = true; await dbPut("kalender_kegiatan", e);
        if (now - t < 864e5) { playTone("alarm"); showToast("⏰ PENGINGAT: " + e.judul, "🔔"); }
      }
    }, 10000);

    // ---- kegiatan + foto ----
    function compressImg(file, max = 1000) {
      return new Promise((res, rej) => {
        const img = new Image(), url = URL.createObjectURL(file);
        img.onload = () => {
          const k = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
          res(c.toDataURL("image/jpeg", 0.72).split(",")[1]);
        };
        img.onerror = () => rej(new Error("Foto tidak bisa dibaca"));
        img.src = url;
      });
    }
    async function loadKeg() {
      const box = document.getElementById("kegList");
      try {
        const r = await api("kegAll"); if (!r.success) throw new Error(r.message);
        const f = document.getElementById("kegFilter").value;
        const rows = r.entries.filter((k) => !f || k.kelurahan === f);
        box.innerHTML = rows.length ? rows.map((k) => `
          <div class="clay-card-sm" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
              <div><b>${escapeHTML(k.judul)}</b><div style="font-size:0.74rem;color:var(--text-muted);">${k.tanggal} · 📍 ${k.kelurahan} · ✍️ ${escapeHTML(k.penulis || "-")}</div></div>
              ${k.mine ? `<button type="button" class="btn btn-danger btn-sm" onclick="delKeg('${k.sid}')">🗑️</button>` : ""}
            </div>
            ${k.deskripsi ? `<div style="font-size:0.84rem;margin-top:6px;">${escapeHTML(k.deskripsi)}</div>` : ""}
            ${k.foto_id ? `<a href="https://drive.google.com/file/d/${k.foto_id}/view" target="_blank" rel="noopener"><img loading="lazy" alt="Foto kegiatan" src="https://drive.google.com/thumbnail?id=${k.foto_id}&sz=w800" style="width:100%;max-height:320px;object-fit:cover;border-radius:14px;margin-top:8px;" /></a>` : ""}
          </div>`).join("") : `<div style="color:var(--text-muted);font-size:0.85rem;">Belum ada laporan kegiatan.</div>`;
      } catch (e) { box.textContent = "Gagal memuat laporan: " + e.message; }
    }
    document.getElementById("kegFilter").addEventListener("change", loadKeg);
    window.delKeg = async (id) => { if (!confirm("Hapus kegiatan ini?")) return; const r = await api("kegDel", { id }); if (!r.success) showToast(r.message, "⚠️"); loadKeg(); };
    document.getElementById("kegTgl").value = localNow().slice(0, 10);
    document.getElementById("kegForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!session) { showToast("Masuk akun untuk membuat laporan", "🔐"); return; }
      const btn = document.getElementById("kegBtn"); btn.disabled = true;
      try {
        const f = document.getElementById("kegFoto").files[0];
        const r = await api("kegSave", {
          entry: { cid: "k" + Date.now(), tanggal: document.getElementById("kegTgl").value, kelurahan: document.getElementById("kegKel").value, judul: document.getElementById("kegJudul").value.trim(), deskripsi: document.getElementById("kegDesk").value.trim() },
          foto: f ? await compressImg(f) : ""
        });
        if (!r.success) throw new Error(r.message);
        document.getElementById("kegForm").reset(); document.getElementById("kegTgl").value = localNow().slice(0, 10);
        showToast("Kegiatan tersimpan", "📸"); loadKeg();
      } catch (err) { showToast("Gagal: " + err.message, "⚠️"); }
      btn.disabled = false;
    });

    let akunMode = "login";
    function setAkunMode(m) {
      akunMode = m;
      document.getElementById("akunNBox").classList.toggle("hidden", m === "login");
      document.getElementById("akunPHint").classList.toggle("hidden", m === "login");
      document.getElementById("akunModeLogin").className = "btn btn-sm " + (m === "login" ? "btn-primary" : "btn-ghost");
      document.getElementById("akunModeReg").className = "btn btn-sm " + (m === "register" ? "btn-primary" : "btn-ghost");
      document.getElementById("akunSubmit").textContent = m === "login" ? "Masuk" : "Daftar & Masuk";
      document.getElementById("akunP").autocomplete = m === "login" ? "current-password" : "new-password";
      akunMsg("");
    }
    async function purgeSynced() {
      for (const a of state.agents.filter((x) => x.sid)) await dbDelete("capaian_agen", a.id);
      for (const c of state.calendarEvents.filter((x) => x.sid)) await dbDelete("kalender_kegiatan", c.id);
      state.agents = await dbGetAll("capaian_agen");
      state.calendarEvents = await dbGetAll("kalender_kegiatan");
    }
    async function akunDo() {
      const kind = akunMode;
      const name = document.getElementById("akunN").value.replace(/\s+/g, " ").trim();
      const username = document.getElementById("akunU").value.trim().toLowerCase().replace(/\s+/g, "");
      const password = document.getElementById("akunP").value;
      if (!username || !password) { akunMsg("Isi username dan password", false); return; }
      if (kind === "register") {
        if (name.length < 2) { akunMsg("Nama lengkap wajib diisi untuk pendaftaran", false); return; }
        if (password.length < 6) { akunMsg("Password minimal 6 karakter", false); return; }
      }
      akunMsg("");
      setAkunLoading(true, kind === "register" ? "Mendaftarkan akun Pesaner…" : "Memeriksa akun…");
      try {
        if (kind === "register") {
          const r0 = await api("register", { name, username, password });
          if (!r0.success) { akunMsg(r0.message, false); return; }
          setAkunLoading(true, "Akun dibuat, sedang masuk…");
        }
        const r = await api("login", { username, password });
        if (!r.success) { akunMsg(r.message, false); return; }
        setSession({ token: r.token, username: r.user.username, name: r.user.name, role: r.user.role || "user" });
        { // perangkat dipakai bergantian: salinan data akun sebelumnya dibuang, lalu diambil ulang dari server
          let lu = null; try { lu = localStorage.getItem("plq_last_user"); } catch (e) {}
          if (lu !== r.user.username) await purgeSynced();
          try { localStorage.setItem("plq_last_user", r.user.username); } catch (e) {}
        }
        setAkunLoading(true, "Berhasil masuk. Mengambil data Anda…");
        try { await syncPending(); await pullMine(); await pullProfile(); await syncCal(); await pullCal(); } catch (e) { showToast("Sinkron gagal: " + e.message, "⚠️"); }
        document.getElementById("akunP").value = "";
        loadRemote(); renderAkun(); loadKeg();
        akunMsg(kind === "register" ? "Akun Pesaner dibuat & Anda sudah masuk." : "Berhasil masuk. Riwayat disinkronkan.", true);
      } catch (e) { akunMsg(e.message, false); }
      finally { setAkunLoading(false); }
    }
    document.getElementById("akunSubmit").addEventListener("click", akunDo);
    document.getElementById("akunModeLogin").addEventListener("click", () => setAkunMode("login"));
    document.getElementById("akunModeReg").addEventListener("click", () => setAkunMode("register"));
    document.getElementById("akunSync").addEventListener("click", async () => {
      akunMsg(""); setAkunLoading(true, "Menyinkronkan data…");
      try { await syncPending(); await pullMine(); await pullProfile(); await syncCal(); await pullCal(); loadRemote(); renderAkun(); akunMsg("Sinkronisasi selesai.", true); }
      catch (e) {
        if (/login|Sesi/i.test(e.message)) { setSession(null); paintAkun(); }
        akunMsg(e.message, false);
      } finally { setAkunLoading(false); }
    });
    document.getElementById("akunOutBtn").addEventListener("click", async () => {
      try { await api("logout"); } catch (e) {}
      setSession(null);
      for (const a of state.agents.filter((x) => x.synced)) await dbDelete("capaian_agen", a.id);
      for (const c of state.calendarEvents.filter((x) => x.sid)) await dbDelete("kalender_kegiatan", c.id);
      state.calendarEvents = await dbGetAll("kalender_kegiatan"); renderCalendar(); // jangan tertinggal di perangkat bersama
      state.agents = await dbGetAll("capaian_agen");
      renderArenaStatsAndLeaderboard(); renderAkun(); akunMsg("Anda sudah keluar.", true);
    });

    /* ==========================================================================
       BACKSOUND MP3 (loop, autoplay, mengikuti tombol 🔊/🔇)
       File: backsound.mp3 (satu folder dengan perlinsos.html)
       ========================================================================== */
    const BGM_SRC = "backsound.mp3";
    const BGM_VOLUME = 0.5; // 0.0 - 1.0
    const bgm = new Audio(BGM_SRC);
    bgm.loop = true;
    bgm.preload = "auto";
    bgm.volume = BGM_VOLUME;
    bgm.addEventListener("error", () => console.warn("BGM: backsound.mp3 tidak ditemukan / gagal dimuat"));
    let bgmWant = false, bgmGestureBound = false;

    function bindBgmGesture() {
      if (bgmGestureBound) return;
      bgmGestureBound = true;
      // Browser memblokir autoplay bersuara sebelum ada interaksi; mulai otomatis di interaksi pertama.
      const evs = ["pointerdown", "touchstart", "keydown", "click"];
      const unlock = () => {
        if (!bgmWant) return;
        bgm.play().then(() => {
          evs.forEach((ev) => window.removeEventListener(ev, unlock, true));
          bgmGestureBound = false;
        }).catch(() => {});
      };
      evs.forEach((ev) => window.addEventListener(ev, unlock, true));
    }

    function syncBgm(on) {
      bgmWant = on;
      if (on) {
        const pr = bgm.play();
        if (pr && pr.catch) pr.catch(() => bindBgmGesture());
      } else {
        bgm.pause();
      }
    }

    /* ==========================================================================
       ARENA BALAP LIVE (pseudo-3D, monster partner, salip di tikungan & lurusan)
       ========================================================================== */
    (function () {
      const cv = document.getElementById("raceCv"), card = document.getElementById("raceCard"), sel = document.getElementById("raceSel");
      if (!cv) return;
      const TAGS = { tabrak: ["💥", "#ff4d6d"], gesek: ["⚡", "#ff9f43"], terjatuh: ["😵", "#6c757d"], bangkit: ["🙌", "#1dd1a1"], motor: ["🔧", "#8d6e63"], brrm: ["🔥", "#ff7f50"] }, FORMT = 2.4, JUR = ["Jurus Awan Kilat", "Jurus Pusaran Nitro", "Jurus Roket Pamor"], BCOL = ["#ff3b5c", "#2d7dff", "#ffc400"], ctx = cv.getContext("2d"), A = 1.2, RR = 0.75, HW = 0.27, LT = 4 * A + 2 * Math.PI * RR, D = 2.5, DUR = 16, SP = 0.045;
      const R = { sel: 0, user: false, sig: "", rac: [], t: 0, fin: false, ban: "", banT: 0, live: "", jc: 0, crashN: 0, bkN: 0, ft: 0, fx: [], cd: {}, shake: 0, vis: true, imgs: {}, opts: "" };
      const key = (a) => a.kelurahan + "|" + a.nama, sm = (x) => x * x * (3 - 2 * x), lerp = (a, b, t) => a + (b - a) * t;

      function pathAt(u) {
        u = ((u % 1) + 1) % 1; let s = u * LT; const arc = Math.PI * RR;
        if (s < 2 * A) return { x: -A + s, z: RR, hx: 1, hz: 0, c: 0 };
        s -= 2 * A;
        if (s < arc) { const th = Math.PI / 2 - s / RR; return { x: A + RR * Math.cos(th), z: RR * Math.sin(th), hx: Math.sin(th), hz: -Math.cos(th), c: 1 }; }
        s -= arc;
        if (s < 2 * A) return { x: A - s, z: -RR, hx: -1, hz: 0, c: 0 };
        s -= 2 * A;
        const th = -Math.PI / 2 - s / RR; return { x: -A + RR * Math.cos(th), z: RR * Math.sin(th), hx: Math.sin(th), hz: -Math.cos(th), c: 1 };
      }
      const ptL = (u, off) => { const p = pathAt(u); return { x: p.x + p.hz * off, z: p.z - p.hx * off, hx: p.hx, hz: p.hz, c: p.c }; };
      const pj = (x, z, W, H) => { const S = W / 4.5, ps = 1 + z * 0.16; return { x: W / 2 + x * S * ps, y: H * 0.6 + z * S * 0.62, s: S * ps }; };

      function monImg(id) {
        if (R.imgs[id]) return R.imgs[id];
        const im = new Image();
        try {
          const m = MONSTERS[id] || MONSTERS.puffi;
          const svg = m.svg().replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"').replace('width="100%" height="100%"', 'width="160" height="160"');
          im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
        } catch (e) {}
        return (R.imgs[id] = im);
      }

      // jarak akhir antar motor sebanding selisih KK: seri = hampir menempel, selisih jauh = terpaut jauh (maks 0,3 putaran per pasang)
      const finalGaps = (g) => { const o = [0]; for (let i = 1; i < g.length; i++) o.push(o[i - 1] - (0.03 + 0.27 * (1 - Math.exp(-Math.max(0, Number(g[i - 1].jumlah_kk) - Number(g[i].jumlah_kk)) / 15)))); return o; };
      function start(group, prevKeys) {
        const fg = finalGaps(group), mgs = group.map((_, i) => Math.min(i > 0 ? fg[i - 1] - fg[i] : 9, i < group.length - 1 ? fg[i] - fg[i + 1] : 9));
        const keys = group.map(key), prev = prevKeys && prevKeys.length === keys.length && keys.every((k) => prevKeys.includes(k)) ? prevKeys : keys.slice().reverse();
        R.rac = group.map((a, i) => ({
          k: key(a), col: BCOL[i % 3], nos: 0, form: 0, jt: 0, jur: "", cu: -1, bu: -1, sc: 0, scs: 0, tag: "", tagT: 0, sx: 0, sy: 0, nama: a.nama, kk: a.jumlah_kk, mon: a.monster_id || "puffi",
          g0: -prev.indexOf(key(a)) * SP, g1: fg[i], amp: (0.05 + 0.02 * ((i * 7) % 3)) * Math.max(0.2, 1 - mgs[i] / 0.25), f: 1.5 + ((i * 5) % 3) * 0.5, ph: i * 2.1, lane: 0, p: 0
        }));
        R.t = 0; R.fin = false; R.ban = ""; R.crashN = 0; R.bkN = 0; R.ft = 0; R.fx = []; R.cd = {}; R.shake = 0; R.live = keys.join();
        R.sig = keys.join();
      }

      window.raceUpdate = function (force) {
        const rows = window.__rankRows || [];
        if (rows.length < 2) { card.classList.add("hidden"); R.rac = []; R.sig = ""; return; }
        card.classList.remove("hidden");
        const n = rows.length - 1, gaps = [];
        for (let i = 0; i < n; i++) gaps.push(Number(rows[i].jumlah_kk) - Number(rows[i + 1].jumlah_kk));
        if (!R.user) R.sel = gaps.indexOf(Math.min(...gaps.slice(0, 10)));
        if (R.sel >= n) R.sel = 0;
        const html = gaps.map((g, i) => `<option value="${i}">#${i + 1} vs #${i + 2} · selisih ${g} KK${g <= 15 ? " 🔥" : ""}</option>`).join("");
        if (html !== R.opts) { sel.innerHTML = html; R.opts = html; }
        sel.value = String(R.sel);
        const group = rows.slice(R.sel, R.sel + 3), sig = group.map(key).join();
        if (force || sig !== R.sig) {
          const prev = R.rac.length ? R.rac.slice().sort((a, b) => b.p - a.p).map((r) => r.k) : null;
          start(group, force === "fresh" ? null : prev);
        } else { const fg = finalGaps(group); group.forEach((a, i) => { const r = R.rac.find((x) => x.k === key(a)); if (r) { r.kk = a.jumlah_kk; r.mon = a.monster_id || "puffi"; r.g1 = fg[i]; } }); }
      };
      sel.addEventListener("change", () => { R.sel = +sel.value; R.user = true; R.rac = []; R.sig = ""; window.raceUpdate(true); });
      document.getElementById("raceReplay").addEventListener("click", () => window.raceUpdate("fresh"));
      if ("IntersectionObserver" in window) new IntersectionObserver((e) => { R.vis = e[0].isIntersecting; }).observe(cv);

      function step(dt) {
        R.t += dt;
        const tau = R.t / DUR, ts = Math.min(1, tau);
        R.rac.forEach((r) => {
          r.nos = Math.max(0, r.nos - dt); r.form = Math.max(0, r.form - dt); r.sc = Math.max(0, r.sc - dt); r.tagT = Math.max(0, r.tagT - dt);
          if (r.cu >= 0) {                       // alur cerita: jatuh -> terkapar -> bangkit -> berjuang lagi
            const pc = r.cu; r.cu += dt;
            if (pc < 2.4 && r.cu >= 2.4) { r.tag = "bangkit!"; r.tagT = 1.3; R.ban = `🙌 ${r.nama.split(" ")[0]} bangkit lagi!`; R.banT = 2; }
            if (pc < 3.4 && r.cu >= 3.4) { r.tag = "berjuang lagi!"; r.tagT = 2.6; r.nos = 2.4; R.ban = `💪 ${r.nama.split(" ")[0]} berjuang mengejar!`; R.banT = 2.4; }
            if (r.cu > 6.4) r.cu = -1;
          }
          if (r.bu >= 0) {                       // alur cerita: sputter -> mogok -> starter -> menyala -> mengejar
            const pb = r.bu; r.bu += dt;
            if (pb < 2.8 && r.bu >= 2.8) { r.tag = "brrm! nyala lagi"; r.tagT = 1.2; R.ban = `🔧 Motor ${r.nama.split(" ")[0]} menyala lagi!`; R.banT = 2; }
            if (pb < 3.6 && r.bu >= 3.6) { r.tag = "berjuang lagi!"; r.tagT = 2.6; r.nos = 2.4; R.ban = `💪 ${r.nama.split(" ")[0]} tancap gas mengejar!`; R.banT = 2.4; }
            if (r.bu > 6.4) r.bu = -1;
          }
          let gap = lerp(r.g0, r.g1, sm(ts)) + (ts >= 1 ? 0 : r.amp * Math.sin(6.283 * r.f * ts + r.ph) * Math.sin(Math.PI * ts));
          if (ts >= 1) { if (r.gc === undefined) r.gc = r.g1; r.gc += (r.g1 - r.gc) * Math.min(1, dt * 1.5); gap = r.gc; } // jarak menyesuaikan pelan bila selisih KK berubah
          const u = r.cu, pen = u < 0 ? 0 : u < 1 ? 0.06 * sm(u) : u < 2.4 ? 0.06 + 0.14 * ((u - 1) / 1.4) : u < 3.4 ? 0.2 : 0.2 * (1 - sm(Math.min(1, (u - 3.4) / 3)));
          const ub = r.bu, penB = ub < 0 ? 0 : ub < 0.8 ? 0.04 * sm(ub / 0.8) : ub < 2.8 ? 0.04 + 0.12 * ((ub - 0.8) / 2) : ub < 3.6 ? 0.16 : 0.16 * (1 - sm(Math.min(1, (ub - 3.6) / 2.8)));
          r.p = D * tau + gap - Math.max(pen, penB);
        });
        if (tau >= 1 && !R.fin) { R.fin = true; const w = R.rac.slice().sort((a, b) => b.p - a.p)[0]; if (w) { w.nos = 1.6; w.form = FORMT; w.jt = 0; w.jur = "Jurus Pemimpin!"; } }
        R.rac.forEach((r, i) => { // jalur samping saat bersalipan
          let tg = 0;
          R.rac.forEach((o, j) => {
            if (i === j) return; const d = o.p - r.p;
            if (Math.abs(d) < 0.07) { const sd = (Math.min(i, j) + Math.max(i, j)) % 2 ? 1 : -1; tg += d > 0 ? sd * 0.85 : -sd * 0.3; }
          });
          if (r.sc > 0) tg = r.scs; r.lane += (Math.max(-1, Math.min(1, tg)) - r.lane) * Math.min(1, dt * 5);
        });
        for (let i = 0; i < R.rac.length; i++) for (let j = i + 1; j < R.rac.length; j++) { // gesekan di jalur yang sama
          const a = R.rac[i], b = R.rac[j], kk = i + "-" + j; R.cd[kk] = (R.cd[kk] || 0) - dt;
          if (R.cd[kk] <= 0 && Math.abs(a.p - b.p) < 0.03 && a.cu < 0 && b.cu < 0 && a.bu < 0 && b.bu < 0 && R.t > 1 && R.t < DUR - 1.5 && Math.random() < dt * 2) {
            R.cd[kk] = 3.5; a.sc = b.sc = 0.7; a.scs = 0.15; b.scs = -0.15; R.fx.push({ a, b, t: 0.7, k: "s" }); R.shake = Math.max(R.shake, 0.35);
            const bh = a.p < b.p ? a : b; bh.tag = "gesekan!"; bh.tagT = 1.1;
          }
        }
        if (R.bkN < 1 && R.t > 2 && R.t < DUR - 7.2 && R.rac.length > 1 && !R.rac.some((x) => x.cu >= 0 || x.bu >= 0) && Math.random() < dt * 0.1) { // motor mogok
          const v = R.rac[(Math.random() * R.rac.length) | 0]; R.bkN++; v.bu = 0; v.nos = 0; v.form = 0; v.tag = "motor mogok!"; v.tagT = 2.4;
          R.ban = `🔧 Yah, motor ${v.nama.split(" ")[0]} mogok!`; R.banT = 2.6;
        }
        const ord = R.rac.slice().sort((a, b) => b.p - a.p), live = ord.map((r) => r.k).join();
        if (live !== R.live && !R.fin && tau > 0.04) {
          const prev = R.live.split(","); const up = ord.find((r, i) => prev.indexOf(r.k) > i);
          if (up) { const was = prev[prev.indexOf(up.k) - 1]; const lo = R.rac.find((r) => r.k === was); const busy = (x) => x && (x.cu >= 0 || x.bu >= 0);
          if (busy(up) || busy(lo)) { /* pembalap yang jatuh disalip: tanpa efek jurus */ }
          else if (lo && R.crashN < 1 && R.t > 1.2 && R.t < DUR - 7.2 && Math.random() < 0.65) { // tabrakan -> terjatuh
            R.crashN++; lo.cu = 0; lo.nos = 0; lo.form = 0; lo.tag = "terjatuh..."; lo.tagT = 2.2; up.tag = "tabrakan!"; up.tagT = 1.4;
            up.sc = lo.sc = 0.5; up.scs = 0.1; lo.scs = -0.1; R.fx.push({ a: up, b: lo, t: 0.9, k: "h" }); R.shake = 1;
            R.ban = `💥 Tabrakan! ${up.nama.split(" ")[0]} menyenggol ${lo.nama.split(" ")[0]}, terjatuh!`; R.banT = 2.8;
          } else { R.jc = (R.jc + 1) % 3; up.nos = 1.8; up.form = FORMT; up.jt = R.jc; up.jur = JUR[R.jc]; R.ban = `🔥 ${up.nama.split(" ")[0]} menyalip ${lo ? lo.nama.split(" ")[0] : ""} · ${up.jur}!`; R.banT = 2.3; }
        }
        }
        R.live = live; if (R.fin) R.ft += dt; if (R.banT > 0) R.banT -= dt; R.fx.forEach((x) => { x.t -= dt; }); R.fx = R.fx.filter((x) => x.t > 0);
      }

      function pill(txt, x, y, bg, fg) {
        ctx.font = "bold 11px sans-serif"; const w = ctx.measureText(txt).width + 12;
        ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - w / 2, y - 9, w, 18, 9) : ctx.rect(x - w / 2, y - 9, w, 18); ctx.fill();
        ctx.fillStyle = fg; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x, y + 1);
      }

      function bubble(txt, x, y, sc) {
        ctx.font = "bold 11px sans-serif"; const w = ctx.measureText(txt).width + 16;
        ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = "#fff"; ctx.strokeStyle = "#6C5CE7"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-w / 2, -26, w, 22, 10) : ctx.rect(-w / 2, -26, w, 22); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-5, -5); ctx.lineTo(0, 3); ctx.lineTo(5, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.fillRect(-4, -7, 8, 3);
        ctx.fillStyle = "#2d2a55"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, 0, -15); ctx.restore();
      }

      function draw() {
        const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
        if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.setLineDash([]);
        if (R.shake > 0) { ctx.translate((Math.random() - 0.5) * 7 * R.shake, (Math.random() - 0.5) * 7 * R.shake); R.shake = Math.max(0, R.shake - 0.03); }
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#bfe9ff"); g.addColorStop(0.32, "#d9f7e4"); g.addColorStop(1, "#8fd9a8");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        const N = 120, ring = (off) => { for (let i = 0; i <= N; i++) { const q = ptL(i / N, off), c = pj(q.x, q.z, W, H); i ? ctx.lineTo(c.x, c.y) : ctx.moveTo(c.x, c.y); } ctx.closePath(); };
        ctx.fillStyle = "#3b4059"; ctx.beginPath(); ring(HW); ring(-HW); ctx.fill("evenodd");
        [HW, -HW].forEach((off) => { ctx.beginPath(); ring(off); ctx.lineWidth = 4; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.setLineDash([9, 9]); ctx.strokeStyle = "#ff4d6d"; ctx.stroke(); ctx.setLineDash([]); });
        ctx.beginPath(); ring(0); ctx.setLineDash([10, 14]); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.stroke(); ctx.setLineDash([]);
        const f0 = pj(ptL(0.05, HW).x, ptL(0.05, HW).z, W, H), f1 = pj(ptL(0.05, -HW).x, ptL(0.05, -HW).z, W, H);
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(f0.x, f0.y); ctx.lineTo(f1.x, f1.y); ctx.stroke();
        ctx.setLineDash([6, 6]); ctx.strokeStyle = "#111"; ctx.stroke(); ctx.setLineDash([]);

        const ord = R.rac.slice().sort((a, b) => b.p - a.p), tm = performance.now() / 1000;
        const items = R.rac.map((r) => { const q = ptL(0.05 + r.p, r.lane * HW * 0.7); return { r, q, pos: q }; }).sort((a, b) => a.q.z - b.q.z);
        items.forEach(({ r, q }) => {
          const c = pj(q.x, q.z, W, H), sz = c.s * 0.5, dir = q.hx >= 0 ? 1 : -1, bob = Math.abs(Math.sin(tm * 9 + r.ph)) * sz * 0.03 * (R.fin ? 0.5 : 1) + (R.fin && ord[0] === r ? Math.abs(Math.sin(tm * 4)) * sz * 0.16 : 0);
          ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(c.x, c.y + 2, sz * 0.55, sz * 0.09, 0, 0, 7); ctx.fill();
          const wr = sz * 0.17, spin = (r.bu >= 0.8 && r.bu < 2.8) ? r.ph : tm * (R.fin ? 6 : 16) + r.ph;
          const f = r.form > 0 ? 1 - r.form / FORMT : 0, e = r.form > 0 ? Math.sin(Math.PI * f) : 0, nb = Math.min(1, r.nos / 0.4);
          if ((!R.fin || nb) && r.cu < 0 && r.bu < 0) { // garis kecepatan (lebih panjang & biru saat NOS)
            ctx.strokeStyle = nb ? "rgba(120,225,255,.9)" : "rgba(255,255,255,.6)"; ctx.lineWidth = nb ? 3 : 2;
            for (let k = 0; k < (nb ? 6 : 3); k++) { const yy = c.y - sz * (0.15 + 0.12 * k); ctx.beginPath(); ctx.moveTo(c.x - dir * sz * 0.6, yy); ctx.lineTo(c.x - dir * sz * (0.95 + 0.1 * k + nb * 0.8), yy); ctx.stroke(); }
          }
          const cu = r.cu, fp = Math.min(1, Math.max(0, cu)), rp = cu >= 2.4 ? sm(Math.min(1, cu - 2.4)) : 0;
          let bikeRot = 0, mOffX = 0, mOffY = 0, mRot = 0, dizzy = false;
          if (cu >= 0 && cu < 1) { bikeRot = 1.45 * sm(fp); mOffX = 0.7 * sz * fp; mOffY = 0.34 * sz * fp - sz * 1.1 * Math.sin(Math.PI * fp); mRot = 7.85 * fp; }
          else if (cu >= 1 && cu < 2.4) { bikeRot = 1.45; mOffX = 0.7 * sz; mOffY = 0.34 * sz; mRot = 1.57; dizzy = true; }
          else if (cu >= 2.4 && cu < 3.4) { bikeRot = 1.45 * (1 - rp); mOffX = 0.7 * sz * (1 - rp); mOffY = 0.34 * sz * (1 - rp); mRot = 1.57 * (1 - rp) + Math.sin(cu * 18) * 0.15 * (1 - rp); }
          if (cu < 0 && r.bu >= 0.8 && r.bu < 2.8) mRot = Math.sin(tm * 6) * 0.14; // monster garuk kepala saat mogok
          const crashT = () => { if (bikeRot) { ctx.translate(sz * 0.4 * (cu < 1 ? sm(fp) : 1 - rp), 0); ctx.rotate(bikeRot); } };
          r.sx = c.x; r.sy = c.y;
          if (e) { // aura transformasi
            const ag = ctx.createRadialGradient(c.x, c.y - sz * 0.55, 0, c.x, c.y - sz * 0.55, sz * (0.9 + 0.15 * Math.sin(tm * 12)));
            ag.addColorStop(0, "rgba(255,240,120," + (0.75 * e) + ")"); ag.addColorStop(0.6, "rgba(255,120,200," + (0.35 * e) + ")"); ag.addColorStop(1, "rgba(255,120,200,0)");
            ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(c.x, c.y - sz * 0.55, sz * 1.05, 0, 7); ctx.fill();
          }
          ctx.save(); ctx.translate(c.x, c.y - bob); ctx.rotate(-0.34 * q.c * dir); ctx.scale(dir, 1);
          if (r.bu >= 0 && r.bu < 0.8) ctx.translate((Math.random() - 0.5) * 3, 0); // motor tersendat
          if (e && r.jt === 0) { ctx.translate(-0.4 * sz, -wr); ctx.rotate(-0.55 * e); ctx.translate(0.4 * sz, wr); } // jurus wheelie
          if (e && r.jt === 2) ctx.scale(1 + 0.2 * e, 1 - 0.06 * e);                                                    // jurus dash (melar)
          if (cu >= 0 && cu < 1.6) { ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-0.2 * sz + k * 6, -2); ctx.lineTo(-0.45 * sz - k * 7, -8 - k * 4); ctx.stroke(); } } // percikan seret
          ctx.save(); crashT();
          if (q.c && !R.fin) { ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-0.4 * sz - k * 4, -2 - k * 2); ctx.lineTo(-0.55 * sz - k * 8, 1 + k * 2); ctx.stroke(); } } // percikan tikungan
          [-0.4, 0.4].forEach((wx) => {
            ctx.fillStyle = "#15151f"; ctx.beginPath(); ctx.arc(wx * sz, -wr, wr, 0, 7); ctx.fill();
            ctx.strokeStyle = "#c9ccd8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(wx * sz, -wr, wr * 0.62, 0, 7); ctx.stroke();
            ctx.lineWidth = 1.5; for (let k = 0; k < 3; k++) { const a = spin + k * 1.047; ctx.beginPath(); ctx.moveTo(wx * sz - Math.cos(a) * wr * 0.6, -wr - Math.sin(a) * wr * 0.6); ctx.lineTo(wx * sz + Math.cos(a) * wr * 0.6, -wr + Math.sin(a) * wr * 0.6); ctx.stroke(); }
          });
          ctx.strokeStyle = "#8a8fa6"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0.4 * sz, -wr); ctx.lineTo(0.33 * sz, -0.42 * sz); ctx.moveTo(-0.4 * sz, -wr); ctx.lineTo(-0.05 * sz, -0.26 * sz); ctx.stroke();
          ctx.fillStyle = "#2a2a3a"; ctx.beginPath(); ctx.ellipse(0.02 * sz, -0.2 * sz, 0.16 * sz, 0.07 * sz, 0, 0, 7); ctx.fill();
          ctx.fillStyle = r.col; ctx.beginPath();
          ctx.moveTo(-0.55 * sz, -0.4 * sz); ctx.quadraticCurveTo(-0.3 * sz, -0.5 * sz, 0.05 * sz, -0.42 * sz); ctx.lineTo(0.1 * sz, -0.3 * sz); ctx.lineTo(-0.32 * sz, -0.26 * sz); ctx.closePath(); ctx.fill();
          if (nb) { // NOS: api knalpot biru-oranye
            const L = sz * (0.55 + 0.25 * Math.sin(tm * 45 + r.ph)) * nb, fx = -0.56 * sz, fy = -0.3 * sz;
            [[1, "rgba(255,140,40,0)"], [0.6, "rgba(255,255,255,0)"]].forEach(([k, endc], n) => {
              const gr = ctx.createLinearGradient(fx, 0, fx - L * k, 0);
              gr.addColorStop(0, n ? "rgba(255,255,255,.95)" : "rgba(255,170,60,.9)"); gr.addColorStop(n ? 0.5 : 0.35, n ? "rgba(90,200,255,.9)" : "rgba(255,110,30,.7)"); gr.addColorStop(1, endc);
              ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(fx, fy - sz * (n ? 0.04 : 0.08)); ctx.lineTo(fx - L * k, fy + Math.sin(tm * 60 + n) * sz * 0.03); ctx.lineTo(fx, fy + sz * (n ? 0.04 : 0.08)); ctx.closePath(); ctx.fill();
            });
            ctx.fillStyle = "rgba(255,220,120,.9)"; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(fx - L * (0.6 + 0.25 * k) - Math.sin(tm * 30 + k) * 3, fy + Math.sin(tm * 25 + k * 2) * sz * 0.08, 2, 0, 7); ctx.fill(); }
          }
          ctx.restore();
          const im = monImg(r.mon), ms = sz * 0.8; // monster pembalap (berubah bentuk saat jurus)
          ctx.save(); ctx.translate(-0.06 * sz + mOffX, -0.3 * sz - ms * 0.45 + mOffY); if (mRot) ctx.rotate(mRot);
          if (e) { if (r.jt === 1) ctx.rotate(6.283 * sm(f)); const sc = 1 + 0.3 * e; ctx.scale(sc * (1 + 0.12 * Math.sin(f * 30) * e), sc * (1 - 0.12 * Math.sin(f * 30) * e)); if ("filter" in ctx) ctx.filter = "hue-rotate(" + ((e * 220) | 0) + "deg) saturate(" + (1 + e).toFixed(2) + ")"; }
          if (im.complete && im.naturalWidth) ctx.drawImage(im, -ms / 2, -ms * 0.45, ms, ms);
          else { ctx.fillStyle = "#ff8ec7"; ctx.beginPath(); ctx.arc(0, 0, sz * 0.3, 0, 7); ctx.fill(); }
          ctx.restore();
          if (dizzy) { ctx.fillStyle = "#ffd166"; for (let k = 0; k < 3; k++) { const a = tm * 7 + k * 2.09; ctx.beginPath(); ctx.arc(-0.06 * sz + mOffX + Math.cos(a) * sz * 0.3, -0.3 * sz + mOffY - sz * 0.55 + Math.sin(a) * sz * 0.1, 3, 0, 7); ctx.fill(); } } // bintang pusing
          if (e) { ctx.fillStyle = "#fff6a8"; for (let k = 0; k < 6; k++) { const a = tm * 6 + k * 1.047, rr = sz * (0.5 + 0.1 * Math.sin(tm * 9 + k)); ctx.beginPath(); ctx.arc(-0.06 * sz + Math.cos(a) * rr, -0.6 * sz + Math.sin(a) * rr * 0.8, 2.5 * e + 0.5, 0, 7); ctx.fill(); } }
          ctx.save(); crashT();
          ctx.fillStyle = r.col; ctx.beginPath();
          ctx.moveTo(0.08 * sz, -0.3 * sz); ctx.lineTo(0.2 * sz, -0.5 * sz); ctx.lineTo(0.52 * sz, -0.36 * sz); ctx.lineTo(0.5 * sz, -0.24 * sz); ctx.lineTo(0.3 * sz, -0.2 * sz); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(190,235,255,.9)"; ctx.beginPath(); ctx.moveTo(0.2 * sz, -0.5 * sz); ctx.lineTo(0.3 * sz, -0.62 * sz); ctx.lineTo(0.38 * sz, -0.43 * sz); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0.34 * sz, -0.3 * sz, sz * 0.06, 0, 7); ctx.fill();
          ctx.restore();
          ctx.restore();
          if (r.bu >= 0 && r.bu < 3.6) { for (let k = 0; k < 5; k++) { const t = (tm * 0.7 + k / 5) % 1; ctx.fillStyle = "rgba(95,95,105," + (0.55 * (1 - t)).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(c.x + dir * (0.02 * sz + Math.sin(t * 6 + k) * 4), c.y - bob - sz * (0.3 + 0.8 * t), 4 + t * 12, 0, 7); ctx.fill(); } } // asap mesin
          if (r.bu >= 2.8 && r.bu < 3.6) { ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(c.x - dir * sz * 0.55, c.y - sz * 0.3); ctx.lineTo(c.x - dir * (sz * 0.55 + 8 + k * 5), c.y - sz * 0.3 + (k - 1.5) * 5); ctx.stroke(); } } // letupan starter
          const idx = ord.indexOf(r), rk = R.sel + idx + 1;
          pill(`#${rk} ${r.nama.split(" ")[0].slice(0, 11)}`, c.x, c.y - bob - sz * 1.12 - 8, rk === R.sel + 1 ? "#FECA57" : "rgba(255,255,255,.92)", "#2d2a55");
          if (r.tagT > 0) { const tk = Object.keys(TAGS).find((k) => r.tag.startsWith(k)), tv = TAGS[tk] || ["💪", "#6C5CE7"]; pill(tv[0] + " " + r.tag, c.x, c.y - bob - sz * 1.12 - 30, tv[1], "#fff"); }
          if (r.form > 0) pill(`⚡ ${r.jur}`, c.x, c.y - bob - sz * 1.12 - (r.tagT > 0 ? 52 : 30), "#6C5CE7", "#fff");
          if (R.fin) { // loop obrolan di akhir: pemimpin bersorak, yang di belakang memanggil
            const ph = R.ft % 5; let loc = -1, txt = "";
            if (idx === 0) { if (ph < 2.4) { loc = ph; txt = "Yeay, aku menang! 🎉"; } }
            else { const l = ph - 2.5 - (idx - 1) * 0.35; if (l >= 0 && l < 2.2) { loc = l; txt = "Hey, tunggu" + "u".repeat(2 + (((l * 5) | 0) % 4)) + "!"; } }
            if (loc >= 0) bubble(txt, c.x, Math.max(34, c.y - bob - sz * 1.12 - 58), Math.min(1, loc * 7) * (1 + 0.04 * Math.sin(tm * 10)));
          }
        });

        R.fx.forEach((x) => { // efek gesekan / tabrakan di titik temu dua pembalap
          const mx = (x.a.sx + x.b.sx) / 2, my = (x.a.sy + x.b.sy) / 2 - 14, k = x.k === "h" ? 1 : 0.6, pr = 1 - x.t / (x.k === "h" ? 0.9 : 0.7);
          ctx.strokeStyle = x.k === "h" ? "#fff2a8" : "#ffb703"; ctx.lineWidth = 2;
          for (let i = 0; i < 12; i++) { const a = i * 0.52 + x.t * 3, r0 = 6 + pr * 10 * k, r1 = r0 + (8 + (i % 3) * 5) * k; ctx.beginPath(); ctx.moveTo(mx + Math.cos(a) * r0, my + Math.sin(a) * r0 * 0.7); ctx.lineTo(mx + Math.cos(a) * r1, my + Math.sin(a) * r1 * 0.7); ctx.stroke(); }
          if (x.k === "h") { ctx.strokeStyle = "rgba(255,255,255," + (1 - pr) + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(mx, my, 10 + pr * 46, 6 + pr * 24, 0, 0, 7); ctx.stroke(); ctx.font = "26px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("💥", mx, my - 4); }
        });
        // HUD
        ctx.textAlign = "left"; ctx.font = "bold 11px sans-serif"; ctx.fillStyle = "rgba(255,255,255,.85)";
        ctx.beginPath(); ctx.rect(8, 8, 150, 14 + ord.length * 15); ctx.fill();
        ctx.fillStyle = "#2d2a55"; ctx.textBaseline = "top";
        ord.forEach((r, i) => ctx.fillText(`P${i + 1}  ${r.nama.split(" ")[0].slice(0, 10)} · ${r.kk} KK`, 14, 13 + i * 15));
        pill(R.fin ? "🏁 Urutan SEMENTARA" : "🏎️ Perebutan posisi LIVE", W - 85, 20, R.fin ? "#1DD1A1" : "#FF6B9D", "#fff");
        if (R.banT > 0 && R.ban) pill(R.ban, W / 2, H - 20, "#6C5CE7", "#fff");
      }

      let last = performance.now();
      (function frame(now) {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (R.vis && !document.hidden && R.rac.length) { step(dt); draw(); }
        requestAnimationFrame(frame);
      })(last);
    })();

    (async function initApp() {
      try {
        await openDatabase();
        await seedInitialData();

        state.profile = await dbGet("user_profile", "current");
        for (const s0 of (await dbGetAll("capaian_agen")).filter((a) => ["ag-1", "ag-2", "ag-3"].includes(a.id) && !a.sid)) await dbDelete("capaian_agen", s0.id);
        state.agents = await dbGetAll("capaian_agen");
        state.news = await dbGetAll("berita_wilayah");
        state.calendarEvents = await dbGetAll("kalender_kegiatan");

        document.getElementById("agentKelurahan").value = state.profile.kelurahan_default || "Jatisampurna";
        document.getElementById("agentMonster").value = state.profile.selected_monster || "puffi";

        // v6.13: peringkat server terakhir langsung dipakai, lalu diperbarui oleh loadRemote()
        try { const rc = JSON.parse(localStorage.getItem("perlinsos_ranking_cache") || "null"); if (rc && rc.success && Array.isArray(rc.entries)) state.remote = rc.entries; } catch (e) {}

        applyThemeAndLang();
        renderCompanionUI();
        renderArenaStatsAndLeaderboard();
        renderNewsList();
        renderCalendar();
        renderMonsterStudioPicker();
        paintAkun();
        if (session) { pullMine().catch(() => {}); pullProfile().catch(() => {}); syncCal().then(pullCal).catch(() => {}); }
        loadRemote();
        loadKeg();
      } catch (err) {
        console.error("Init error:", err);
        showToast("Terjadi kendala memuat database lokal", "⚠️");
      }
    })();
  