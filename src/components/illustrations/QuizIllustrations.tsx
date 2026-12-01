import type { QuizIllustration } from '../../types/game'

function WinterCoupleScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Soft wintry sky */}
      <rect width="300" height="170" fill="#ECEEF0" />
      <ellipse cx="150" cy="166" rx="170" ry="38" fill="#FAF6EF" />

      {/* Distant muted pines */}
      <g opacity="0.55">
        <path d="M26 135L42 96L58 135H26Z" fill="#7C9682" />
        <path d="M46 136L60 105L74 136H46Z" fill="#6B8672" />
        <path d="M232 135L248 92L264 135H232Z" fill="#7C9682" />
        <path d="M254 137L269 104L284 137H254Z" fill="#5E7A65" />
      </g>

      {/* Tiny decorated Christmas tree on the right */}
      <g>
        <rect x="242" y="132" width="6" height="12" rx="1" fill="#7B5E49" stroke="#2E2A27" strokeWidth="1.2" />
        <path
          d="M227 134L245 104L263 134H227Z"
          fill="#5E7A65"
          stroke="#2E2A27"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M231 118L245 94L259 118H231Z"
          fill="#6E8C75"
          stroke="#2E2A27"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="245" cy="91" r="3" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.1" />
        <circle cx="240" cy="112" r="2" fill="#B44B48" />
        <circle cx="250" cy="122" r="2" fill="#EBD8AE" />
        <circle cx="238" cy="127" r="2" fill="#B44B48" />
      </g>

      {/* Gentle falling snow */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="34" cy="28" r="2.2" />
        <circle cx="78" cy="18" r="1.8" />
        <circle cx="116" cy="30" r="2" />
        <circle cx="188" cy="22" r="2.2" />
        <circle cx="222" cy="38" r="1.8" />
        <circle cx="268" cy="24" r="2.2" />
        <circle cx="52" cy="64" r="1.6" />
        <circle cx="212" cy="70" r="1.7" />
        <circle cx="276" cy="62" r="1.5" />
      </g>

      {/* Left person (winter coat, knit beanie, cranberry scarf) */}
      <g>
        {/* Hair */}
        <path
          d="M93 74C90 95 92 114 97 122H127C131 114 132 94 128 74C126 60 96 60 93 74Z"
          fill="#6C493A"
          stroke="#2E2A27"
          strokeWidth="1.5"
        />
        {/* Wool coat */}
        <path
          d="M84 156C86 125 94 111 111 111C128 111 137 125 139 156H84Z"
          fill="#C9A886"
          stroke="#2E2A27"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Face */}
        <circle cx="111" cy="83" r="15" fill="#F4D8C4" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Rosy cheeks & gentle smile */}
        <circle cx="104" cy="86" r="2.4" fill="#E0A5A0" opacity="0.65" />
        <circle cx="118" cy="86" r="2.4" fill="#E0A5A0" opacity="0.65" />
        <circle cx="106.5" cy="81.5" r="1.3" fill="#2E2A27" />
        <circle cx="115.5" cy="81.5" r="1.3" fill="#2E2A27" />
        <path d="M108.5 87.5C110 89.3 112.5 89.3 114 87.5" stroke="#2E2A27" strokeWidth="1.3" strokeLinecap="round" />
        {/* Knit beanie + pom-pom */}
        <circle cx="111" cy="56" r="5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <path
          d="M95 75C96 63 102 58 111 58C120 58 126 63 127 75H95Z"
          fill="#EBD8AE"
          stroke="#2E2A27"
          strokeWidth="1.5"
        />
        <rect x="93" y="72" width="36" height="6.5" rx="3.2" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Cranberry scarf */}
        <path
          d="M98 100C104 106 118 106 124 100L126 110C118 114 104 114 96 110L98 100Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M114 110H122L124 128L116 126L114 110Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>

      {/* Right person (evergreen parka, gold scarf) */}
      <g>
        {/* Coat */}
        <path
          d="M155 156C157 120 167 104 185 104C203 104 214 120 216 156H155Z"
          fill="#5E7A65"
          stroke="#2E2A27"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Face */}
        <circle cx="185" cy="74" r="16" fill="#F2D3BC" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Hair */}
        <path
          d="M169 72C168 58 177 52 187 53C196 54 202 60 201 72C198 64 191 62 184 63C177 64 172 67 169 72Z"
          fill="#5E4032"
          stroke="#2E2A27"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="179" cy="73.5" r="1.3" fill="#2E2A27" />
        <circle cx="189" cy="73.5" r="1.3" fill="#2E2A27" />
        <circle cx="177" cy="78" r="2.2" fill="#E0A5A0" opacity="0.55" />
        <circle cx="192" cy="78" r="2.2" fill="#E0A5A0" opacity="0.55" />
        <path d="M181.5 80C183 81.8 186 81.8 187.5 80" stroke="#2E2A27" strokeWidth="1.3" strokeLinecap="round" />
        {/* Antique gold scarf */}
        <path
          d="M170 93C178 100 192 100 200 93L202 104C193 109 177 109 168 104L170 93Z"
          fill="#D9B76F"
          stroke="#2E2A27"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M173 104H182L180 126L171 124L173 104Z"
          fill="#C9A45C"
          stroke="#2E2A27"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>

      {/* Two warm coffee cups held in the middle */}
      <g>
        <path d="M128 118C128 113 131 111 131 107" stroke="#FAF6EF" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M159 116C159 111 162 109 162 105" stroke="#FAF6EF" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="122" y="124" width="16" height="20" rx="2.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <rect x="120.5" y="121" width="19" height="4" rx="1.5" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.3" />
        <rect x="150" y="124" width="16" height="20" rx="2.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <rect x="148.5" y="121" width="19" height="4" rx="1.5" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.3" />
      </g>
    </svg>
  )
}

function CoffeeMugsScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="300" height="170" fill="#F4EDE1" />
      <rect y="122" width="300" height="48" fill="#E7D8C3" />
      <line x1="0" y1="122" x2="300" y2="122" stroke="#2E2A27" strokeWidth="1.4" strokeOpacity="0.35" />

      {/* Subtle snowflakes & sparkles */}
      <circle cx="48" cy="36" r="2.2" fill="#C9A45C" />
      <circle cx="252" cy="34" r="2.5" fill="#C9A45C" />
      <path d="M240 52V62M235 57H245" stroke="#9DB5C2" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M64 56V64M60 60H68" stroke="#9DB5C2" strokeWidth="1.4" strokeLinecap="round" />

      {/* Iced oat latte cup on left */}
      <g>
        <ellipse cx="106" cy="134" rx="34" ry="8" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Straw */}
        <path d="M112 72L122 36L134 38" stroke="#5E7A65" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Cup */}
        <path
          d="M84 72H128L122 132H90L84 72Z"
          fill="#FAF6EF"
          stroke="#2E2A27"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Iced latte liquid */}
        <path d="M86 84H126L121 130H91L86 84Z" fill="#D8BA92" />
        {/* Ice cubes */}
        <rect x="93" y="88" width="11" height="10" rx="2" fill="#FAF6EF" fillOpacity="0.85" stroke="#2E2A27" strokeWidth="1.1" transform="rotate(-8 93 88)" />
        <rect x="108" y="92" width="11" height="10" rx="2" fill="#FAF6EF" fillOpacity="0.85" stroke="#2E2A27" strokeWidth="1.1" transform="rotate(10 108 92)" />
        {/* Sleeve */}
        <path d="M87.5 101H124.5L122.5 119H89.5L87.5 101Z" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.3" />
        {/* Dome lid */}
        <path d="M81 72C83 58 93 52 106 52C119 52 129 58 131 72H81Z" fill="#FAF6EF" fillOpacity="0.7" stroke="#2E2A27" strokeWidth="1.5" />
      </g>

      {/* Hot cocoa ceramic mug on right */}
      <g>
        <ellipse cx="196" cy="134" rx="36" ry="8" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Steam wisps */}
        <path d="M186 58C183 50 189 45 186 38" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M202 55C199 47 205 42 202 34" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" />
        {/* Handle */}
        <path d="M220 88C234 88 235 112 220 114" stroke="#B44B48" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M220 88C234 88 235 112 220 114" stroke="#2E2A27" strokeWidth="1.6" strokeLinecap="round" />
        {/* Mug body */}
        <rect x="168" y="76" width="54" height="56" rx="12" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.6" />
        {/* Whipped cream */}
        <path
          d="M172 77C172 68 180 65 185 68C188 60 202 60 205 68C211 65 218 68 218 77H172Z"
          fill="#FAF6EF"
          stroke="#2E2A27"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Tiny heart on mug */}
        <path
          d="M195 112C195 112 186 106.5 186 101C186 98.2 188.2 96 190.8 96C192.5 96 194 97 195 98.5C196 97 197.5 96 199.2 96C201.8 96 204 98.2 204 101C204 106.5 195 112 195 112Z"
          fill="#EBD8AE"
        />
      </g>
    </svg>
  )
}

function SnowyWalkScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="300" height="170" fill="#E9EEF1" />
      {/* Snowy hills */}
      <path d="M0 132C70 116 140 122 300 114V170H0V132Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" strokeOpacity="0.25" />

      {/* Cozy corner bakery storefront */}
      <g>
        <rect x="38" y="54" width="114" height="82" rx="6" fill="#F3E5D2" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Striped awning */}
        <path d="M32 76L42 58H148L158 76H32Z" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M52 58L46 76H62L66 58H52Z" fill="#FAF6EF" />
        <path d="M84 58L82 76H98L100 58H84Z" fill="#FAF6EF" />
        <path d="M118 58L120 76H136L132 58H118Z" fill="#FAF6EF" />
        {/* Warm glowing window */}
        <rect x="52" y="88" width="44" height="32" rx="4" fill="#F5DFAB" stroke="#2E2A27" strokeWidth="1.4" />
        <line x1="74" y1="88" x2="74" y2="120" stroke="#2E2A27" strokeWidth="1.2" />
        {/* Door with wreath */}
        <rect x="108" y="88" width="28" height="48" rx="3" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.4" />
        <circle cx="122" cy="106" r="6" fill="#7C9A82" stroke="#2E2A27" strokeWidth="1.2" />
        <circle cx="122" cy="100" r="1.7" fill="#B44B48" />
      </g>

      {/* Vintage glowing streetlamp */}
      <g>
        <circle cx="206" cy="56" r="22" fill="#EBD8AE" opacity="0.45" />
        <line x1="206" y1="68" x2="206" y2="136" stroke="#2E2A27" strokeWidth="3" strokeLinecap="round" />
        <rect x="197" y="44" width="18" height="22" rx="4" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M193 44L206 34L219 44H193Z" fill="#2E2A27" />
        <circle cx="206" cy="55" r="4" fill="#EBD8AE" />
      </g>

      {/* Evergreen tree & snowy footprints */}
      <path d="M238 134L258 84L278 134H238Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="#B8CAD4" opacity="0.8">
        <ellipse cx="148" cy="148" rx="4" ry="2.2" transform="rotate(-12 148 148)" />
        <ellipse cx="164" cy="144" rx="4" ry="2.2" transform="rotate(-8 164 144)" />
        <ellipse cx="182" cy="149" rx="4" ry="2.2" transform="rotate(-6 182 149)" />
        <ellipse cx="200" cy="145" rx="4" ry="2.2" transform="rotate(-10 200 145)" />
      </g>

      {/* Snowflakes */}
      <g fill="#FFFFFF">
        <circle cx="172" cy="26" r="2.2" />
        <circle cx="242" cy="30" r="2" />
        <circle cx="268" cy="58" r="1.8" />
        <circle cx="22" cy="34" r="2" />
      </g>
    </svg>
  )
}

function CozyHomeScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="300" height="170" fill="#F2E7D8" />

      {/* Window to snowy winter night */}
      <rect x="86" y="22" width="128" height="90" rx="10" fill="#41525D" stroke="#2E2A27" strokeWidth="1.8" />
      <circle cx="192" cy="44" r="8" fill="#EBD8AE" />
      <g fill="#FAF6EF" opacity="0.85">
        <circle cx="106" cy="40" r="1.8" />
        <circle cx="128" cy="54" r="1.5" />
        <circle cx="158" cy="36" r="2" />
        <circle cx="176" cy="64" r="1.6" />
        <circle cx="114" cy="78" r="1.5" />
      </g>
      <path d="M90 110L110 82L130 110H90Z" fill="#5E7A65" />
      <path d="M168 110L188 78L208 110H168Z" fill="#5E7A65" />
      {/* Window mullions */}
      <line x1="150" y1="22" x2="150" y2="112" stroke="#FAF6EF" strokeWidth="4" />
      <line x1="86" y1="68" x2="214" y2="68" stroke="#FAF6EF" strokeWidth="4" />
      <rect x="86" y="22" width="128" height="90" rx="10" stroke="#2E2A27" strokeWidth="1.8" />

      {/* String fairy lights draped over window */}
      <path d="M72 28C110 46 190 46 228 28" stroke="#2E2A27" strokeWidth="1.2" />
      {[96, 122, 150, 178, 204].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={idx === 2 ? 41 : idx === 1 || idx === 3 ? 39 : 34}
          r="3.5"
          fill="#EBD8AE"
          stroke="#C9A45C"
          strokeWidth="1"
        />
      ))}

      {/* Cozy windowsill & candle + dessert plate */}
      <rect x="74" y="110" width="152" height="10" rx="4" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
      {/* Candle */}
      <rect x="102" y="92" width="16" height="18" rx="3" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.3" />
      <path d="M110 82C113 86 113 90 110 91C107 90 107 86 110 82Z" fill="#EBD8AE" stroke="#C9A45C" strokeWidth="1" />

      {/* Cozy armchair silhouette & knit throw below */}
      <rect x="34" y="128" width="232" height="42" rx="16" fill="#C9A45C" fillOpacity="0.35" />
      <rect x="134" y="126" width="54" height="32" rx="10" fill="#E8D6DC" stroke="#2E2A27" strokeWidth="1.4" />
      <path d="M142 136H180M142 145H180" stroke="#B44B48" strokeWidth="1.5" strokeDasharray="4 4" />
    </svg>
  )
}

export function QuizSceneIllustration({ type }: { type: QuizIllustration }) {
  switch (type) {
    case 'winter-couple':
      return <WinterCoupleScene />
    case 'coffee-mugs':
      return <CoffeeMugsScene />
    case 'snowy-walk':
      return <SnowyWalkScene />
    case 'cozy-home':
      return <CozyHomeScene />
  }
}
