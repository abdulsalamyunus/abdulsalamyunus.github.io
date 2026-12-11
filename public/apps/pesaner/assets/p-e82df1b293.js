
(function () {
  // Data lengkap dari code.html (Playful Emoji Picker)
var RAW = {
"Senyum & Emosi":"😀 wajah gembira|😁 gembira mata bahagia|😂 tertawa berurai air mata|😃 tersenyum lebar|😄 tersenyum lebar mata tertutup|😅 tersenyum berkeringat|😆 tersenyum memejamkan mata|😇 wajah malaikat|😉 berkedip|😊 tersenyum mata bahagia|🙂 agak tersenyum|🙃 terbalik|🤣 tertawa terbahak-bahak|🫠 wajah meleleh|😍 mata hati|😘 ciuman jauh|😗 memberi ciuman|😚 ciuman mata tertutup|🤩 mata bintang|🥰 tersenyum 3 hati|🥲 tersenyum dengan air mata|😛 menjulurkan lidah|😋 menikmati|😜 lidah dan berkedip|😝 lidah memejamkan mata|🤑 materialistis|🤪 konyol|🤔 berpikir|🤗 memeluk|🤫 menyuruh diam|🤭 tangan menutup mulut|🫡 memberi hormat|🫢 tangan menutupi mulut|🫣 mengintip|🤐 mulut tertutup rapat|😏 tersenyum sombong|😐 netral|😑 tanpa ekspresi|😒 bosan|😬 menyeringai|😮‍💨 mengembuskan napas|😶 tanpa mulut|🙄 mata ke atas|🤥 bohong|🤨 alis terangkat|🫥 garis titik-titik|🫨 gemetar|😌 lega|😔 merenung|😪 mengantuk|😴 tidur|🤤 ngiler|🫩 kantung mata|😵 pusing|😵‍💫 mata berputar|😷 bermasker|🤒 bertermometer|🤕 diperban|🤢 mual|🤧 bersin|🤮 muntah|🤯 kepala meledak|🥴 pusing mabuk|🥵 kepanasan|🥶 kedinginan|🤠 koboi|🥳 pesta|🥸 menyamar|😎 kacamata hitam|🤓 kutu buku|🧐 monokel|☹️ cemberut|😓 berkeringat|😕 bingung|😖 stres|😞 kecewa|😟 cemas|😢 menangis|😣 tidak setuju|😥 kecewa namun lega|😦 mengerutkan kening|😧 menderita|😨 ketakutan|😩 terlalu lelah|😫 kelelahan|😭 menangis keras|😮 mulut terbuka|😯 hening|😰 takut berkeringat|😱 sangat ketakutan|😲 terpukau|😳 tersipu|🙁 agak cemberut|🥱 menguap|🥹 menahan air mata|🥺 memelas|😠 marah|😡 sangat marah|😤 bersungguh-sungguh|🤬 simbol pada mulut|😈 tersenyum bertanduk|👿 marah bertanduk|💀 tengkorak|☠️ tengkorak dan tulang|💩 kotoran|🤡 badut|👹 monster|👺 topeng hidung panjang|👻 hantu|👽 alien|👾 monster alien|🤖 robot|😸 kucing gembira|😹 kucing tertawa|😺 kucing tersenyum|😻 kucing mata hati|😼 kucing sombong|😽 kucing mencium|😾 kucing marah|😿 kucing menangis|🙀 kucing ketakutan|🙈 tidak melihat|🙉 tidak mendengar|🙊 tidak bicara|❤️ hati merah|🧡 hati oranye|💛 hati kuning|💚 hati hijau|💙 hati biru|🩵 hati biru muda|💜 hati ungu|🤎 hati cokelat|🖤 hati hitam|🩶 hati abu-abu|🤍 hati putih|🩷 hati merah muda|💔 patah hati|❣️ tanda seru hati|💕 dua hati|💞 hati berputar|💓 hati berdetak|💗 hati membesar|💖 hati bersinar|💘 hati terpanah|💝 hati berpita|💟 dekorasi hati|❤️‍🔥 hati berapi-api|❤️‍🩹 mengobati hati|💌 surat cinta|💋 tanda ciuman|💢 marah|💤 zzz|💥 tabrakan|💦 keringat|💨 berlari|💫 pusing|💬 balon ucapan|💭 gelembung pikiran|💯 nilai seratus|🕳️ lubang",
"Tangan & Tubuh":"~✋ telapak tangan terbuka|~👋 tangan melambai|~🖐️ telapak tangan terbuka|~🖖 salam vulcan|~🤚 angkat tangan|~🫱 tangan menghadap kanan|~🫲 tangan menghadap kiri|~🫳 telapak ke bawah|~🫴 telapak ke atas|~🫷 mendorong ke kiri|~🫸 mendorong ke kanan|~✌️ kemenangan|~👌 oke|~🤌 jari terkuncup|~🤏 tangan menjepit|~🤘 lambang tanduk|~🤙 panggil saya|~🤞 jari menyilang|~🤟 sayang kamu|~🫰 jari menyilang ibu jari|~☝️ menunjuk ke atas|~👆 menunjuk atas|~👇 menunjuk bawah|~👈 menunjuk kiri|~👉 menunjuk kanan|~🖕 jari tengah|~🫵 menunjuk penonton|~✊ tangan terkepal ke atas|~👊 tinju ke depan|~👍 jempol ke atas|~👎 jempol ke bawah|~🤛 tinju kiri|~🤜 tinju kanan|~👏 tepuk tangan|~👐 tangan terbuka|~🙌 mengangkat tangan|~🙏 melipat tangan|~🤝 jabat tangan|~🤲 tangan dirapatkan|~🫶 tangan membentuk hati|~✍️ tangan menulis|~💅 poles kuku|~🤳 selfie|~👂 telinga|~👃 hidung|~💪 lengan berotot|~🦵 tungkai|~🦶 telapak kaki|~🦻 alat bantu dengar|👀 dua mata|👁️ satu mata|👄 mulut|👅 lidah|🦴 tulang|🦷 gigi|🧠 otak|🫀 organ jantung|🫁 paru-paru|🦾 lengan robot|🦿 tungkai robot|🫦 menggigit bibir|👣 jejak kaki|🗣️ kepala berbicara|👤 siluet|👥 beberapa siluet|🫂 orang berpelukan|🫆 sidik jari",
"Orang":"~👦 anak laki-laki|~👧 anak perempuan|~👨 pria|~👩 wanita|~🧑 dewasa|~🧒 anak|~🧓 lanjut usia|~👴 pria tua|~👵 wanita tua|~👶 bayi|~👱 rambut pirang|~🧔 janggut|👨‍🦰 pria rambut merah|👨‍🦱 pria rambut keriting|👨‍🦲 pria gundul|👨‍🦳 pria rambut putih|👩‍🦰 wanita rambut merah|👩‍🦱 wanita rambut keriting|👩‍🦲 wanita gundul|👩‍🦳 wanita rambut putih|~💁 menengadahkan tangan|~🙅 mengisyaratkan TIDAK|~🙆 mengisyaratkan OKE|~🙇 membungkuk|~🙋 mengangkat tangan|~🙍 marah|~🙎 tidak senang|~🤦 tepuk jidat|~🤷 mengangkat bahu|~🧏 tuli|~👮 polisi|~👰 berpenutup kepala|~👲 topi Tionghoa|~👳 serban|~👷 pekerja konstruksi|~👸 putri|~💂 penjaga|~🕵️ detektif|~🤰 wanita hamil|~🤱 menyusui|~🤴 pangeran|~🤵 bertuksedo|~🥷 ninja|~🧕 kerudung|~🫃 pria hamil|~🫄 orang hamil|~🫅 mahkota|~🧑‍⚕️ petugas kesehatan|~🧑‍⚖️ hakim|~🧑‍✈️ pilot|~🧑‍🌾 petani|~🧑‍🍳 koki|~🧑‍🎓 murid|~🧑‍🎤 penyanyi|~🧑‍🎨 seniman|~🧑‍🏫 guru|~🧑‍🏭 pekerja pabrik|~🧑‍💻 ahli teknologi|~🧑‍💼 pekerja kantoran|~🧑‍🔧 mekanik|~🧑‍🔬 ilmuwan|~🧑‍🚀 astronaut|~🧑‍🚒 pemadam kebakaran|~🎅 Sinterklas|~🤶 Nyonya Sinterklas|~👼 malaikat bayi|~🦸 pahlawan super|~🦹 penjahat super|~🧙 magi|~🧚 peri|~🧛 vampir|~🧜 orang duyung|~🧝 kurcaci|🧞 jin|🧟 zombi|🧌 raksasa|~🏃 berlari|~🚶 berjalan kaki|~🧍 berdiri|~🧎 berlutut|~💃 wanita menari|~🕺 pria menari|~🕴️ pria melayang berjas|~💆 dipijat|~💇 potong rambut|~🧖 ruangan beruap|~🧗 memanjat|~🧑‍🦯 dengan tongkat|~🧑‍🦼 kursi roda bermotor|~🧑‍🦽 kursi roda manual|~🧑‍🩰 penari balet|~⛹️ memantulkan bola|~🏂 peselancar salju|~🏄 berselancar|~🏇 balap kuda|~🏊 berenang|~🏋️ angkat beban|~🏌️ bermain golf|~🚣 mendayung|~🚴 bersepeda|~🚵 sepeda gunung|~🤸 meroda|~🤹 melempar|~🤼 bergulat|~🤽 polo air|~🤾 bola tangan|~🛀 di bak mandi|~🛌 di tempat tidur|~🧘 posisi teratai|⛷️ pemain ski|🤺 anggar|👯 telinga kelinci|👫 pria dan wanita bergandengan|👬 dua pria bergandengan|👭 dua wanita bergandengan|💏 berciuman|💑 pasangan dengan hati|👨‍👩‍👧‍👦 keluarga|👨‍👩‍👦 keluarga pria wanita anak laki-laki|👨‍👩‍👧 keluarga pria wanita anak perempuan|👩‍👧 keluarga ibu dan anak perempuan|👨‍👦 keluarga ayah dan anak laki-laki|👪 keluarga",
"Hewan & Alam":"🐵 wajah monyet|🐒 monyet|🦍 gorila|🦧 orangutan|🐶 wajah anjing|🐕 anjing|🐩 pudel|🐺 serigala|🦊 rubah|🦝 rakun|🐱 wajah kucing|🐈 kucing|🐈‍⬛ kucing hitam|🦁 singa|🐯 wajah harimau|🐅 harimau|🐆 macan tutul|🐴 wajah kuda|🐎 kuda|🦄 unicorn|🦓 zebra|🦌 rusa|🦬 bison|🐮 wajah sapi|🐂 lembu|🐃 kerbau|🐄 sapi|🐷 wajah babi|🐖 babi|🐗 babi hutan|🐏 domba jantan|🐑 domba|🐐 kambing|🐪 unta|🐫 unta berpunuk dua|🦙 llama|🦒 jerapah|🐘 gajah|🦣 mamut|🦏 badak|🦛 kuda nil|🐭 wajah tikus|🐁 tikus putih|🐀 tikus|🐹 hamster|🐰 wajah kelinci|🐇 kelinci|🐿️ tupai|🦫 biwara|🦔 landak|🦇 kelelawar|🐻 beruang|🐻‍❄️ beruang kutub|🐨 koala|🐼 panda|🦥 kungkang|🦦 berang-berang|🦨 sigung|🦘 kanguru|🦡 musang|🐾 jejak kaki hewan|🦃 kalkun|🐔 ayam|🐓 ayam jago|🐣 itik menetas|🐤 itik bayi|🐦 burung|🐧 pinguin|🕊️ merpati|🦅 elang|🦆 bebek|🦢 angsa|🦉 burung hantu|🦤 dodo|🪶 bulu|🦩 flamingo|🦚 merak|🦜 nuri|🪽 sayap|🐦‍🔥 phoenix|🐸 katak|🐊 buaya|🐢 kura-kura|🦎 kadal|🐍 ular|🐲 wajah naga|🐉 naga|🦕 sauropod|🦖 T-Rex|🐳 paus menyembur|🐋 ikan paus|🐬 lumba-lumba|🦭 anjing laut|🐟 ikan|🐠 ikan tropis|🐡 ikan gembung|🦈 hiu|🐙 gurita|🐚 cangkang spiral|🪸 terumbu karang|🪼 ubur-ubur|🦀 kepiting|🦞 lobster|🦐 udang|🦑 cumi-cumi|🦪 tiram|🐌 siput|🦋 kupu-kupu|🐛 serangga kecil|🐜 semut|🐝 lebah madu|🪲 kumbang|🐞 kumbang betina|🦗 jangkrik|🪳 kecoak|🕷️ laba-laba|🕸️ jaring laba-laba|🦂 kalajengking|🦟 nyamuk|🪰 lalat|🪱 cacing|🦠 mikroba|💐 karangan bunga|🌸 sakura|💮 bunga putih|🪷 teratai|🏵️ hiasan mawar|🌹 mawar|🥀 bunga layu|🌺 kembang sepatu|🌻 bunga matahari|🌼 mekar|🌷 tulip|🪻 hyacinthus|🌱 semai|🪴 tanaman pot|🌲 pohon hijau abadi|🌳 pohon meranggas|🌴 pohon palem|🌵 kaktus|🌾 seikat padi|🌿 herba|☘️ semanggi|🍀 empat daun semanggi|🍁 daun maple|🍂 daun berguguran|🍃 daun tertiup angin|🍄 jamur|🪹 sarang kosong|🪺 sarang bertelur|🌍 bola dunia Eropa-Afrika|🌎 bola dunia Amerika|🌏 bola dunia Asia-Australia|🌋 gunung berapi|⛰️ gunung|🏔️ gunung bersalju|🌙 bulan sabit|🌕 bulan purnama|🌑 bulan baru|⭐ bintang|🌟 bintang bersinar|🌠 bintang jatuh|🌌 bima sakti|☀️ matahari|🌞 wajah matahari|⛅ matahari di balik awan|☁️ awan|🌧️ awan hujan|⛈️ awan petir hujan|🌩️ awan petir|🌨️ awan salju|❄️ serpihan salju|☃️ boneka salju|🌪️ tornado|🌫️ kabut|🌈 pelangi|☔ payung hujan|⚡ tegangan tinggi|🔥 api|💧 tetesan air|🌊 ombak|🌀 topan|🪐 planet bercincin|☄️ komet",
"Makanan & Minuman":"🍇 anggur|🍈 melon|🍉 semangka|🍊 jeruk|🍋 lemon|🍋‍🟩 limau|🍌 pisang|🍍 nanas|🥭 mangga|🍎 apel merah|🍏 apel hijau|🍐 pir|🍑 persik|🍒 ceri|🍓 stroberi|🫐 blueberry|🥝 kiwi|🍅 tomat|🫒 zaitun|🥥 kelapa|🥑 alpukat|🍆 terung|🥔 kentang|🥕 wortel|🌽 jagung|🌶️ cabai pedas|🫑 paprika|🥒 ketimun|🥬 selada hijau|🥦 brokoli|🧄 bawang putih|🧅 bawang bombay|🥜 kacang tanah|🫘 kacang merah|🌰 kastanye|🫚 akar jahe|🫛 kacang polong|🍄‍🟫 jamur cokelat|🍞 roti|🥐 croissant|🥖 baguette|🫓 roti pipih|🥨 pretzel|🥯 bagel|🥞 panekuk|🧇 wafel|🧀 keju|🍖 daging pada tulang|🍗 kaki ayam|🥩 potongan daging|🥓 babi asap|🍔 hamburger|🍟 kentang goreng|🍕 pizza|🌭 hot dog|🥪 roti lapis|🌮 taco|🌯 burrito|🫔 tamale|🥙 roti tawar isi|🧆 falafel|🥚 telur|🍳 memasak|🥘 wajan dangkal|🍲 panci makanan|🫕 fondue|🥣 mangkuk dengan sendok|🥗 salad hijau|🍿 popcorn|🧈 mentega|🧂 garam|🥫 makanan kaleng|🍱 kotak bento|🍘 kerupuk beras|🍙 nasi kepal|🍚 nasi matang|🍛 nasi kari|🍜 mangkuk mengepul|🍝 spageti|🍠 ubi panggang|🍢 oden|🍣 sushi|🍤 udang goreng|🍥 kue ikan|🥮 kue bulan|🍡 dango|🥟 dumpling|🥠 kue keberuntungan|🥡 kotak makanan|🍦 es krim lembut|🍧 es serut|🍨 es krim|🍩 donat|🍪 biskuit|🎂 kue ulang tahun|🍰 kue|🧁 kue mangkuk|🥧 pai|🍫 cokelat|🍬 permen|🍭 lolipop|🍮 puding|🍯 madu|🍼 botol bayi|🥛 susu|☕ minuman hangat|🫖 teko|🍵 teh|🍶 sake|🍾 botol sampanye|🍷 anggur|🍸 cocktail|🍹 minuman tropis|🍺 bir|🍻 bir berdenting|🥂 mendentingkan gelas|🥃 tumbler|🫗 menuang cairan|🥤 cangkir sedotan|🧋 teh bubble|🧃 kotak minuman|🧉 teh mate|🧊 es batu|🥢 sumpit|🍽️ garpu pisau piring|🍴 garpu dan pisau|🥄 sendok|🔪 pisau dapur|🫙 toples|🏺 amphora",
"Perjalanan":"🗺️ peta dunia|🧭 kompas|🏔️ gunung bersalju|🏕️ berkemah|🏖️ pantai|🏜️ gurun|🏝️ pulau terpencil|🏞️ taman nasional|🏟️ stadion|🏛️ bangunan klasik|🏗️ konstruksi|🧱 batu bata|🪨 batu|🪵 kayu|🛖 pondok|🏘️ perumahan|🏠 rumah|🏡 rumah dengan taman|🏢 gedung perkantoran|🏣 kantor pos Jepang|🏤 kantor pos|🏥 rumah sakit|🏦 bank|🏨 hotel|🏩 hotel cinta|🏪 minimarket|🏫 sekolah|🏬 toserba|🏭 pabrik|🏯 kastel Jepang|🏰 kastel|💒 pernikahan|🗼 menara Tokyo|🗽 Patung Liberty|⛪ gereja|🕌 masjid|🛕 pura|🕍 sinagog|⛩️ kuil Shinto|🕋 ka’bah|⛲ air mancur|⛺ tenda|🌁 berkabut|🌃 malam berbintang|🏙️ panorama kota|🌄 matahari terbit di gunung|🌅 matahari terbit|🌆 kota sore hari|🌇 matahari terbenam|🌉 jembatan malam|♨️ sumber air panas|🎠 komidi putar|🛝 perosotan|🎡 kincir ria|🎢 roller coaster|💈 tanda salon|🎪 tenda sirkus|🚂 lokomotif|🚃 gerbong|🚄 kereta ekspres|🚅 kereta peluru|🚆 kereta|🚇 kereta bawah tanah|🚈 light rail|🚉 stasiun|🚊 trem|🚝 monorel|🚌 bus|🚍 bus datang|🚎 bus listrik|🚐 minibus|🚑 ambulans|🚒 pemadam kebakaran|🚓 mobil polisi|🚕 taksi|🚗 mobil|🚙 kendaraan rekreasi|🛻 truk pikap|🚚 truk pengiriman|🚛 lori gandeng|🚜 traktor|🏎️ mobil balap|🏍️ sepeda motor|🛵 motor skuter|🛺 bajaj|🚲 sepeda|🛴 otoped|🛹 papan luncur|🛼 sepatu roda|🚏 halte bus|🛣️ jalan raya|🛤️ rel kereta|⛽ pompa bensin|🛞 roda|🚨 lampu mobil polisi|🚥 lampu lalu lintas horizontal|🚦 lampu lalu lintas vertikal|🛑 rambu stop|🚧 konstruksi|⚓ jangkar|🛟 ban pelampung|⛵ perahu layar|🛶 kano|🚤 perahu cepat|🛳️ kapal penumpang|⛴️ kapal feri|🛥️ perahu bermotor|🚢 kapal|✈️ pesawat|🛩️ pesawat kecil|🛫 lepas landas|🛬 mendarat|🪂 parasut|💺 kursi|🚁 helikopter|🚟 kereta suspensi|🚠 kereta gantung|🚡 trem gantung|🛰️ satelit|🚀 roket|🛸 piring terbang|🛎️ bel meja|🧳 koper|⌛ jam pasir|⏳ jam pasir bergerak|⌚ jam tangan|⏰ jam weker|⏱️ stopwatch|⏲️ penghitung waktu|🕰️ jam perapian|🕛 jam 12|🕐 jam 1|🕑 jam 2|🕒 jam 3|🕓 jam 4|🕔 jam 5|🕕 jam 6|🕖 jam 7|🕗 jam 8|🕘 jam 9|🕙 jam 10|🕚 jam 11",
"Aktivitas":"🎃 jack-o-lantern|🎄 pohon Natal|🎆 kembang api|🎇 kembang api batang|🧨 petasan|✨ berkilau|🎈 balon|🎉 party popper|🎊 bola konfeti|🎋 pohon tanabata|🎍 dekorasi pinus|🎎 boneka Jepang|🎏 bendera ikan koi|🎐 lonceng angin|🎑 perayaan bulan|🧧 amplop merah|🎀 pita|🎁 kado|🎗️ pita pengingat|🎟️ tiket masuk|🎫 tiket|🎖️ medali militer|🏆 piala|🏅 medali olahraga|🥇 medali emas|🥈 medali perak|🥉 medali perunggu|⚽ bola sepak|⚾ bisbol|🥎 sofbol|🏀 bola basket|🏐 bola voli|🏈 American football|🏉 rugbi|🎾 tenis|🥏 lempar cakram|🎳 bowling|🏏 kriket|🏑 hoki lapangan|🏒 hoki es|🥍 lacrosse|🏓 ping pong|🏸 bulu tangkis|🥊 sarung tinju|🥋 seragam beladiri|🥅 gawang|⛳ bendera golf|⛸️ seluncur es|🎣 pancing|🤿 kacamata selam|🎽 kaos lari|🎿 ski|🛷 kereta luncur|🥌 batu curling|🎯 dart|🪀 yo-yo|🪁 layang-layang|🔫 pistol air|🎱 biliar 8 bola|🔮 bola kristal|🪄 tongkat ajaib|🎮 video game|🕹️ joystick|🎰 mesin slot|🎲 dadu|🧩 keping puzzle|🧸 boneka beruang|🪅 pinata|🪩 bola disko|🪆 boneka bersarang|♠️ waru|♥️ hati kartu|♦️ wajik|♣️ keriting|♟️ pion catur|🃏 joker|🀄 naga merah mahyong|🎴 kartu bunga|🎭 seni drama|🖼️ bingkai gambar|🎨 palet pelukis|🧵 benang|🪡 jarum jahit|🧶 gulungan benang|🪢 simpul",
"Objek":"👓 kacamata|🕶️ kacamata hitam|🥽 kacamata renang|🥼 jas laboratorium|🦺 rompi pengaman|👔 dasi|👕 kaos|👖 jeans|🧣 syal|🧤 sarung tangan|🧥 mantel|🧦 kaus kaki|👗 gaun|👘 kimono|🥻 sari|🩱 pakaian renang|🩲 celana renang|🩳 celana pendek|👙 bikini|👚 pakaian wanita|🪭 kipas lipat|👛 dompet|👜 tas jinjing|👝 kantung|🛍️ tas belanja|🎒 tas sekolah|🩴 sandal jepit|👞 sepatu pria|👟 sepatu lari|🥾 sepatu mendaki|🥿 sepatu flat|👠 hak tinggi|👡 sandal wanita|🩰 sepatu balet|👢 sepatu bot|🪮 sisir garpu|👑 mahkota|👒 topi wanita|🎩 topi tinggi|🎓 topi wisuda|🧢 topi berlidah|🪖 helm tentara|⛑️ helm palang putih|📿 tasbih|💄 lipstik|💍 cincin|💎 batu permata|🔇 speaker mati|🔈 volume rendah|🔉 volume sedang|🔊 volume tinggi|📢 pengeras suara|📣 megafon|📯 trompet pos|🔔 lonceng|🔕 lonceng dicoret|🎼 naskah musik|🎵 not musik|🎶 not-not musik|🎙️ mikrofon studio|🎚️ penggeser|🎛️ kenop kontrol|🎤 mikrofon|🎧 headphone|📻 radio|🎷 saksofon|🪗 akordeon|🎸 gitar|🎹 keyboard musik|🎺 trompet|🎻 biola|🪕 banjo|🥁 drum|🪘 gendang|🪇 marakas|🪈 seruling|📱 ponsel|📲 telepon masuk|☎️ telepon|📞 gagang telepon|📟 pager|📠 faks|🔋 baterai|🪫 baterai lemah|🔌 steker|💻 laptop|🖥️ desktop|🖨️ printer|⌨️ keyboard|🖱️ mouse|🖲️ trackball|💽 disk komputer|💾 disket|💿 disk optik|📀 dvd|🧮 sempoa|🎥 kamera film|🎞️ frame film|📽️ proyektor|🎬 papan sutradara|📺 televisi|📷 kamera|📸 kamera flash|📹 kamera video|📼 kaset video|🔍 kaca pembesar kiri|🔎 kaca pembesar kanan|🕯️ lilin|💡 bohlam|🔦 senter|🏮 lampion merah|🪔 lampu diya|📔 buku catatan bersampul|📕 buku tertutup|📖 buku terbuka|📗 buku hijau|📘 buku biru|📙 buku oranye|📚 buku|📓 buku catatan|📒 buku besar|📃 halaman tergulung|📜 gulungan|📄 halaman|📰 koran|🗞️ gulungan koran|📑 penanda halaman|🔖 pembatas buku|🏷️ label|💰 kantung uang|🪙 koin|💴 yen|💵 dolar|💶 euro|💷 pound|💸 uang bersayap|💳 kartu kredit|🧾 kuitansi|💹 bagan naik yen|✉️ amplop|📧 email|📨 amplop datang|📩 amplop panah|📤 kotak keluar|📥 kotak masuk|📦 paket|📫 kotak surat|📮 kotak pos|🗳️ kotak surat suara|✏️ pensil|✒️ ujung pena|🖋️ pena tinta|🖊️ pena|🖌️ kuas|🖍️ krayon|📝 memo|💼 tas kantor|📁 folder|📂 folder terbuka|🗂️ pembagi kartu|📅 kalender|📆 kalender sobek|🗒️ catatan spiral|🗓️ kalender spiral|📇 indeks kartu|📈 bagan naik|📉 bagan turun|📊 diagram batang|📋 papan klip|📌 paku penanda|📍 paku bulat|📎 klip kertas|🖇️ klip tertaut|📏 penggaris lurus|📐 penggaris segitiga|✂️ gunting|🗃️ kotak file|🗄️ lemari file|🗑️ keranjang sampah|🔒 gembok|🔓 gembok terbuka|🔏 gembok dengan pena|🔐 gembok dengan kunci|🔑 kunci|🗝️ kunci antik|🔨 palu|🪓 kapak|⛏️ beliung|⚒️ palu dan beliung|🛠️ palu dan kunci inggris|🗡️ belati|⚔️ pedang bersilang|💣 bom|🪃 bumerang|🏹 busur dan panah|🛡️ perisai|🪚 gergaji|🔧 kunci inggris|🪛 obeng|🔩 mur dan baut|⚙️ roda gigi|🗜️ klem|⚖️ timbangan|🦯 tongkat tunanetra|🔗 tautan|⛓️ rantai|🪝 kait|🧰 kotak perkakas|🧲 magnet|🪜 tangga|⚗️ alembic|🧪 tabung uji|🧫 cawan petri|🧬 dna|🔬 mikroskop|🔭 teleskop|📡 antena satelit|💉 suntikan|🩸 tetesan darah|💊 pil|🩹 plester|🩼 kruk|🩺 stetoskop|🩻 sinar-x|🚪 pintu|🛗 elevator|🪞 cermin|🪟 jendela|🛏️ tempat tidur|🛋️ sofa dan lampu|🪑 bangku|🚽 toilet|🪠 penyedot wc|🚿 shower|🛁 bathtub|🪤 perangkap tikus|🪒 pisau cukur|🧴 botol losion|🧷 peniti|🧹 sapu|🧺 keranjang|🧻 gulungan kertas|🪣 ember|🧼 sabun|🫧 gelembung|🪥 sikat gigi|🧽 spons|🧯 pemadam api|🛒 troli belanja|🚬 rokok|⚰️ peti mati|🪦 batu nisan|⚱️ guci abu|🧿 jimat nazar|🪬 hamsa|🗿 moai|🪧 plakat|🪪 kartu identitas",
"Simbol":"🏧 tanda ATM|🚮 buang sampah|🚰 air minum|♿ kursi roda|🚹 toilet pria|🚺 toilet wanita|🚻 kamar kecil|🚼 simbol bayi|🚾 kloset air|🛂 kontrol paspor|🛃 bea cukai|🛄 bagasi|🛅 koper tertinggal|⚠️ peringatan|🚸 anak menyeberang|⛔ dilarang masuk|🚫 dilarang|🚳 dilarang bersepeda|🚭 dilarang merokok|🚯 dilarang buang sampah|🚱 air tidak layak minum|🚷 pejalan kaki dilarang|📵 dilarang ponsel|🔞 di bawah 18 tahun|☢️ radioaktif|☣️ biohazard|⬆️ panah atas|↗️ panah kanan atas|➡️ panah kanan|↘️ panah kanan bawah|⬇️ panah bawah|↙️ panah kiri bawah|⬅️ panah kiri|↖️ panah kiri atas|↕️ panah atas bawah|↔️ panah kiri kanan|↩️ panah melengkung kiri|↪️ panah melengkung kanan|⤴️ panah melengkung atas|⤵️ panah melengkung bawah|🔃 panah searah jarum jam|🔄 panah berlawanan jarum jam|🔙 BACK|🔚 END|🔛 ON!|🔜 SOON|🔝 TOP|🛐 tempat ibadah|⚛️ atom|🕉️ om|✡️ bintang Daud|☸️ roda dharma|☯️ yin yang|✝️ salib latin|☦️ salib ortodoks|☪️ bintang dan bulan|☮️ simbol damai|🕎 menorah|🔯 bintang enam titik|🪯 khanda|♈ Aries|♉ Taurus|♊ Gemini|♋ Cancer|♌ Leo|♍ Virgo|♎ Libra|♏ Scorpio|♐ Sagitarius|♑ Capricorn|♒ Aquarius|♓ Pisces|⛎ Ophiuchus|🔀 acak lagu|🔁 ulangi|🔂 ulangi satu lagu|▶️ putar|⏩ maju cepat|⏭️ lagu berikutnya|⏯️ putar atau jeda|◀️ mundur|⏪ mundur cepat|⏮️ lagu terakhir|🔼 naik|⏫ naik cepat|🔽 turun|⏬ turun cepat|⏸️ jeda|⏹️ berhenti|⏺️ rekam|⏏️ keluarkan|🎦 film|🔅 redupkan|🔆 cerahkan|📶 batang antena|🛜 nirkabel|📳 mode getar|📴 ponsel nonaktif|♀️ simbol wanita|♂️ simbol pria|⚧️ transgender|✖️ kali|➕ tambah|➖ kurang|➗ bagi|🟰 sama dengan|♾️ tak terhingga|‼️ seru ganda|⁉️ seru dan tanya|❓ tanya merah|❔ tanya putih|❕ seru putih|❗ seru merah|〰️ garis bergelombang|💱 kurs|💲 tanda dolar|⚕️ simbol kedokteran|♻️ daur ulang|⚜️ fleur-de-lis|🔱 trisula|📛 lencana nama|🔰 pemula Jepang|⭕ lingkaran besar|✅ centang putih|☑️ kotak bercentang|✔️ centang|❌ tanda silang|❎ tombol silang|➰ untaian bergelombang|➿ untaian ganda|〽️ alternasi|✳️ bintang delapan lancip|✴️ bintang delapan|❇️ kilauan|©️ hak cipta|®️ terdaftar|™️ merek dagang|🫟 percikan|#️⃣ keycap #|*️⃣ keycap *|0️⃣ keycap 0|1️⃣ keycap 1|2️⃣ keycap 2|3️⃣ keycap 3|4️⃣ keycap 4|5️⃣ keycap 5|6️⃣ keycap 6|7️⃣ keycap 7|8️⃣ keycap 8|9️⃣ keycap 9|🔟 keycap 10|🔠 huruf kapital|🔡 huruf kecil|🔢 angka|🔣 simbol|🔤 huruf latin|🅰️ A|🆎 AB|🅱️ B|🆑 CL|🅾️ O|🅿️ P|🆘 SOS|🆒 COOL|🆓 FREE|🆕 NEW|🆖 NG|🆗 OK|🆙 UP!|🆚 VS|ℹ️ informasi|🆔 ID|Ⓜ️ M dalam lingkaran|🔴 lingkaran merah|🟠 lingkaran oranye|🟡 lingkaran kuning|🟢 lingkaran hijau|🔵 lingkaran biru|🟣 lingkaran ungu|🟤 lingkaran cokelat|⚫ lingkaran hitam|⚪ lingkaran putih|🟥 persegi merah|🟧 persegi oranye|🟨 persegi kuning|🟩 persegi hijau|🟦 persegi biru|🟪 persegi ungu|🟫 persegi cokelat|⬛ persegi besar hitam|⬜ persegi besar putih|◼️ persegi medium hitam|◻️ persegi medium putih|▪️ persegi kecil hitam|▫️ persegi kecil putih|🔶 wajik oranye besar|🔷 wajik biru besar|🔸 wajik oranye kecil|🔹 wajik biru kecil|🔺 segitiga merah atas|🔻 segitiga merah bawah|💠 wajik bertitik|🔘 tombol radio|🔳 tombol persegi putih|🔲 tombol persegi hitam"
};
var SPECIAL_FLAGS = "🏁 bendera kotak-kotak|🚩 bendera segitiga|🎌 bendera menyilang|🏴 bendera hitam|🏳️ bendera putih|🏳️‍🌈 bendera pelangi|🏳️‍⚧️ bendera transgender|🏴‍☠️ bendera bajak laut|🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inggris|🏴󠁧󠁢󠁳󠁣󠁴󠁿 Skotlandia|🏴󠁧󠁢󠁷󠁬󠁳󠁿 Wales";

  var DATA = {}, ORDER = [], currentCategory = "Senyum & Emosi", recent = [];
  var selectedTone = "", target = "chat", inited = false, isOpen = false;
  var RECENT_KEY = "pesaner_emoji_recent";
  var CATEGORY_ICONS = {"Terbaru":"🕘","Senyum & Emosi":"😄","Tangan & Tubuh":"🖐️","Orang":"🧑","Hewan & Alam":"🐱","Makanan & Minuman":"🍔","Perjalanan":"🚀","Aktivitas":"⚽","Objek":"💡","Simbol":"🔣","Bendera":"🏁"};
  var $ = function (id) { return document.getElementById(id); };

  function parseData(s) {
    return s.split("|").map(function (item) {
      var hasTone = item.charAt(0) === "~";
      if (hasTone) item = item.slice(1);
      var sp = item.indexOf(" ");
      return { e: item.slice(0, sp), n: item.slice(sp + 1), t: hasTone };
    });
  }

  function buildData() {
    Object.keys(RAW).forEach(function (k) { DATA[k] = parseData(RAW[k]); });
    var flags = parseData(SPECIAL_FLAGS), dn = null;
    try { dn = new Intl.DisplayNames(["id"], { type: "region" }); } catch (e) {}
    if (dn) {
      for (var a = 65; a < 91; a++) for (var b = 65; b < 91; b++) {
        var code = String.fromCharCode(a, b), name;
        try { name = dn.of(code); } catch (err) { continue; }
        if (!name || name === code || name === "Wilayah Tidak Dikenal") continue;
        flags.push({ e: String.fromCodePoint(127397 + a, 127397 + b), n: name, t: false });
      }
    }
    DATA["Bendera"] = flags;
    ORDER = ["Terbaru"].concat(Object.keys(DATA));
    try { var r = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); if (Array.isArray(r)) recent = r.filter(function (x) { return x && x.e; }).slice(0, 40); } catch (e) {}
  }

  function applySkinTone(item) {
    if (!item.t || !selectedTone) return item.e;
    var parts = item.e.split("\u200D");
    parts[0] = parts[0].replace(/\uFE0F/g, "") + selectedTone;
    return parts.join("\u200D");
  }

  function renderTabs() {
    var box = $("emo-tabs"), hasSearch = $("emo-search").value.trim().length > 0;
    box.innerHTML = "";
    ORDER.forEach(function (cat) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "emo-tab" + (cat === currentCategory && !hasSearch ? " active" : "");
      b.textContent = CATEGORY_ICONS[cat] || "🏷️";
      b.title = cat; b.setAttribute("aria-label", cat);
      b.onclick = function () {
        currentCategory = cat;
        $("emo-search").value = ""; $("emo-clear").style.display = "none";
        renderTabs(); renderGrid(); $("emo-scroll").scrollTop = 0;
      };
      box.appendChild(b);
    });
    var act = box.querySelector(".active");
    if (act && act.scrollIntoView) { try { box.scrollLeft = act.offsetLeft - 8; } catch (e) {} }
  }

  function setPreview(sym, name) { $("emo-prev-sym").textContent = sym; $("emo-prev-name").textContent = name; }

  function renderGrid() {
    var q = $("emo-search").value.trim().toLowerCase(), list = [];
    if (q) {
      Object.keys(DATA).forEach(function (cat) {
        DATA[cat].forEach(function (it) { if (it.n.toLowerCase().indexOf(q) > -1 || it.e.indexOf(q) > -1) list.push(it); });
      });
    } else if (currentCategory === "Terbaru") list = recent;
    else list = DATA[currentCategory] || [];

    $("emo-count").textContent = list.length + " emoji" + (q ? " ditemukan" : "");
    if (!q) setPreview(CATEGORY_ICONS[currentCategory] || "✨", currentCategory);
    var grid = $("emo-grid"); grid.innerHTML = "";
    if (!list.length) {
      var d = document.createElement("div"); d.className = "emo-empty";
      d.innerHTML = q ? "<b>🔍</b>Tidak ditemukan. Coba kata lain, mis. “senang”, “kucing”, “kopi”."
                      : "<b>🕘</b>Belum ada riwayat. Pilih emoji apa saja untuk memulai.";
      grid.appendChild(d); return;
    }
    var frag = document.createDocumentFragment();
    list.forEach(function (item) {
      var ch = applySkinTone(item), c = document.createElement("button");
      c.type = "button"; c.className = "emo-item"; c.textContent = ch;
      c.setAttribute("aria-label", item.n); c.title = item.n;
      c.onmouseenter = c.onfocus = function () { setPreview(ch, item.n); };
      c.onclick = function () { pick(ch, item); };
      frag.appendChild(c);
    });
    grid.appendChild(frag);
  }

  function pick(ch, item) {
    var el = $(target + "-input");
    if (el) {
      var s = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      var e = typeof el.selectionEnd === "number" ? el.selectionEnd : s;
      el.setRangeText(ch, s, e, "end");
      // memicu handler oninput asli (autoGrowTextarea, updateChatInputMode)
      el.dispatchEvent(new Event("input", { bubbles: true }));
      if (window.matchMedia && matchMedia("(pointer:fine)").matches) { try { el.focus({ preventScroll: true }); } catch (x) {} }
    }
    recent = recent.filter(function (r) { return r.e !== item.e; });
    recent.unshift({ e: item.e, n: item.n, t: item.t });
    if (recent.length > 40) recent = recent.slice(0, 40);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch (x) {}
    if (currentCategory === "Terbaru" && !$("emo-search").value.trim()) { /* daftar terbaru diperbarui saat dibuka kembali */ }
  }

  function position() {
    var btn = $(target + "-emoji-btn"), p = $("emoji-picker");
    if (!btn || !isOpen) return;
    var r = btn.getBoundingClientRect(), vv = window.visualViewport;
    var vw = vv ? vv.width : window.innerWidth, offL = vv ? vv.offsetLeft : 0;
    var w = Math.min(380, vw - 16);
    var h = Math.max(220, Math.min(420, r.top - 16));
    p.style.width = w + "px"; p.style.height = h + "px";
    p.style.left = Math.max(offL + 8, Math.min(r.right - w, offL + vw - w - 8)) + "px";
    p.style.top = Math.max(8, r.top - h - 8) + "px";
  }

  function open(t) {
    if (!inited) { buildData(); bind(); inited = true; }
    target = t || "chat"; isOpen = true;
    $("emoji-picker").classList.add("open");
    renderTabs(); renderGrid(); position();
    var b = $(target + "-emoji-btn"); if (b) b.setAttribute("aria-expanded", "true");
  }
  function close() {
    isOpen = false;
    $("emoji-picker").classList.remove("open");
    ["chat", "group"].forEach(function (k) { var b = $(k + "-emoji-btn"); if (b) b.setAttribute("aria-expanded", "false"); });
  }
  function toggle(t) { (isOpen && target === t) ? close() : open(t); }

  function bind() {
    var p = $("emoji-picker"), search = $("emo-search");
    // jaga fokus & keyboard di kolom pesan saat mengetuk panel
    p.addEventListener("mousedown", function (e) { if (e.target !== search) e.preventDefault(); });
    search.addEventListener("input", function () {
      $("emo-clear").style.display = search.value.trim() ? "block" : "none";
      renderTabs(); renderGrid(); $("emo-scroll").scrollTop = 0;
    });
    $("emo-clear").onclick = function () { search.value = ""; $("emo-clear").style.display = "none"; renderTabs(); renderGrid(); search.focus(); };
    Array.prototype.forEach.call(document.querySelectorAll("#emo-tones .emo-tone"), function (b, _, all) {
      b.onclick = function () {
        Array.prototype.forEach.call(all, function (x) { x.classList.remove("active"); });
        b.classList.add("active"); selectedTone = b.getAttribute("data-tone") || ""; renderGrid();
      };
    });
    document.addEventListener("pointerdown", function (e) {
      if (!isOpen) return;
      if (p.contains(e.target)) return;
      var t = e.target.closest && e.target.closest(".emoji-trigger");
      if (t) return; // tombol pemicu menangani toggle sendiri
      close();
    }, true);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) close(); });
    window.addEventListener("resize", position);
    if (window.visualViewport) { visualViewport.addEventListener("resize", position); visualViewport.addEventListener("scroll", position); }
  }

  window.toggleEmojiPicker = toggle;
  window.closeEmojiPicker = close;
})();
