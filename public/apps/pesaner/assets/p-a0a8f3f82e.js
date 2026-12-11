
(function () {
  // Pustaka stiker bawaan (diambil dari code_1.html). Dikirim lewat alur stiker asli: stickerSendFile().
  var STK = [{"id":"m01","no":"#025","badge":"Holo","char":"pikazap","name":"PikaZap","expr":"Happy Sparks","finish":"holo","mood":"happy","rarity":"Holographic Shiny","sfx":"PIKA-PI! ⚡","svg":"<path d=\"M25 80 C15 50 20 15 35 10 C45 8 50 35 48 45\" fill=\"#facc15\" stroke=\"#1b1833\" stroke-width=\"4\"></path><path d=\"M75 80 C85 50 80 15 65 10 C55 8 50 35 52 45\" fill=\"#facc15\" stroke=\"#1b1833\" stroke-width=\"4\"></path><path d=\"M28 20 L35 10 L25 15 Z\" fill=\"#1b1833\"></path><path d=\"M72 20 L65 10 L75 15 Z\" fill=\"#1b1833\"></path><circle cx=\"50\" cy=\"62\" fill=\"#fde047\" r=\"32\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><circle cx=\"28\" cy=\"68\" fill=\"#e11172\" r=\"7\"></circle><circle cx=\"72\" cy=\"68\" fill=\"#e11172\" r=\"7\"></circle><path d=\"M36 58 Q42 50 46 58\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"4\"></path><path d=\"M54 58 Q58 50 64 58\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"4\"></path><path d=\"M44 68 Q50 76 56 68\" fill=\"#e11172\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path>"},{"id":"m02","no":"#025-B","badge":"Neon","char":"pikazap","name":"PikaZap","expr":"Shocked Lightning","finish":"neon","mood":"cry","rarity":"Rare","sfx":"BZZZT! ⚡","svg":"<circle cx=\"50\" cy=\"55\" fill=\"#fef08a\" r=\"32\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><circle cx=\"28\" cy=\"62\" fill=\"#e11172\" r=\"7\"></circle><circle cx=\"72\" cy=\"62\" fill=\"#e11172\" r=\"7\"></circle><circle cx=\"38\" cy=\"50\" fill=\"#ffffff\" r=\"9\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><circle cx=\"38\" cy=\"50\" fill=\"#1b1833\" r=\"3\"></circle><circle cx=\"62\" cy=\"50\" fill=\"#ffffff\" r=\"9\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><circle cx=\"62\" cy=\"50\" fill=\"#1b1833\" r=\"3\"></circle><ellipse cx=\"50\" cy=\"68\" fill=\"#1b1833\" rx=\"8\" ry=\"12\"></ellipse><path d=\"M42 22 L36 12 L48 14 L44 4 L56 16 L48 16 Z\" fill=\"#00e3fd\"></path>"},{"id":"m03","no":"#004","badge":"Holo","char":"pyrolizard","name":"PyroLizard","expr":"Roaring Flame","finish":"holo","mood":"battle","rarity":"Holographic Shiny","sfx":"GAOOO! 🔥","svg":"<path d=\"M50 20 C25 20 25 75 50 82 C75 75 75 20 50 20 Z\" fill=\"#fb923c\" stroke=\"#1b1833\" stroke-width=\"4\"></path><path d=\"M40 70 C44 82 56 82 60 70 Z\" fill=\"#ffedd5\"></path><circle cx=\"36\" cy=\"45\" fill=\"#1b1833\" r=\"5\"></circle><circle cx=\"64\" cy=\"45\" fill=\"#1b1833\" r=\"5\"></circle><path d=\"M35 55 Q50 78 65 55 Z\" fill=\"#b6005a\" stroke=\"#1b1833\" stroke-width=\"3\"></path><path d=\"M45 55 L50 65 L55 55\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\"></path><path d=\"M50 85 C45 92 55 96 50 100 C60 92 50 88 50 85 Z\" fill=\"#ea580c\"></path>"},{"id":"m04","no":"#004-B","badge":"8-Bit","char":"pyrolizard","name":"PyroLizard","expr":"Spicy Breath","finish":"pixel","mood":"angry","rarity":"Rare","sfx":"HOT! 🌶️","svg":"<rect fill=\"#ea580c\" height=\"50\" rx=\"8\" stroke=\"#1b1833\" stroke-width=\"4\" width=\"50\" x=\"25\" y=\"25\"></rect><rect fill=\"#1b1833\" height=\"6\" width=\"10\" x=\"32\" y=\"38\"></rect><rect fill=\"#1b1833\" height=\"6\" width=\"10\" x=\"58\" y=\"38\"></rect><path d=\"M45 56 L55 56 L50 68 Z\" fill=\"#facc15\" stroke=\"#1b1833\" stroke-width=\"2\"></path><circle cx=\"30\" cy=\"50\" fill=\"#ef4444\" r=\"4\"></circle><circle cx=\"70\" cy=\"50\" fill=\"#ef4444\" r=\"4\"></circle>"},{"id":"m05","no":"#2112","badge":"Ultra","char":"doraneko","name":"DoraNeko","expr":"Dorayaki Feast","finish":"holo","mood":"food","rarity":"Ultra Secret","sfx":"NYUM! 🥞","svg":"<circle cx=\"50\" cy=\"46\" fill=\"#0284c7\" r=\"34\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><circle cx=\"50\" cy=\"52\" fill=\"#ffffff\" r=\"26\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><circle cx=\"50\" cy=\"44\" fill=\"#e11172\" r=\"6\" stroke=\"#1b1833\" stroke-width=\"2\"></circle><line stroke=\"#1b1833\" stroke-width=\"3\" x1=\"50\" x2=\"50\" y1=\"50\" y2=\"62\"></line><ellipse cx=\"50\" cy=\"64\" fill=\"#b45309\" rx=\"14\" ry=\"7\" stroke=\"#1b1833\" stroke-width=\"3\"></ellipse><ellipse cx=\"50\" cy=\"64\" fill=\"#78350f\" rx=\"11\" ry=\"3\"></ellipse><path d=\"M36 38 Q42 32 46 38\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><path d=\"M54 38 Q58 32 64 38\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><line stroke=\"#1b1833\" stroke-width=\"2\" x1=\"28\" x2=\"38\" y1=\"50\" y2=\"52\"></line><line stroke=\"#1b1833\" stroke-width=\"2\" x1=\"62\" x2=\"72\" y1=\"52\" y2=\"50\"></line>"},{"id":"m06","no":"#2112-B","badge":"Neon","char":"doraneko","name":"DoraNeko","expr":"Mouse Panic","finish":"neon","mood":"cry","rarity":"Rare","sfx":"GYAAA! 🐭","svg":"<circle cx=\"50\" cy=\"46\" fill=\"#0284c7\" r=\"34\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><circle cx=\"50\" cy=\"52\" fill=\"#ffffff\" r=\"26\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><ellipse cx=\"50\" cy=\"62\" fill=\"#ba1a1a\" rx=\"16\" ry=\"12\" stroke=\"#1b1833\" stroke-width=\"3\"></ellipse><ellipse cx=\"50\" cy=\"66\" fill=\"#f43f5e\" rx=\"8\" ry=\"4\"></ellipse><circle cx=\"40\" cy=\"38\" fill=\"#ffffff\" r=\"8\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><circle cx=\"60\" cy=\"38\" fill=\"#ffffff\" r=\"8\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><path d=\"M34 44 Q30 65 32 75\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-width=\"4\"></path><path d=\"M66 44 Q70 65 68 75\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-width=\"4\"></path>"},{"id":"m07","no":"#GARU","badge":"Holo","char":"digiwolf","name":"DigiWolf","expr":"Cool Howl","finish":"holo","mood":"battle","rarity":"Holographic Shiny","sfx":"AWOOO! ❄️","svg":"<polygon fill=\"#dc2626\" points=\"50,10 44,30 56,30\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><polygon fill=\"#1e40af\" points=\"20,40 32,20 40,42\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><polygon fill=\"#1e40af\" points=\"80,40 68,20 60,42\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><polygon fill=\"#f8fafc\" points=\"30,42 70,42 60,82 40,82\" stroke=\"#1b1833\" stroke-width=\"4\"></polygon><path d=\"M35 50 L44 54 M65 50 L56 54\" stroke=\"#2563eb\" stroke-linecap=\"round\" stroke-width=\"4\"></path><polygon fill=\"#dc2626\" points=\"38,54 46,58 38,60\"></polygon><polygon fill=\"#dc2626\" points=\"62,54 54,58 62,60\"></polygon><ellipse cx=\"50\" cy=\"74\" fill=\"#1b1833\" rx=\"4\" ry=\"3\"></ellipse>"},{"id":"m08","no":"#GARU-C","badge":"Standard","char":"digiwolf","name":"DigiWolf","expr":"Snuggle Pelt","finish":"all","mood":"love","rarity":"Common","sfx":"PURR~ 💖","svg":"<circle cx=\"50\" cy=\"55\" fill=\"#f8fafc\" r=\"30\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><circle cx=\"36\" cy=\"62\" fill=\"#f43f5e\" r=\"5\"></circle><circle cx=\"64\" cy=\"62\" fill=\"#f43f5e\" r=\"5\"></circle><path d=\"M50 24 C45 15 35 18 35 26 C35 34 50 42 50 42 C50 42 65 34 65 26 C65 18 55 15 50 24 Z\" fill=\"#e11172\"></path><path d=\"M38 52 Q44 48 48 52\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><path d=\"M52 52 Q56 48 62 52\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path>"},{"id":"m09","no":"#001","badge":"Holo","char":"bulbasprout","name":"BulbaSprout","expr":"Sunlight Chill","finish":"holo","mood":"happy","rarity":"Holographic Shiny","sfx":"BULBA! 🌱","svg":"<path d=\"M50 22 C35 22 30 45 42 50 C58 50 65 22 50 22 Z\" fill=\"#15803d\" stroke=\"#1b1833\" stroke-width=\"3\"></path><ellipse cx=\"50\" cy=\"62\" fill=\"#34d399\" rx=\"30\" ry=\"24\" stroke=\"#1b1833\" stroke-width=\"4\"></ellipse><rect fill=\"#047857\" height=\"5\" rx=\"2\" width=\"6\" x=\"36\" y=\"52\"></rect><rect fill=\"#047857\" height=\"6\" rx=\"2\" width=\"7\" x=\"58\" y=\"50\"></rect><circle cx=\"38\" cy=\"60\" fill=\"#b91c1c\" r=\"4\"></circle><circle cx=\"62\" cy=\"60\" fill=\"#b91c1c\" r=\"4\"></circle><path d=\"M44 68 Q50 74 56 68\" fill=\"#ffffff\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path>"},{"id":"m10","no":"#001-B","badge":"Neon","char":"bulbasprout","name":"BulbaSprout","expr":"Grumpy Vines","finish":"neon","mood":"angry","rarity":"Rare","sfx":"WHIP! 🌿","svg":"<path d=\"M30 50 Q10 30 14 15\" stroke=\"#15803d\" stroke-linecap=\"round\" stroke-width=\"5\"></path><path d=\"M70 50 Q90 30 86 15\" stroke=\"#15803d\" stroke-linecap=\"round\" stroke-width=\"5\"></path><ellipse cx=\"50\" cy=\"60\" fill=\"#34d399\" rx=\"28\" ry=\"22\" stroke=\"#1b1833\" stroke-width=\"4\"></ellipse><line stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"4\" x1=\"34\" x2=\"44\" y1=\"52\" y2=\"58\"></line><line stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"4\" x1=\"66\" x2=\"56\" y1=\"52\" y2=\"58\"></line><path d=\"M44 68 Q50 63 56 68\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path>"},{"id":"m11","no":"#094","badge":"Holo","char":"gengarboo","name":"GengarBoo","expr":"Wicked Cackle","finish":"holo","mood":"happy","rarity":"Holographic Shiny","sfx":"KEKEKE! 😈","svg":"<polygon fill=\"#7e22ce\" points=\"30,35 25,18 40,28\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><polygon fill=\"#7e22ce\" points=\"70,35 75,18 60,28\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><circle cx=\"50\" cy=\"55\" fill=\"#9333ea\" r=\"32\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><polygon fill=\"#ef4444\" points=\"32,45 44,48 35,55\"></polygon><polygon fill=\"#ef4444\" points=\"68,45 56,48 65,55\"></polygon><path d=\"M26 62 Q50 82 74 62 Q50 68 26 62 Z\" fill=\"#ffffff\" stroke=\"#1b1833\" stroke-width=\"3\"></path><line stroke=\"#1b1833\" stroke-width=\"2\" x1=\"38\" x2=\"40\" y1=\"64\" y2=\"72\"></line><line stroke=\"#1b1833\" stroke-width=\"2\" x1=\"50\" x2=\"50\" y1=\"65\" y2=\"74\"></line><line stroke=\"#1b1833\" stroke-width=\"2\" x1=\"62\" x2=\"60\" y1=\"64\" y2=\"72\"></line>"},{"id":"m12","no":"#094-B","badge":"Neon","char":"gengarboo","name":"GengarBoo","expr":"Tongue Lick","finish":"neon","mood":"food","rarity":"Rare","sfx":"BLEEEH! 👅","svg":"<circle cx=\"50\" cy=\"50\" fill=\"#9333ea\" r=\"30\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><path d=\"M42 60 C42 85 58 95 54 98 C46 95 46 80 40 60 Z\" fill=\"#ec4899\" stroke=\"#1b1833\" stroke-width=\"3\"></path><polygon fill=\"#ef4444\" points=\"35,42 45,46 38,52\"></polygon><polygon fill=\"#ef4444\" points=\"65,42 55,46 62,52\"></polygon>"},{"id":"m13","no":"#133","badge":"Holo","char":"eeveepuff","name":"EeveePuff","expr":"Fluffy Roll","finish":"holo","mood":"love","rarity":"Holographic Shiny","sfx":"EBUII! 💖","svg":"<polygon fill=\"#b45309\" points=\"30,45 10,15 35,28\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><polygon fill=\"#b45309\" points=\"70,45 90,15 65,28\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><ellipse cx=\"50\" cy=\"72\" fill=\"#fef3c7\" rx=\"28\" ry=\"14\" stroke=\"#1b1833\" stroke-width=\"3\"></ellipse><circle cx=\"50\" cy=\"50\" fill=\"#d97706\" r=\"24\" stroke=\"#1b1833\" stroke-width=\"3\"></circle><ellipse cx=\"42\" cy=\"48\" fill=\"#1b1833\" rx=\"4\" ry=\"6\"></ellipse><circle cx=\"43\" cy=\"46\" fill=\"#ffffff\" r=\"1.5\"></circle><ellipse cx=\"58\" cy=\"48\" fill=\"#1b1833\" rx=\"4\" ry=\"6\"></ellipse><circle cx=\"59\" cy=\"46\" fill=\"#ffffff\" r=\"1.5\"></circle><ellipse cx=\"50\" cy=\"56\" fill=\"#1b1833\" rx=\"2.5\" ry=\"1.5\"></ellipse>"},{"id":"m14","no":"#133-B","badge":"Standard","char":"eeveepuff","name":"EeveePuff","expr":"Sleepy Nap","finish":"all","mood":"sleep","rarity":"Common","sfx":"ZZZ... 💤","svg":"<ellipse cx=\"50\" cy=\"62\" fill=\"#d97706\" rx=\"30\" ry=\"20\" stroke=\"#1b1833\" stroke-width=\"4\"></ellipse><polygon fill=\"#b45309\" points=\"25,55 10,70 30,70\" stroke=\"#1b1833\" stroke-width=\"3\"></polygon><path d=\"M40 60 Q45 64 50 60\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><path d=\"M52 60 Q57 64 62 60\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><text fill=\"#006875\" font-size=\"18\" font-weight=\"bold\" x=\"65\" y=\"38\">Z</text><text fill=\"#006875\" font-size=\"14\" font-weight=\"bold\" x=\"74\" y=\"24\">z</text>"},{"id":"m15","no":"#NYA-01","badge":"Ultra","char":"nyankopaws","name":"NyankoPaws","expr":"Lucky Fortune","finish":"holo","mood":"happy","rarity":"Ultra Secret","sfx":"NYAA! 🪙","svg":"<circle cx=\"50\" cy=\"50\" fill=\"#ffffff\" r=\"30\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><path d=\"M28 30 Q38 20 48 30 Z\" fill=\"#ea580c\"></path><polygon fill=\"#ea580c\" points=\"26,30 20,15 36,22\" stroke=\"#1b1833\" stroke-width=\"2\"></polygon><polygon fill=\"#1b1833\" points=\"74,30 80,15 64,22\" stroke=\"#1b1833\" stroke-width=\"2\"></polygon><ellipse cx=\"28\" cy=\"40\" fill=\"#ffffff\" rx=\"8\" ry=\"12\" stroke=\"#1b1833\" stroke-width=\"3\"></ellipse><circle cx=\"28\" cy=\"34\" fill=\"#fbbf24\" r=\"3\"></circle><path d=\"M38 52 Q44 48 48 52\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><circle cx=\"60\" cy=\"50\" fill=\"#1b1833\" r=\"4\"></circle><path d=\"M46 58 Q50 64 54 58\" stroke=\"#1b1833\" stroke-width=\"2\"></path>"},{"id":"m16","no":"#NYA-02","badge":"Standard","char":"nyankopaws","name":"NyankoPaws","expr":"Fish Thief","finish":"all","mood":"food","rarity":"Common","sfx":"FISH! 🐟","svg":"<circle cx=\"50\" cy=\"48\" fill=\"#ffffff\" r=\"28\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><path d=\"M30 60 C40 50 60 50 72 60 L80 54 L78 66 L80 68 Z\" fill=\"#38bdf8\" stroke=\"#1b1833\" stroke-width=\"3\"></path><circle cx=\"34\" cy=\"58\" fill=\"#1b1833\" r=\"2\"></circle><circle cx=\"42\" cy=\"42\" fill=\"#1b1833\" r=\"5\"></circle><circle cx=\"43\" cy=\"40\" fill=\"#ffffff\" r=\"1.5\"></circle><circle cx=\"58\" cy=\"42\" fill=\"#1b1833\" r=\"5\"></circle><circle cx=\"59\" cy=\"40\" fill=\"#ffffff\" r=\"1.5\"></circle>"},{"id":"m17","no":"#025-C","badge":"Holo","char":"pikazap","name":"PikaZap","expr":"Nomming Berries","finish":"holo","mood":"food","rarity":"Holographic Shiny","sfx":"NYAM! 🍓","svg":"<circle cx=\"50\" cy=\"55\" fill=\"#fde047\" r=\"30\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><ellipse cx=\"26\" cy=\"62\" fill=\"#e11172\" rx=\"10\" ry=\"8\"></ellipse><ellipse cx=\"74\" cy=\"62\" fill=\"#e11172\" rx=\"10\" ry=\"8\"></ellipse><circle cx=\"50\" cy=\"72\" fill=\"#dc2626\" r=\"8\" stroke=\"#1b1833\" stroke-width=\"2\"></circle><circle cx=\"50\" cy=\"48\" fill=\"#1b1833\" r=\"3\"></circle><path d=\"M42 42 Q46 38 50 42\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path>"},{"id":"m18","no":"#2112-C","badge":"Ultra","char":"doraneko","name":"DoraNeko","expr":"Gadget Eureka","finish":"holo","mood":"battle","rarity":"Ultra Secret","sfx":"TADA! 💡","svg":"<line stroke=\"#1b1833\" stroke-width=\"4\" x1=\"50\" x2=\"50\" y1=\"20\" y2=\"10\"></line><line stroke=\"#facc15\" stroke-linecap=\"round\" stroke-width=\"5\" x1=\"30\" x2=\"70\" y1=\"10\" y2=\"10\"></line><circle cx=\"50\" cy=\"50\" fill=\"#0284c7\" r=\"30\" stroke=\"#1b1833\" stroke-width=\"4\"></circle><circle cx=\"50\" cy=\"54\" fill=\"#ffffff\" r=\"22\"></circle><circle cx=\"50\" cy=\"46\" fill=\"#e11172\" r=\"5\"></circle><path d=\"M38 42 Q44 38 46 44\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path><path d=\"M54 44 Q56 38 62 42\" stroke=\"#1b1833\" stroke-linecap=\"round\" stroke-width=\"3\"></path>"}];
  var CHARS = [["pikazap","⚡","PikaZap"],["pyrolizard","🔥","PyroLizard"],["doraneko","🤖","DoraNeko"],["digiwolf","🐺","DigiWolf"],["bulbasprout","🌱","BulbaSprout"],["gengarboo","👻","GengarBoo"],["eeveepuff","🦊","EeveePuff"],["nyankopaws","🐾","NyankoPaws"]];
  var MOODS = [["all","Semua Emosi"],["happy","✨ Senang & Ceria"],["angry","💢 Marah & Api"],["cry","💧 Nangis & Panik"],["love","💖 Cinta & Gemas"],["food","🍙 Ngemil & Lapar"],["battle","⚔️ Tempur & Aksi"],["sleep","💤 Mengantuk"]];
  var FINS = [["all","Semua"],["holo","✨ Hologram"],["neon","🌟 Neon Glow"],["pixel","👾 8-Bit Pixel"]];
  var MOOD_KEYS = {happy:"senang ceria bahagia gembira",angry:"marah api kesal",cry:"nangis panik sedih takut kaget",love:"cinta gemas sayang",food:"ngemil lapar makan nyam",battle:"tempur aksi lawan",sleep:"mengantuk ngantuk tidur"};
  var TAB_KEY = "pesaner_sticker_tab";
  var st = { tab: "koleksi", ch: "all", mood: "all", fin: "all", q: "" };
  var $ = function (id) { return document.getElementById(id); };
  var urlCache = {}, fileCache = {}, built = false, pressed = false, timer = null;

  function svgDoc(inner, px) {
    // bingkai putih ala stiker (dilatasi alpha) + ruang ekstra agar tidak terpotong
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -9 118 118" width="' + px + '" height="' + px + '">' +
      '<defs><filter id="o" x="-15%" y="-15%" width="130%" height="130%">' +
      '<feMorphology in="SourceAlpha" operator="dilate" radius="3.2" result="d"/>' +
      '<feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in" result="w"/>' +
      '<feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<g filter="url(#o)">' + inner + '</g></svg>';
  }
  function thumbUrl(s) {
    return urlCache[s.id] || (urlCache[s.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgDoc(s.svg, 128)));
  }
  function toFile(s) {
    if (fileCache[s.id]) return fileCache[s.id];
    fileCache[s.id] = new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        try {
          var c = document.createElement("canvas"); c.width = c.height = 512;
          c.getContext("2d").drawImage(img, 0, 0, 512, 512);
          c.toBlob(function (b) {
            if (!b) return reject(new Error("toBlob"));
            resolve(new File([b], "sticker_" + s.id + ".png", { type: "image/png" }));
          }, "image/png");
        } catch (e) { reject(e); }
      };
      img.onerror = function () { reject(new Error("img")); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgDoc(s.svg, 512));
    });
    fileCache[s.id].catch(function () { delete fileCache[s.id]; });
    return fileCache[s.id];
  }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byId(id) { return STK.filter(function (s) { return s.id === id; })[0]; }

  function pills(boxId, items, key) {
    var box = $(boxId);
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "stk-pill" + (it[0] === "all" ? " active" : ""); b.dataset.v = it[0];
      b.textContent = key === "ch" ? (it[0] === "all" ? "Semua (" + CHARS.length + ")" : it[1] + " " + it[2]) : it[1];
      b.onclick = function () {
        st[key] = it[0];
        Array.prototype.forEach.call(box.querySelectorAll(".stk-pill"), function (x) { x.classList.toggle("active", x === b); });
        render();
      };
      box.appendChild(b);
    });
  }
  function setActive(boxId, v) {
    Array.prototype.forEach.call($(boxId).querySelectorAll(".stk-pill"), function (x) { x.classList.toggle("active", x.dataset.v === v); });
  }

  function build() {
    if (built) return; built = true;
    pills("stk-chars", [["all"]].concat(CHARS), "ch");
    pills("stk-moods", MOODS, "mood");
    pills("stk-fins", FINS, "fin");
    var search = $("stk-search");
    search.addEventListener("input", function () {
      st.q = search.value.trim().toLowerCase();
      $("stk-clear").style.display = st.q ? "block" : "none"; render();
    });
    $("stk-clear").onclick = function () { search.value = ""; st.q = ""; $("stk-clear").style.display = "none"; render(); search.focus(); };
    $("stk-random").onclick = function () {
      var c = CHARS[Math.floor(Math.random() * CHARS.length)][0];
      st.ch = c; setActive("stk-chars", c); render();
      if (typeof showToast === "function") showToast("Mengacak koleksi stiker monster! ✨", "success");
    };
    var grid = $("stk-grid");
    function itemOf(e) { return e.target.closest && e.target.closest(".stk-item"); }
    grid.addEventListener("pointerdown", function (e) {
      var it = itemOf(e); if (!it) return;
      pressed = false; clearTimeout(timer);
      timer = setTimeout(function () { pressed = true; preview(it.dataset.id); }, 450);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { grid.addEventListener(ev, function () { clearTimeout(timer); }); });
    grid.addEventListener("scroll", function () { clearTimeout(timer); });
    grid.addEventListener("click", function (e) {
      var it = itemOf(e); if (!it) return;
      if (pressed) { pressed = false; return; }
      send(it.dataset.id);
    });
    grid.addEventListener("contextmenu", function (e) {
      var it = itemOf(e); if (!it) return;
      e.preventDefault(); clearTimeout(timer); pressed = true; preview(it.dataset.id);
    });
  }

  function filtered() {
    return STK.filter(function (s) {
      var okC = st.ch === "all" || s.char === st.ch;
      var okM = st.mood === "all" || s.mood === st.mood;
      var okF = st.fin === "all" || s.finish === st.fin || s.finish === "all";
      var hay = (s.name + " " + s.expr + " " + s.sfx + " " + (MOOD_KEYS[s.mood] || "")).toLowerCase();
      var okS = !st.q || hay.indexOf(st.q) > -1;
      return okC && okM && okF && okS;
    });
  }
  function render() {
    var list = filtered();
    $("stk-count").textContent = list.length + " stiker monster ditemukan";
    var grid = $("stk-grid");
    if (!list.length) { grid.innerHTML = '<div class="stk-empty">Tidak ada stiker yang cocok.<br>Coba ubah filter atau kata kunci.</div>'; return; }
    grid.innerHTML = list.map(function (s) {
      var cls = /ultra/i.test(s.badge) ? "ultra" : (s.finish === "holo" ? "holo" : (s.finish === "neon" ? "neon" : ""));
      return '<div class="stk-item" data-id="' + s.id + '" title="' + esc(s.name + " – " + s.expr + " " + s.sfx) + '" role="button" aria-label="' + esc(s.name + " " + s.expr) + '">' +
        '<span class="stk-badge ' + cls + '">' + esc(s.badge) + '</span>' +
        '<img src="' + thumbUrl(s) + '" alt="' + esc(s.name) + '" draggable="false" loading="lazy"/>' +
        '<span class="stk-cap">' + esc(s.expr) + '</span></div>';
    }).join("");
  }

  async function send(id) {
    var s = byId(id); if (!s) return;
    try {
      var f = await toFile(s);
      var kind = (typeof stickerTarget !== "undefined" && stickerTarget) || stickerActiveKind();
      closeStickerSheet();
      await stickerSendFile(f, kind);
    } catch (e) { console.error(e); if (typeof showToast === "function") showToast("Gagal mengirim stiker", "error"); }
  }
  // Pratinjau memakai dialog "Kirim sebagai stiker?" milik Pesaner (Kirim / Simpan ke koleksi)
  async function preview(id) {
    var s = byId(id); if (!s) return;
    try {
      var f = await toFile(s);
      stickerPending = f;
      $("sticker-confirm-img").src = URL.createObjectURL(f);
      $("sticker-confirm").classList.add("open");
    } catch (e) { console.error(e); if (typeof showToast === "function") showToast("Gagal memuat stiker", "error"); }
  }

  function setTab(t) {
    st.tab = t === "lib" ? "lib" : "koleksi";
    try { localStorage.setItem(TAB_KEY, st.tab); } catch (e) {}
    $("sticker-sheet").classList.toggle("stk-lib-on", st.tab === "lib");
    Array.prototype.forEach.call(document.querySelectorAll("#stk-tabs .sticker-tab"), function (b) { b.classList.toggle("active", b.dataset.tab === st.tab); });
    if (st.tab === "lib") { build(); render(); }
  }
  window.stkSetTab = setTab;

  // Bungkus fungsi asli tanpa mengubah perilakunya
  var _open = window.openStickerSheet;
  window.openStickerSheet = function () {
    var r = _open.apply(this, arguments);
    var t = "koleksi"; try { t = localStorage.getItem(TAB_KEY) || "koleksi"; } catch (e) {}
    setTab(t);
    return r;
  };
  var _send = window.stickerConfirmSend;
  window.stickerConfirmSend = function () {
    var r = _send.apply(this, arguments);
    try { closeStickerSheet(); } catch (e) {}
    return r;
  };
})();
