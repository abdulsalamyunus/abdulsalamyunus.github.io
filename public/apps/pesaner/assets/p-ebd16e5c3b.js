
(function(){
  // 12 EXPANDED DIVERSE CHARACTERS (Cute, Nature, Electric, Rock, Fire, Punk, Marine, Ice, Cyber, Cosmic, Wind, Amethyst)
  const ROSTER = [
    {
      id: 'pufflet',
      name: 'Pufflet',
      archetype: 'Cloud-Fairy',
      element: 'Charm Aether',
      icon: '🌸',
      badgeColor: 'bg-pink-500',
      gradient: 'from-pink-300 via-rose-400 to-purple-500',
      stageBg: 'radial-gradient(circle at 50% 30%, #EC4899 0%, #701A75 100%)',
      quote: 'Puff-puff! Sweet dreams and warm hugs! 🌸',
      bio: 'Gentle cotton-cloud fairy monster with floating pastel wings and warm stardust.',
      soundType: 'fairy',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <circle cx="50" cy="55" r="30" fill="#F472B6"/>
        <circle cx="32" cy="70" r="10" fill="#FB7185"/>
        <circle cx="68" cy="70" r="10" fill="#FB7185"/>
        <ellipse cx="32" cy="30" rx="7" ry="11" fill="#FDA4AF" transform="rotate(-20 32 30)"/>
        <ellipse cx="68" cy="30" rx="7" ry="11" fill="#FDA4AF" transform="rotate(20 68 30)"/>
        <g class="anim-blink">
          <ellipse cx="40" cy="50" rx="4.5" ry="6" fill="#0C4A6E"/><circle cx="38" cy="48" r="1.8" fill="#FFF"/>
          <ellipse cx="60" cy="50" rx="4.5" ry="6" fill="#0C4A6E"/><circle cx="58" cy="48" r="1.8" fill="#FFF"/>
        </g>
        <circle cx="33" cy="58" r="4" fill="#FDA4AF"/>
        <circle cx="67" cy="58" r="4" fill="#FDA4AF"/>
        <path d="M 47 57 Q 50 61 53 57" fill="none" stroke="#881337" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'sproutling',
      name: 'Sproutling',
      archetype: 'Flora-Dino',
      element: 'Nature Bloom',
      icon: '🌿',
      badgeColor: 'bg-emerald-600',
      gradient: 'from-emerald-300 via-teal-400 to-green-600',
      stageBg: 'radial-gradient(circle at 50% 30%, #059669 0%, #022C22 100%)',
      quote: 'Saurrr! Fresh sunny leaves ready to grow! 🍃',
      bio: 'Chubby little dinosaur sprout with vibrant foliage crowns and sunny seed freckles.',
      soundType: 'grass',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <path d="M 50 25 Q 40 5 50 2 Q 60 5 50 25" fill="#34D399" stroke="#047857" stroke-width="1.5"/>
        <ellipse cx="50" cy="62" rx="30" ry="26" fill="#10B981"/>
        <ellipse cx="50" cy="67" rx="19" ry="16" fill="#A7F3D0" opacity="0.6"/>
        <g class="anim-blink">
          <ellipse cx="39" cy="53" rx="4" ry="5.5" fill="#064E3B"/><circle cx="37" cy="51" r="1.5" fill="#FFF"/>
          <ellipse cx="61" cy="53" rx="4" ry="5.5" fill="#064E3B"/><circle cx="59" cy="51" r="1.5" fill="#FFF"/>
        </g>
        <ellipse cx="33" cy="61" rx="3.5" ry="2.5" fill="#F472B6"/>
        <ellipse cx="67" cy="61" rx="3.5" ry="2.5" fill="#F472B6"/>
        <path d="M 47 62 Q 50 65 53 62" fill="none" stroke="#064E3B" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'voltkit',
      name: 'Voltkit',
      archetype: 'Electric-Fox',
      element: 'Volt Pulse',
      icon: '⚡',
      badgeColor: 'bg-amber-500',
      gradient: 'from-amber-300 via-yellow-400 to-orange-500',
      stageBg: 'radial-gradient(circle at 50% 30%, #F59E0B 0%, #78350F 100%)',
      quote: 'Zapp-chuuu! Static sparks and hugs ready! ⚡',
      bio: 'Playful spark fox with lightning ears and electric pulse cheeks vibrating with joy.',
      soundType: 'electric',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="70,65 92,50 82,48 98,30 80,40 85,45 70,55" fill="#F59E0B"/>
        <polygon points="32,38 20,8 44,24" fill="#FBBF24"/>
        <polygon points="68,38 80,8 56,24" fill="#FBBF24"/>
        <ellipse cx="50" cy="60" rx="31" ry="27" fill="#FBBF24"/>
        <ellipse cx="50" cy="65" rx="18" ry="16" fill="#FEF08A"/>
        <circle cx="34" cy="61" r="6.5" fill="#EF4444"/>
        <circle cx="66" cy="61" r="6.5" fill="#EF4444"/>
        <g class="anim-blink">
          <ellipse cx="40" cy="52" rx="4.5" ry="6" fill="#180C00"/><circle cx="38" cy="50" r="1.8" fill="#FFF"/>
          <ellipse cx="60" cy="52" rx="4.5" ry="6" fill="#180C00"/><circle cx="58" cy="50" r="1.8" fill="#FFF"/>
        </g>
        <path d="M 47 58 Q 50 61 53 58" fill="none" stroke="#3A1D00" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'pebblor',
      name: 'Pebblor-Rex',
      archetype: 'Cobalt Golem',
      element: 'Terra Crystal',
      icon: '🗿',
      badgeColor: 'bg-cyan-600',
      gradient: 'from-cyan-300 via-sky-500 to-slate-700',
      stageBg: 'radial-gradient(circle at 50% 30%, #0284C7 0%, #0B1E38 100%)',
      quote: 'CLANK! Unbreakable cobalt armor guards our friends! 🪨',
      bio: 'Heavy stone titan with glowing cyan crystal veins and sturdy rock knuckle fists.',
      soundType: 'rock',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="50,22 75,34 78,65 65,85 35,85 22,65 25,34" fill="#0284C7" stroke="#082F49" stroke-width="2"/>
        <circle cx="12" cy="70" r="8" fill="#38BDF8"/>
        <circle cx="88" cy="70" r="8" fill="#38BDF8"/>
        <ellipse cx="40" cy="50" rx="4" ry="3" fill="#FACC15"/>
        <ellipse cx="60" cy="50" rx="4" ry="3" fill="#FACC15"/>
        <path d="M 50 25 L 53 45 L 43 58 L 56 70" stroke="#38BDF8" stroke-width="2" fill="none"/>
      </svg>`
    },
    {
      id: 'pyrofang',
      name: 'Pyrofang',
      archetype: 'Magma-Wolf',
      element: 'Volcanic Lava',
      icon: '🌋',
      badgeColor: 'bg-red-600',
      gradient: 'from-amber-400 via-orange-500 to-red-700',
      stageBg: 'radial-gradient(circle at 50% 30%, #DC2626 0%, #450A0A 100%)',
      quote: 'HOOOOWL! Molten magma fangs scorch through any obstacle! 💥',
      bio: 'Edgy obsidian wolf with glowing magma mane and fierce glowing ember eyes.',
      soundType: 'lava',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="30,40 18,12 40,28" fill="#1F2937" stroke="#EA580C" stroke-width="1.5"/>
        <polygon points="70,40 82,12 60,28" fill="#1F2937" stroke="#EA580C" stroke-width="1.5"/>
        <polygon points="50,30 73,48 68,78 50,88 32,78 27,48" fill="#111827" stroke="#DC2626" stroke-width="2"/>
        <ellipse cx="40" cy="52" rx="4.5" ry="3" fill="#FEF08A"/>
        <ellipse cx="60" cy="52" rx="4.5" ry="3" fill="#FEF08A"/>
        <polygon points="45,68 50,75 55,68" fill="#FFF"/>
      </svg>`
    },
    {
      id: 'riffgore',
      name: 'Riffgore',
      archetype: 'Punk Gargoyle',
      element: 'Heavy Rock',
      icon: '🎸',
      badgeColor: 'bg-purple-700',
      gradient: 'from-purple-400 via-fuchsia-600 to-indigo-900',
      stageBg: 'radial-gradient(circle at 50% 30%, #7E22CE 0%, #1A0730 100%)',
      quote: 'LET IT SHRED! Rock riffs shatter the sound barrier! 🎸⚡',
      bio: 'Punk obsidian gargoyle wielding an electric crystal guitar and studded rock horns.',
      soundType: 'rockriff',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="35,30 22,8 45,22" fill="#9333EA"/>
        <polygon points="65,30 78,8 55,22" fill="#9333EA"/>
        <circle cx="50" cy="58" r="26" fill="#1E1B4B" stroke="#C084FC" stroke-width="2"/>
        <rect x="25" y="60" width="50" height="8" rx="4" fill="#F43F5E" transform="rotate(-20 50 64)"/>
        <ellipse cx="40" cy="50" rx="4" ry="3" fill="#22D3EE"/>
        <ellipse cx="60" cy="50" rx="4" ry="3" fill="#22D3EE"/>
      </svg>`
    },
    {
      id: 'aquafloof',
      name: 'Aquafloof',
      archetype: 'Tide-Axolotl',
      element: 'Tidal Marine',
      icon: '🌊',
      badgeColor: 'bg-cyan-500',
      gradient: 'from-cyan-300 via-sky-400 to-blue-600',
      stageBg: 'radial-gradient(circle at 50% 30%, #06B6D4 0%, #082F49 100%)',
      quote: 'Blub-blub! Bioluminescent waves sparkle deep underwater! 🫧',
      bio: 'Gentle marine axolotl with translucent coral frills and bubbling pearl cheeks.',
      soundType: 'water',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <path d="M 28 45 C 10 35 15 55 25 58" fill="#38BDF8"/>
        <path d="M 72 45 C 90 35 85 55 75 58" fill="#38BDF8"/>
        <ellipse cx="50" cy="60" rx="28" ry="24" fill="#38BDF8"/>
        <circle cx="25" cy="25" r="5" fill="#E0F2FE" opacity="0.6"/>
        <circle cx="78" cy="22" r="6" fill="#E0F2FE" opacity="0.6"/>
        <g class="anim-blink">
          <ellipse cx="40" cy="55" rx="4" ry="5.5" fill="#082F49"/><circle cx="38" cy="53" r="1.5" fill="#FFF"/>
          <ellipse cx="60" cy="55" rx="4" ry="5.5" fill="#082F49"/><circle cx="58" cy="53" r="1.5" fill="#FFF"/>
        </g>
        <circle cx="34" cy="63" r="4" fill="#BAE6FD"/>
        <circle cx="66" cy="63" r="4" fill="#BAE6FD"/>
      </svg>`
    },
    {
      id: 'glaciopup',
      name: 'Glaciopup',
      archetype: 'Frost-Husky',
      element: 'Blizzard Ice',
      icon: '❄️',
      badgeColor: 'bg-sky-400',
      gradient: 'from-sky-200 via-cyan-300 to-blue-500',
      stageBg: 'radial-gradient(circle at 50% 30%, #38BDF8 0%, #0C4A6E 100%)',
      quote: 'Yip-brrr! Crisp snowflakes sparkle on our frozen paws! ❄️✨',
      bio: 'Arctic ice puppy crowned with diamond-cut frost horns and chilled mist breath.',
      soundType: 'ice',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="35,35 25,10 42,22" fill="#E0F2FE" stroke="#0284C7" stroke-width="1"/>
        <polygon points="65,35 75,10 58,22" fill="#E0F2FE" stroke="#0284C7" stroke-width="1"/>
        <circle cx="50" cy="60" r="26" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
        <polygon points="50,38 53,44 50,50 47,44" fill="#0284C7"/>
        <g class="anim-blink">
          <ellipse cx="40" cy="55" rx="3.5" ry="4.5" fill="#0369A1"/><circle cx="39" cy="53" r="1.2" fill="#FFF"/>
          <ellipse cx="60" cy="55" rx="3.5" ry="4.5" fill="#0369A1"/><circle cx="59" cy="53" r="1.2" fill="#FFF"/>
        </g>
      </svg>`
    },
    {
      id: 'mechapulse',
      name: 'Mecha-Byte',
      archetype: 'Cyber-Drone',
      element: 'Neo Matrix',
      icon: '🤖',
      badgeColor: 'bg-emerald-500',
      gradient: 'from-emerald-300 via-teal-400 to-slate-900',
      stageBg: 'radial-gradient(circle at 50% 30%, #10B981 0%, #022C22 100%)',
      quote: 'BEEP-BOOP! Neural sync calibrated at 99.9% clock speed! ⚙️⚡',
      bio: 'Futuristic pocket android with glowing laser antennae and LED visor expressions.',
      soundType: 'cyber',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <line x1="50" y1="32" x2="50" y2="15" stroke="#10B981" stroke-width="2.5"/>
        <circle cx="50" cy="12" r="3.5" fill="#34D399"/>
        <rect x="25" y="32" width="50" height="46" rx="14" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
        <rect x="33" y="44" width="34" height="18" rx="8" fill="#022C22" stroke="#10B981" stroke-width="1.5"/>
        <rect x="38" y="50" width="8" height="6" rx="2" fill="#34D399"/>
        <rect x="54" y="50" width="8" height="6" rx="2" fill="#34D399"/>
      </svg>`
    },
    {
      id: 'nebulaowl',
      name: 'Nebula-Owl',
      archetype: 'Cosmic-Stargazer',
      element: 'Astro Gravity',
      icon: '🌌',
      badgeColor: 'bg-indigo-600',
      gradient: 'from-violet-300 via-indigo-500 to-purple-800',
      stageBg: 'radial-gradient(circle at 50% 30%, #6366F1 0%, #1E1B4B 100%)',
      quote: 'Hoo-hooo! The astral constellations align in our favor! 🪐✨',
      bio: 'Mystical cosmic owl with orbiting planetary rings and starlight eyes.',
      soundType: 'cosmic',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <ellipse cx="50" cy="60" rx="42" ry="12" fill="none" stroke="#FDE047" stroke-width="1.8" stroke-dasharray="4,3" transform="rotate(-15 50 60)"/>
        <ellipse cx="50" cy="58" rx="26" ry="25" fill="#6366F1"/>
        <circle cx="39" cy="52" r="8" fill="#FDE047"/>
        <circle cx="39" cy="52" r="4" fill="#1E1B4B"/>
        <circle cx="61" cy="52" r="8" fill="#FDE047"/>
        <circle cx="61" cy="52" r="4" fill="#1E1B4B"/>
        <polygon points="48,59 52,59 50,64" fill="#F97316"/>
      </svg>`
    },
    {
      id: 'zephyrix',
      name: 'Zephyrix',
      archetype: 'Sky-Gryphon',
      element: 'Aero Cyclone',
      icon: '🌪️',
      badgeColor: 'bg-teal-500',
      gradient: 'from-teal-300 via-emerald-400 to-cyan-700',
      stageBg: 'radial-gradient(circle at 50% 30%, #14B8A6 0%, #042F2E 100%)',
      quote: 'SKREEE! Swift tailwinds grant boundless agility! 🍃💨',
      bio: 'Feathered cyclone griffin cub with sharp breeze plumage and tempest gust wings.',
      soundType: 'wind',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <path d="M 50 32 Q 42 10 50 6 Q 58 10 50 32" fill="#5EEAD4" stroke="#0F766E" stroke-width="1.5"/>
        <ellipse cx="50" cy="60" rx="27" ry="23" fill="#2DD4BF"/>
        <g class="anim-blink">
          <ellipse cx="40" cy="55" rx="4" ry="5" fill="#042F2E"/><circle cx="38" cy="53" r="1.5" fill="#FFF"/>
          <ellipse cx="60" cy="55" rx="4" ry="5" fill="#042F2E"/><circle cx="58" cy="53" r="1.5" fill="#FFF"/>
        </g>
        <polygon points="47,58 53,58 50,64" fill="#FBBF24"/>
      </svg>`
    },
    {
      id: 'amethysta',
      name: 'Amethysta',
      archetype: 'Gem-Dragon',
      element: 'Prism Jewel',
      icon: '💎',
      badgeColor: 'bg-fuchsia-600',
      gradient: 'from-fuchsia-300 via-purple-500 to-indigo-800',
      stageBg: 'radial-gradient(circle at 50% 30%, #C026D3 0%, #3B0764 100%)',
      quote: 'Gleam-gleam! Faceted amethyst scales reflect crystalline rays! 💎✨',
      bio: 'Sparkling jewel dragon hatchling with crystalline horn shards and prismatic light breath.',
      soundType: 'gem',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="50,15 62,35 38,35" fill="#F0ABFC" stroke="#A21CAF" stroke-width="1.5"/>
        <polygon points="30,35 15,18 35,28" fill="#E879F9"/>
        <polygon points="70,35 85,18 65,28" fill="#E879F9"/>
        <ellipse cx="50" cy="62" rx="27" ry="24" fill="#C026D3"/>
        <polygon points="50,48 56,58 44,58" fill="#FDF4FF"/>
        <g class="anim-blink">
          <ellipse cx="39" cy="56" rx="4" ry="5" fill="#3B0764"/><circle cx="37" cy="54" r="1.5" fill="#FFF"/>
          <ellipse cx="61" cy="56" rx="4" ry="5" fill="#3B0764"/><circle cx="59" cy="54" r="1.5" fill="#FFF"/>
        </g>
      </svg>`
    },
    {
      id: 'wrenchling',
      name: 'Wrenchling',
      archetype: 'Tinker-Raccoon',
      element: 'Forge Gear',
      icon: '🔧',
      badgeColor: 'bg-orange-500',
      gradient: 'from-amber-300 via-orange-500 to-stone-800',
      stageBg: 'radial-gradient(circle at 50% 30%, #F97316 0%, #431407 100%)',
      quote: 'Tink-tink! Bring me anything broken, I will fix it good as new! 🔧',
      bio: 'Cheerful tinker raccoon with brass goggles, a trusty wrench and a toolbelt full of tiny gears.',
      soundType: 'gear',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <polygon points="24,38 20,14 42,28" fill="#EA580C" stroke="#7C2D12" stroke-width="1.5"/>
        <polygon points="76,38 80,14 58,28" fill="#EA580C" stroke="#7C2D12" stroke-width="1.5"/>
        <ellipse cx="50" cy="60" rx="30" ry="26" fill="#F97316" stroke="#7C2D12" stroke-width="2"/>
        <path d="M 24 54 Q 50 42 76 54 Q 70 68 50 66 Q 30 68 24 54 Z" fill="#431407"/>
        <circle cx="38" cy="38" r="7" fill="#FDE68A" stroke="#92400E" stroke-width="2"/>
        <circle cx="62" cy="38" r="7" fill="#FDE68A" stroke="#92400E" stroke-width="2"/>
        <rect x="38" y="36" width="24" height="4" fill="#92400E"/>
        <g class="anim-blink">
          <ellipse cx="39" cy="57" rx="4.5" ry="5.5" fill="#FFF7ED"/><circle cx="40" cy="58" r="2.4" fill="#180C00"/>
          <ellipse cx="61" cy="57" rx="4.5" ry="5.5" fill="#FFF7ED"/><circle cx="62" cy="58" r="2.4" fill="#180C00"/>
        </g>
        <ellipse cx="50" cy="67" rx="5" ry="3.5" fill="#FFEDD5"/><circle cx="50" cy="65.5" r="2" fill="#431407"/>
        <path d="M 44 72 Q 50 77 56 72" fill="none" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
        <g transform="rotate(35 82 78)"><rect x="79" y="62" width="6" height="28" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="1.5"/><circle cx="82" cy="62" r="7" fill="none" stroke="#94A3B8" stroke-width="4"/></g>
      </svg>`
    },
    {
      id: 'peakhorn',
      name: 'Peakhorn',
      archetype: 'Summit-Ibex',
      element: 'Alpine Summit',
      icon: '🏔️',
      badgeColor: 'bg-amber-500',
      gradient: 'from-yellow-200 via-amber-400 to-rose-700',
      stageBg: 'radial-gradient(circle at 50% 30%, #F59E0B 0%, #4C0519 100%)',
      quote: 'Hup-hup! One small step at a time, we will reach the summit together! 🏔️',
      bio: 'Brave mountain ibex kid with golden curved horns, carrying a tiny summit flag for every goal reached.',
      soundType: 'summit',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <path d="M 34 36 Q 14 30 16 10 Q 26 18 38 28" fill="#B45309" stroke="#78350F" stroke-width="1.5"/>
        <path d="M 66 36 Q 86 30 84 10 Q 74 18 62 28" fill="#B45309" stroke="#78350F" stroke-width="1.5"/>
        <ellipse cx="26" cy="46" rx="8" ry="5" fill="#F59E0B" stroke="#78350F" stroke-width="1.5" transform="rotate(-25 26 46)"/>
        <ellipse cx="74" cy="46" rx="8" ry="5" fill="#F59E0B" stroke="#78350F" stroke-width="1.5" transform="rotate(25 74 46)"/>
        <ellipse cx="50" cy="60" rx="28" ry="25" fill="#FBBF24" stroke="#78350F" stroke-width="2"/>
        <ellipse cx="50" cy="72" rx="15" ry="11" fill="#FEF3C7"/>
        <polygon points="50,34 58,48 42,48" fill="#FEF3C7"/>
        <g class="anim-blink">
          <ellipse cx="39" cy="57" rx="4.2" ry="5.2" fill="#2A1200"/><circle cx="37.5" cy="55" r="1.6" fill="#FFF"/>
          <ellipse cx="61" cy="57" rx="4.2" ry="5.2" fill="#2A1200"/><circle cx="59.5" cy="55" r="1.6" fill="#FFF"/>
        </g>
        <ellipse cx="50" cy="68" rx="4" ry="2.8" fill="#9A3412"/>
        <path d="M 44 74 Q 50 79 56 74" fill="none" stroke="#78350F" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="50" y1="34" x2="50" y2="16" stroke="#78350F" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="50,16 64,21 50,26" fill="#E11D48" stroke="#9F1239" stroke-width="1"/>
      </svg>`
    },
    {
      id: 'stampaw',
      name: 'Stampaw',
      archetype: 'Scribe-Seal',
      element: 'Ink Stamp',
      icon: '🦭',
      badgeColor: 'bg-pink-500',
      gradient: 'from-pink-200 via-pink-400 to-purple-800',
      stageBg: 'radial-gradient(circle at 50% 30%, #EC4899 0%, #500724 100%)',
      quote: 'Thump-stamp! Every report neat, every task approved and on its way! 🦭',
      bio: 'Tidy office seal pup with a rubber stamp flipper, sorting reports and sending dispositions on time.',
      soundType: 'stamp',
      svg: `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
        <ellipse cx="50" cy="62" rx="31" ry="26" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
        <ellipse cx="50" cy="72" rx="19" ry="13" fill="#E2E8F0"/>
        <ellipse cx="28" cy="78" rx="9" ry="5" fill="#64748B" stroke="#334155" stroke-width="1.5" transform="rotate(-30 28 78)"/>
        <g class="anim-blink">
          <ellipse cx="39" cy="55" rx="4.5" ry="5.5" fill="#0F172A"/><circle cx="37.5" cy="53" r="1.7" fill="#FFF"/>
          <ellipse cx="61" cy="55" rx="4.5" ry="5.5" fill="#0F172A"/><circle cx="59.5" cy="53" r="1.7" fill="#FFF"/>
        </g>
        <circle cx="31" cy="64" r="4" fill="#F9A8D4" opacity="0.8"/><circle cx="69" cy="64" r="4" fill="#F9A8D4" opacity="0.8"/>
        <ellipse cx="50" cy="65" rx="6" ry="4.2" fill="#1E293B"/>
        <path d="M 44 71 Q 50 76 56 71" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/>
        <g stroke="#475569" stroke-width="1.2" stroke-linecap="round"><line x1="40" y1="68" x2="28" y2="66"/><line x1="40" y1="70" x2="28" y2="72"/><line x1="60" y1="68" x2="72" y2="66"/><line x1="60" y1="70" x2="72" y2="72"/></g>
        <rect x="76" y="46" width="8" height="20" rx="3" fill="#BE185D" stroke="#831843" stroke-width="1.5"/>
        <rect x="70" y="64" width="20" height="8" rx="2" fill="#F472B6" stroke="#831843" stroke-width="1.5"/>
        <path d="M 14 22 L 36 22 L 36 40 L 14 40 Z" fill="#FFF" stroke="#94A3B8" stroke-width="1.5" transform="rotate(-8 25 31)"/>
        <g stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round" transform="rotate(-8 25 31)"><line x1="18" y1="28" x2="32" y2="28"/><line x1="18" y1="33" x2="30" y2="33"/></g>
        <circle cx="30" cy="36" r="4" fill="none" stroke="#E11D48" stroke-width="1.8" transform="rotate(-8 25 31)"/>
      </svg>`
    }
  ];

  // STATE
  const DEFAULT_STATE = {
    trainer: {
      name: 'Trainer Kenji',
      title: 'Master Beast Tamer',
      base: 'Obsidian Ridge',
      zodiac: '♈ Solar Dragon',
      accessory: '🕶️',
      motto: 'Through rhythm and rock, companions stand together!',
      level: 4,
      xp: 75,
      coins: 350,
      gems: 24
    },
    activePartnerId: 'voltkit',
    customNames: {},
    vitals: { hunger: 85, energy: 92, hype: 95 },
    quests: [
      { id: 1, text: 'Drink 2 Liters Water (Nature Boost)', done: true, xp: 20 },
      { id: 2, text: 'Play 1 Rhythm Jam session', done: true, xp: 25 },
      { id: 3, text: 'Feed berry & pet active partner', done: false, xp: 15 },
      { id: 4, text: 'Complete 20 min workout drill', done: false, xp: 30 }
    ],
    badges: [
      { name: 'First Beat', icon: '🎵', got: true },
      { name: 'Rock Solid', icon: '🪨', got: true },
      { name: 'Berry Chef', icon: '🍓', got: true },
      { name: 'Magma Claw', icon: '🌋', got: true },
      { name: 'Frost Guard', icon: '❄️', got: false },
      { name: 'Dex Master', icon: '👑', got: false }
    ],
    theme: 'default',
    stats: { pets: 0, best: 0, wins: 0 }
  };
  let state = clone(DEFAULT_STATE);

    let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, type = 'sine', duration = 0.15, vol = 0.12) {
    if (!sfxOn) return;
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch(e){}
  }

  function playPartnerSound(type) {
    if (!sfxOn) return;
    switch(type) {
      case 'fairy': playTone(659, 'sine', 0.2); setTimeout(() => playTone(880, 'sine', 0.2), 70); break;
      case 'grass': playTone(440, 'triangle', 0.2); setTimeout(() => playTone(587, 'triangle', 0.2), 70); break;
      case 'electric': playTone(700, 'sawtooth', 0.08); setTimeout(() => playTone(1050, 'square', 0.12), 60); break;
      case 'rock': playTone(120, 'sawtooth', 0.25); break;
      case 'lava': playTone(160, 'sawtooth', 0.2); break;
      case 'rockriff': playTone(220, 'sawtooth', 0.15); setTimeout(() => playTone(330, 'sawtooth', 0.2), 50); break;
      case 'water': playTone(520, 'sine', 0.2); break;
      case 'ice': playTone(880, 'triangle', 0.25); break;
      case 'cyber': playTone(900, 'square', 0.08); setTimeout(() => playTone(1200, 'square', 0.08), 60); break;
      case 'cosmic': playTone(440, 'sine', 0.3); setTimeout(() => playTone(660, 'sine', 0.2), 80); break;
      case 'wind': playTone(580, 'sine', 0.2); break;
      case 'gem': playTone(1046, 'sine', 0.2); setTimeout(() => playTone(1318, 'sine', 0.2), 70); break;
      case 'gear': playTone(300, 'square', 0.08); setTimeout(() => playTone(450, 'square', 0.08), 60); setTimeout(() => playTone(600, 'triangle', 0.12), 120); break;
      case 'summit': playTone(392, 'triangle', 0.12); setTimeout(() => playTone(523, 'triangle', 0.12), 70); setTimeout(() => playTone(784, 'sine', 0.2), 140); break;
      case 'stamp': playTone(180, 'square', 0.1); setTimeout(() => playTone(900, 'triangle', 0.06), 90); break;
      default: playTone(500, 'sine', 0.15);
    }
  }

  function toggleAudio() { toggleSfx(); }

  // ================= CRITICAL: SYNCHRONIZED TRAINER BADGE & UI =================
  function syncTrainerWithActivePartner() {
    const active = ROSTER.find(r => r.id === state.activePartnerId) || ROSTER[2];
    const customName = state.customNames[active.id] || active.name;

    // 1. TOP HEADER TRAINER AVATAR BADGE -> MATCHES ACTIVE PARTNER
    const miniAvatar = document.getElementById('mon-trainerSyncedAvatar');
    miniAvatar.className = `w-12 h-12 rounded-2xl p-1 border-2 border-white flex items-center justify-center shadow-lg transition-all duration-300 bg-gradient-to-tr ${active.gradient}`;
    miniAvatar.innerHTML = `<div class="w-full h-full flex items-center justify-center pointer-events-none">${active.svg}</div>`;
    document.getElementById('mon-trainerPartnerTag').innerHTML = `<span>${active.icon} ${customName}</span>`;

    // 2. HOLO-ID CARD AVATAR BADGE -> MATCHES ACTIVE PARTNER
    const holoAvatar = document.getElementById('mon-holoAvatarDisplay');
    holoAvatar.className = `w-24 h-24 rounded-3xl p-1.5 border-4 border-white shadow-2xl flex items-center justify-center transition-all duration-300 bg-gradient-to-tr ${active.gradient}`;
    holoAvatar.innerHTML = `<div class="w-full h-full flex items-center justify-center pointer-events-none">${active.svg}</div>`;
    document.getElementById('mon-holoActivePartnerPill').innerText = `${active.icon} Active: ${customName}`;
    document.getElementById('mon-holoElementTag').innerText = `${active.icon} ${active.element}`;

    // 3. SANCTUARY STAGE
    const stage = document.getElementById('mon-monsterStageBox');
    stage.style.background = active.stageBg;
    document.getElementById('mon-stagePartnerBadge').innerHTML = `${active.icon} ${customName} • ${active.archetype}`;
    document.getElementById('mon-stageElementTag').innerText = active.element;
    document.getElementById('mon-partnerNameTitle').innerText = customName.toUpperCase();
    document.getElementById('mon-partnerBioLine').innerText = active.bio;
    document.getElementById('mon-monsterSvgHolder').innerHTML = active.svg;

    // 4. CLASH ARENA SPRITES
    document.getElementById('mon-clashPlayerIcon').innerHTML = active.svg;
    document.getElementById('mon-clashPlayerName').innerText = customName;
    afterRender();
  }

  function renderAll() {
    const t = state.trainer;
    document.getElementById('mon-headerCoins').innerText = t.coins;
    document.getElementById('mon-headerGems').innerText = t.gems;
    document.getElementById('mon-trainerDisplayName').innerText = t.name;
    document.getElementById('mon-trainerClassBadge').innerText = t.title;
    document.getElementById('mon-trainerLevelNumber').innerText = `Lvl ${t.level}`;
    document.getElementById('mon-trainerAccessoryBadge').innerText = t.accessory === 'None' ? '' : t.accessory;
    document.getElementById('mon-holoAccessory').innerText = t.accessory === 'None' ? '' : t.accessory;

    const curXP = t.xp % 100;
    document.getElementById('mon-trainerXpLabel').innerText = `${curXP} / 100 XP`;
    document.getElementById('mon-trainerXpBar').style.width = curXP + '%';

    document.getElementById('mon-holoTrainerName').innerText = t.name;
    document.getElementById('mon-holoTrainerTitle').innerText = t.title;
    document.getElementById('mon-holoBase').innerText = t.base;
    document.getElementById('mon-holoZodiac').innerText = t.zodiac;
    document.getElementById('mon-holoMotto').innerText = `"${t.motto}"`;

    document.getElementById('mon-editName').value = t.name;
    document.getElementById('mon-editTitle').value = t.title;
    document.getElementById('mon-editMotto').value = t.motto;

    syncTrainerWithActivePartner();
    renderRosterList();
    renderVitals();
    renderQuests();
    renderBadges();
    drawQR();
  }

  function renderRosterList() {
    const container = document.getElementById('mon-rosterCarouselList');
    container.innerHTML = '';
    ROSTER.forEach(mon => {
      const isCur = mon.id === state.activePartnerId;
      const name = state.customNames[mon.id] || mon.name;
      const el = document.createElement('div');
      el.className = `flex-shrink-0 w-24 snap-start p-2 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex flex-col items-center justify-between text-center ${
        isCur ? 'bg-slate-800 border-amber-400 scale-105 shadow-md' : 'bg-slate-900/60 border-white/10 opacity-70 hover:opacity-100'
      }`;
      el.onclick = () => selectPartner(mon.id);
      el.innerHTML = `
        <div class="w-12 h-12 flex items-center justify-center pointer-events-none">${mon.svg}</div>
        <span class="text-xs font-black text-white truncate block mt-1">${name}</span>
        <span class="text-[8px] px-1.5 py-0.5 rounded-full ${mon.badgeColor} text-white font-black uppercase mt-0.5 inline-block">${mon.archetype}</span>
      `;
      container.appendChild(el);
    });
    document.getElementById('mon-rosterCountBadge').innerText = `${ROSTER.length} Archetypes`;
  }

  function renderVitals() {
    const v = state.vitals;
    document.getElementById('mon-vitalHungerVal').innerText = v.hunger + '%';
    document.getElementById('mon-vitalHungerBar').style.width = v.hunger + '%';
    document.getElementById('mon-vitalEnergyVal').innerText = v.energy + '%';
    document.getElementById('mon-vitalEnergyBar').style.width = v.energy + '%';
    document.getElementById('mon-vitalHypeVal').innerText = v.hype + '%';
    document.getElementById('mon-vitalHypeBar').style.width = v.hype + '%';
  }

  function selectPartner(id) {
    if (state.activePartnerId === id) return;
    state.activePartnerId = id;
    const mon = ROSTER.find(r => r.id === id);
    playPartnerSound(mon.soundType);
    syncTrainerWithActivePartner();
    renderRosterList();
    saveToStorage();
    showToast(`Synced Trainer Badge to ${state.customNames[mon.id] || mon.name}! 🐾`);
  }

  function triggerPetPartner() {
    mascotFx();
    state.stats.pets = (state.stats.pets || 0) + 1;
    const mon = ROSTER.find(r => r.id === state.activePartnerId);
    playPartnerSound(mon.soundType);
    const h = document.getElementById('mon-monsterSvgHolder');
    h.classList.remove('anim-jump');
    void h.offsetWidth;
    h.classList.add('anim-jump');
    state.vitals.hype = Math.min(100, state.vitals.hype + 5);
    awardExp(8, 4);
    showSpeech('Purrr~ Sangat ceria & disayang trainer! ❤️');
    renderVitals();
  }

  function interactPokePartner() {
    const mon = ROSTER.find(r => r.id === state.activePartnerId);
    playPartnerSound(mon.soundType);
    showSpeech(mon.quote);
  }

  function showSpeech(text) {
    const b = document.getElementById('mon-partnerSpeechBubble');
    b.innerText = text;
    b.classList.remove('opacity-0', 'translate-y-2');
    b.classList.add('opacity-100', 'translate-y-0');
    setTimeout(() => {
      b.classList.remove('opacity-100', 'translate-y-0');
      b.classList.add('opacity-0', 'translate-y-2');
    }, 2800);
  }

  function feedPartnerAction() {
    state.vitals.hunger = Math.min(100, state.vitals.hunger + 15);
    awardExp(10, 5);
    playTone(550, 'sine', 0.2);
    showSpeech('Nyam nyam! Sweet Berry restores energy! 🍓');
    renderVitals();
    showToast('+10 XP! Partner Fed Berry!');
  }

  function trainPartnerAction() {
    if (state.vitals.energy < 15) {
      showToast('Partner is tired! Let them take a Nap first! 💤');
      return;
    }
    state.vitals.energy = Math.max(5, state.vitals.energy - 12);
    state.vitals.hype = Math.min(100, state.vitals.hype + 8);
    const mon = ROSTER.find(r => r.id === state.activePartnerId);
    playPartnerSound(mon.soundType);
    awardExp(20, 10);
    showSpeech('Sparring complete! Attack power boosted! ⚔️');
    renderVitals();
    showToast('+20 XP! Sparring drill successful!');
  }

  function restPartnerAction() {
    state.vitals.energy = 100;
    playTone(392, 'triangle', 0.3);
    showSpeech('Zzz... fully rested with restored stamina! 💤');
    renderVitals();
    showToast('Energy restored to 100%!');
  }

  function promptRenamePartner() {
    const active = ROSTER.find(r => r.id === state.activePartnerId);
    const current = state.customNames[active.id] || active.name;
    const newName = prompt(`Rename ${current}:`, current);
    if (newName && newName.trim()) {
      state.customNames[active.id] = newName.trim();
      renderAll();
      saveToStorage();
      showToast(`Partner renamed to ${newName.trim()}! ✨`);
    }
  }

  function awardExp(xpGain, coinGain = 5) {
    state.trainer.xp += xpGain;
    state.trainer.coins += coinGain;
    const newLvl = Math.floor(state.trainer.xp / 100) + 1;
    if (newLvl > state.trainer.level) {
      state.trainer.level = newLvl;
      playTone(523, 'triangle', 0.15);
      setTimeout(() => playTone(659, 'triangle', 0.15), 100);
      setTimeout(() => playTone(784, 'triangle', 0.25), 200);
      showToast(`🎉 LEVEL UP! Reached Trainer Rank Lvl ${newLvl}!`);
    }
    renderAll();
    saveToStorage();
  }

  function renderQuests() {
    const list = document.getElementById('mon-questList');
    list.innerHTML = '';
    let done = 0;
    state.quests.forEach((q, idx) => {
      if (q.done) done++;
      const item = document.createElement('div');
      item.className = `p-2 rounded-xl border flex items-center justify-between text-xs ${q.done ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200' : 'bg-black/30 border-white/10 text-white'}`;
      item.innerHTML = `
        <div class="flex items-center gap-2">
          <button onclick="Mon.toggleQuest(${idx})" class="w-5 h-5 rounded flex items-center justify-center border text-[10px] font-black ${q.done ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800'}">✓</button>
          <span class="${q.done ? 'line-through text-slate-400' : ''}">${q.text}</span>
        </div>
        <span class="text-[10px] font-black text-amber-300 bg-amber-400/20 px-1.5 py-0.5 rounded">+${q.xp} XP</span>
      `;
      list.appendChild(item);
    });
    document.getElementById('mon-questBadge').innerText = `${done} / ${state.quests.length} Done`;
  }

  function toggleQuest(idx) {
    state.quests[idx].done = !state.quests[idx].done;
    if (state.quests[idx].done) {
      awardExp(state.quests[idx].xp, 15);
      showToast('Quest complete! +XP awarded! 📜');
    }
    renderQuests();
    saveToStorage();
  }

  function addQuest(e) {
    e.preventDefault();
    const inp = document.getElementById('mon-newQuestInput');
    if (inp.value.trim()) {
      state.quests.push({ id: Date.now(), text: inp.value.trim(), done: false, xp: 20 });
      inp.value = '';
      renderQuests();
      saveToStorage();
      showToast('New Quest Added! 🎯');
    }
  }

  function renderBadges() {
    const grid = document.getElementById('mon-holoBadges');
    grid.innerHTML = '';
    let count = 0;
    state.badges.forEach(b => {
      if (b.got) count++;
      const el = document.createElement('div');
      el.className = `p-1 rounded-lg text-center border ${b.got ? 'bg-amber-400/20 border-amber-300 text-yellow-300' : 'bg-black/30 border-white/5 grayscale opacity-30'}`;
      el.innerHTML = `<span class="text-xs">${b.icon}</span><span class="text-[7px] block truncate">${b.name}</span>`;
      grid.appendChild(el);
    });
    document.getElementById('mon-badgeCount').innerText = `${count} / ${state.badges.length}`;
  }

  function drawQR() {
    const cvs = document.getElementById('mon-qrCanvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    ctx.fillStyle = '#FFF';
    ctx.fillRect(0, 0, cvs.width, cvs.height);
    ctx.fillStyle = '#0F172A';
    for (let x = 4; x < cvs.width - 4; x += 6) {
      for (let y = 4; y < cvs.height - 4; y += 6) {
        if ((x * y + state.trainer.name.length) % 3 === 0) {
          ctx.fillRect(x, y, 4, 4);
        }
      }
    }
  }

  let cardFlipped = false;
  function toggleCardFlip() {
    cardFlipped = !cardFlipped;
    document.getElementById('mon-holoCardElement').style.transform = cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
    playTone(400, 'triangle', 0.1);
  }

  function saveProfile() {
    state.trainer.name = document.getElementById('mon-editName').value || state.trainer.name;
    state.trainer.title = document.getElementById('mon-editTitle').value || state.trainer.title;
    state.trainer.motto = document.getElementById('mon-editMotto').value || state.trainer.motto;
    const lk = linked(cu() || {});
    state.trainer.nameCustom = state.trainer.name !== lk.name;
    state.trainer.titleCustom = state.trainer.title !== lk.title;
    state.trainer.mottoCustom = !(cu() && cu().bio && state.trainer.motto === cu().bio);
    renderAll();
    saveToStorage();
    showToast('Trainer ID Biodata Saved! 💾');
  }

  function setAccessory(acc) {
    state.trainer.accessory = acc;
    renderAll();
    saveToStorage();
    showToast(`Accessory set: ${acc}`);
  }


  function cycleTheme() {
    const list = ['default', 'solar', 'cyber', 'forest', 'volcano'];
    const cur = list.indexOf(state.theme);
    state.theme = list[(cur + 1) % list.length];
    applyTheme();
    saveToStorage();
    showToast(`Theme: ${state.theme.toUpperCase()} 🎨`);
  }


  // ================= STORAGE: IndexedDB per-akun (terpisah dari Code.gs / server) =================
  const DB_NAME = 'PesanerMonsterDB', DB_VER = 1, STORE = 'profiles';
  const TAB_ID = Math.random().toString(36).slice(2);
  let userKey = null, ready = false, saveTimer = null, bc = null, dbp = null;
  try { bc = new BroadcastChannel('pesaner-monster'); } catch (e) {}
  function openDB() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error('IndexedDB tidak tersedia'));
      const r = indexedDB.open(DB_NAME, DB_VER);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE, { keyPath: 'username' }); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    dbp.catch(() => { dbp = null; });
    return dbp;
  }
  async function dbGet(k) {
    try { const db = await openDB(); return await new Promise((res, rej) => { const q = db.transaction(STORE).objectStore(STORE).get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => rej(q.error); }); }
    catch (e) { try { return JSON.parse(localStorage.getItem('pesaner_monster_' + k) || 'null'); } catch (_) { return null; } }
  }
  async function dbPut(rec) {
    try { const db = await openDB(); await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(rec); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); return 'idb'; }
    catch (e) { try { localStorage.setItem('pesaner_monster_' + rec.username, JSON.stringify(rec)); } catch (_) {} return 'ls'; }
  }
  async function dbDel(k) {
    try { const db = await openDB(); await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).delete(k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); } catch (e) {}
    try { localStorage.removeItem('pesaner_monster_' + k); } catch (e) {}
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function merge(base, d) {
    if (!d || typeof d !== 'object') return base;
    Object.keys(d).forEach(k => {
      if (d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) merge(base[k], d[k]);
      else base[k] = d[k];
    });
    return base;
  }
  function cu() { return (typeof currentUser !== 'undefined') ? currentUser : null; }
  function setVault(mode) {
    const el = document.getElementById('mon-vaultStatus'); if (!el) return;
    el.innerText = mode === 'saving' ? '⏳ Menyimpan…' : mode === 'ls' ? '✓ Tersimpan (cadangan localStorage)' : '✓ IndexedDB Synced';
  }
  function saveToStorage() {
    if (!userKey) return;
    setVault('saving'); clearTimeout(saveTimer);
    saveTimer = setTimeout(flushNow, 200);
  }
  async function flushNow() {
    if (!userKey) return; clearTimeout(saveTimer); saveTimer = null;
    const mode = await dbPut({ username: userKey, state: state, updatedAt: Date.now(), v: 1 });
    setVault(mode);
    if (bc) { try { bc.postMessage({ u: userKey, src: TAB_ID }); } catch (e) {} }
  }
  if (bc) bc.onmessage = async (e) => {
    if (!userKey || !e.data || e.data.u !== userKey || e.data.src === TAB_ID) return;
    const rec = await dbGet(userKey);
    if (rec && rec.state) { state = merge(clone(DEFAULT_STATE), rec.state); renderAll(); }
  };
  function linked(u) {
    return { name: u.name || u.username || 'Trainer', title: u.role === 'admin' ? 'Admin Pesaner' : 'Penulis Pesaner', motto: u.bio || '', base: 'Pesaner Realm' };
  }
  function applyLinked(u) {
    if (!u) return; const t = state.trainer, lk = linked(u);
    if (!t.nameCustom) t.name = lk.name;
    if (!t.titleCustom) t.title = lk.title;
    if (!t.mottoCustom && lk.motto) t.motto = lk.motto;
    t.base = lk.base;
  }
  function migrateLegacy() {
    try {
      const raw = localStorage.getItem('monstera_state_v3');
      if (raw) { merge(state, JSON.parse(raw)); return; }
      const m = JSON.parse(localStorage.getItem('PESANER_MASCOT') || 'null');
      if (m) { const map = { sparkzuzu: 'voltkit', mochiboo: 'pufflet', blazekitsune: 'pyrofang', pikosprout: 'sproutling', gigarexon: 'pebblor' }; if (map[m.key]) state.activePartnerId = map[m.key]; state.stats.pets = m.pets || 0; }
    } catch (e) {}
  }
  async function init(user) {
    userKey = user.username; ready = false;
    const rec = await dbGet(userKey);
    state = clone(DEFAULT_STATE);
    if (rec && rec.state) merge(state, rec.state); else migrateLegacy();
    applyLinked(user); ready = true;
    applyTheme(); renderAll(); flushNow();
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  }
  async function logout() {
    if (saveTimer) await flushNow();
    userKey = null; ready = false; state = clone(DEFAULT_STATE); applyTheme(); renderAll();
  }
  function exportData() {
    const blob = new Blob([JSON.stringify({ app: 'pesaner-monster', v: 1, username: userKey, state: state }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'pesaner_monster_' + (userKey || 'guest') + '.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Data exported successfully! 📤');
  }
  function importData(e) {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const d = JSON.parse(evt.target.result);
        state = merge(clone(DEFAULT_STATE), d.state || d); applyLinked(cu());
        renderAll(); saveToStorage(); showToast('Data imported successfully! 📥');
      } catch (err) { showToast('Invalid backup file!', 'error'); }
      e.target.value = '';
    };
    reader.readAsText(file);
  }
  async function resetData() {
    if (!confirm('Reset Pesaner Monster Hub ke awal?')) return;
    await dbDel(userKey); state = clone(DEFAULT_STATE); applyLinked(cu());
    applyTheme(); renderAll(); saveToStorage(); showToast('Hub direset ↺');
  }
  function applyTheme() { const h = document.getElementById('monster-hub'); if (h) h.setAttribute('data-mon-theme', state.theme || 'default'); }
  function tab(name) {
    document.querySelectorAll('.mon-tab-page').forEach(el => el.classList.add('hidden'));
    document.getElementById('mon-tab-' + name).classList.remove('hidden');
    ['sanctuary', 'arcade', 'id', 'quests'].forEach(t => {
      document.getElementById('mon-nav-' + t).className = t === name
        ? 'py-2 px-1 rounded-xl text-xs font-black flex flex-col items-center gap-0.5 bg-amber-400 text-slate-950 shadow-md transition-all'
        : 'py-2 px-1 rounded-xl text-xs font-black flex flex-col items-center gap-0.5 text-slate-400 hover:text-white transition-all';
    });
  }
  // ---- sinkronisasi ke UI Pesaner: avatar akun, maskot feed, logo ----
  function active() { return ROSTER.find(r => r.id === state.activePartnerId) || ROSTER[2]; }
  const _uri = {};
  function uriFor(m) {
    if (!_uri[m.id]) {
      const bg = (m.stageBg.match(/#[0-9A-Fa-f]{6}/) || ['#2A66F6'])[0];
      const inner = m.svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      _uri[m.id] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg viewBox="-8 -8 116 116" xmlns="http://www.w3.org/2000/svg"><rect x="-8" y="-8" width="116" height="116" fill="' + bg + '"/>' + inner + '</svg>');
    }
    return _uri[m.id];
  }
  function avatarFor(name) {
    let h = 0; const n = String(name || 'U');
    for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0;
    return uriFor(ROSTER[h % ROSTER.length]);
  }
  function partnerAvatarUri() { return uriFor(active()); }
  function refreshOwnAvatars() {
    const u = cu(); if (!u || !ready) return;
    const av = (typeof resolveAvatarUrl === 'function') ? resolveAvatarUrl(u) : partnerAvatarUri();
    ['header-avatar', 'feed-avatar'].forEach(id => { const e = document.getElementById(id); if (e) e.src = av; });
    const own = (typeof viewingProfileUsername === 'undefined') || !viewingProfileUsername || viewingProfileUsername === u.username;
    const pa = document.getElementById('profile-avatar'); if (pa && own) pa.src = av;
  }
  function renderFeedMascot() {
    const a = active(), nm = state.customNames[a.id] || a.name;
    const set = (id, fn) => { const e = document.getElementById(id); if (e) fn(e); };
    set('mascot-svg', e => e.innerHTML = a.svg);
    set('mascot-lvl', e => e.textContent = 'LVL ' + state.trainer.level);
    set('mascot-name', e => e.textContent = nm);
    set('mascot-pets', e => e.textContent = state.stats.pets || 0);
    set('mascot-tabs', e => e.innerHTML = ROSTER.map(r => '<button class="' + (r.id === a.id ? 'on' : '') + '" onclick="Mon.selectPartner(\'' + r.id + '\');MApp.open(\'' + r.id + '\')" aria-label="' + r.name + '">' + r.icon + '</button>').join(''));
    set('login-monster', e => e.innerHTML = a.svg);
    set('mascot-skill', e => e.innerHTML = (window.MApp ? MApp.skillHtml(a.id) : ''));
  }
  function mascotFx() {
    const b = document.getElementById('mascot-body'), h = document.getElementById('mascot-heart'); if (!b || !h) return;
    b.classList.remove('pet'); void b.offsetWidth; b.classList.add('pet');
    h.classList.remove('go'); void h.offsetWidth; h.classList.add('go');
  }
  let logoSet = false;
  function afterRender() {
    renderFeedMascot(); refreshOwnAvatars();
    const bEl = document.getElementById('mon-rhythmBest'); if (bEl) bEl.innerText = state.stats.best || 0;
    const v = document.getElementById('mon-holoVerified'); if (v) v.innerText = cu() ? '@' + cu().username : 'VERIFIED';
    if (!logoSet && typeof PESANER_LOGO !== 'undefined') { const lg = document.getElementById('mon-logo'); if (lg) { lg.src = PESANER_LOGO; logoSet = true; } }
  }

  // ARCADE RHYTHM MINI-GAME
  let rhythmRunning = false;
  let playerX = 180;
  let score = 0;
  let combo = 0;
  let rhythmItems = [];

  function startRhythmGame() {
    document.getElementById('mon-rhythmOverlay').classList.add('hidden');
    rhythmRunning = true;
    score = 0;
    combo = 0;
    rhythmItems = [];
    document.getElementById('mon-rhythmScore').innerText = '0';
    document.getElementById('mon-rhythmCombo').innerText = '0x';
    requestAnimationFrame(rhythmLoop);
  }

  function movePlayerLeft() { playerX = Math.max(30, playerX - 35); }
  function movePlayerRight() { playerX = Math.min(330, playerX + 35); }

  function rhythmLoop() {
    if (!rhythmRunning) return;
    const cvs = document.getElementById('mon-rhythmCanvas');
    if (!cvs.offsetParent) { rhythmRunning = false; document.getElementById('mon-rhythmOverlay').classList.remove('hidden'); saveToStorage(); return; }
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    if (Math.random() < 0.04) {
      rhythmItems.push({
        x: Math.random() * (cvs.width - 40) + 20,
        y: -10,
        type: Math.random() < 0.25 ? 'bomb' : 'star',
        speed: 2.2 + Math.random() * 1.5
      });
    }

    // Draw falling items
    for (let i = rhythmItems.length - 1; i >= 0; i--) {
      const it = rhythmItems[i];
      it.y += it.speed;

      ctx.font = '18px sans-serif';
      ctx.fillText(it.type === 'bomb' ? '💣' : '⭐', it.x - 9, it.y);

      // Catch check
      if (it.y > 170 && it.y < 200 && Math.abs(it.x - playerX) < 25) {
        if (it.type === 'star') {
          score += 10 + combo * 2;
          if (score > state.stats.best) { state.stats.best = score; document.getElementById('mon-rhythmBest').innerText = score; }
          combo++;
          playTone(660 + combo * 20, 'sine', 0.1);
        } else {
          combo = 0;
          playTone(150, 'sawtooth', 0.2);
        }
        document.getElementById('mon-rhythmScore').innerText = score;
        document.getElementById('mon-rhythmCombo').innerText = `${combo}x`;
        rhythmItems.splice(i, 1);
        continue;
      }
      if (it.y > cvs.height) rhythmItems.splice(i, 1);
    }

    // Draw active partner sprite paddle
    ctx.font = '24px sans-serif';
    const active = ROSTER.find(r => r.id === state.activePartnerId);
    ctx.fillText(active.icon, playerX - 12, 195);

    requestAnimationFrame(rhythmLoop);
  }

  // CLASH BATTLE
  let enemyHp = 100;
  let playerHp = 100;
  function executeBattleMove(move) {
    if (enemyHp <= 0 || playerHp <= 0) {
      enemyHp = 100;
      playerHp = 100;
    }
    let dmg = move === 'ultimate' ? 35 : (move === 'strike' ? 20 : 10);
    enemyHp = Math.max(0, enemyHp - dmg);
    document.getElementById('mon-enemyHpBar').style.width = enemyHp + '%';
    document.getElementById('mon-enemyHpText').innerText = `${enemyHp} / 100 HP`;

    if (enemyHp <= 0) {
      document.getElementById('mon-clashLog').innerText = '🎉 VICTORY! Rival defeated! +30 XP gained!';
      state.stats.wins = (state.stats.wins || 0) + 1;
      awardExp(30, 20);
      return;
    }

    // Rival counters
    let enemyDmg = move === 'shield' ? 5 : 18;
    playerHp = Math.max(0, playerHp - enemyDmg);
    document.getElementById('mon-playerHpBar').style.width = playerHp + '%';
    document.getElementById('mon-playerHpText').innerText = `${playerHp} / 100 HP`;

    document.getElementById('mon-clashLog').innerText = `You dealt ${dmg} dmg! Rival countered with ${enemyDmg} dmg!`;
    playTone(300, 'sawtooth', 0.15);
  }


  window.Mon = { init, logout, tab, avatarFor, partnerAvatarUri, selectPartner, petPartner: triggerPetPartner, toggleAudio, cycleTheme, interactPokePartner, triggerPetPartner, promptRenamePartner, feedPartnerAction, trainPartnerAction, restPartnerAction, startRhythmGame, movePlayerLeft, movePlayerRight, executeBattleMove, toggleCardFlip, saveProfile, setAccessory, addQuest, toggleQuest, exportData, importData, resetData, get ready() { return ready; } };
  document.addEventListener('DOMContentLoaded', () => { applyTheme(); renderAll(); });
})();
