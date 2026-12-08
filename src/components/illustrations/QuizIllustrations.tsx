import type { QuizIllustration } from '../../types/game'

/**
 * Q1: "What did we eat first on our first date?"
 * Cozy cafe table for two with a mystery silver serving cloche & bud vase (no answer spoilers).
 */
function FirstDateTableScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm sunlit cafe wall */}
      <rect width="300" height="170" fill="#F4EDE1" />
      {/* Soft cafe window arch in background */}
      <path d="M96 105V46C96 22 120 12 150 12C180 12 204 22 204 46V105H96Z" fill="#E9EEF1" stroke="#2E2A27" strokeWidth="1.4" strokeOpacity="0.4" />
      <line x1="150" y1="12" x2="150" y2="105" stroke="#FAF6EF" strokeWidth="3" />
      <line x1="96" y1="58" x2="204" y2="58" stroke="#FAF6EF" strokeWidth="3" />
      {/* Hanging warm cafe pendant */}
      <line x1="150" y1="0" x2="150" y2="22" stroke="#2E2A27" strokeWidth="1.4" />
      <path d="M136 32C138 22 162 22 164 32H136Z" fill="#C9A45C" stroke="#2E2A27" strokeWidth="1.4" />
      <circle cx="150" cy="34" r="3" fill="#FFF7DC" />

      {/* Cafe wooden table & cream linen runner */}
      <rect y="102" width="300" height="68" fill="#E4D3BC" />
      <line x1="0" y1="102" x2="300" y2="102" stroke="#2E2A27" strokeWidth="1.5" strokeOpacity="0.45" />
      <path d="M78 102H222L244 170H56L78 102Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" strokeOpacity="0.25" />

      {/* Left cutlery & water glass */}
      <g>
        <rect x="46" y="78" width="18" height="30" rx="3" fill="#DCE8EE" stroke="#2E2A27" strokeWidth="1.4" />
        <path d="M47 91H63V105C63 106.5 61.5 107 60 107H50C48.5 107 47 106.5 47 105V91Z" fill="#B8CAD4" opacity="0.55" />
        {/* Fork */}
        <path d="M76 116V148M73 116V124M79 116V124M73 124H79" stroke="#2E2A27" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Right cutlery & bud vase with holly sprig */}
      <g>
        {/* Bud vase */}
        <path d="M236 86C232 94 231 104 236 109H248C253 104 252 94 248 86H236Z" fill="#E8D6DC" stroke="#2E2A27" strokeWidth="1.4" />
        <path d="M242 86V68" stroke="#5E7A65" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="236" cy="72" rx="6" ry="3.2" transform="rotate(-28 236 72)" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.1" />
        <ellipse cx="248" cy="72" rx="6" ry="3.2" transform="rotate(28 248 72)" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.1" />
        <circle cx="242" cy="67" r="2.6" fill="#B44B48" stroke="#2E2A27" strokeWidth="1" />
        {/* Knife */}
        <path d="M224 116V148M224 116C228 119 228 128 224 132" stroke="#2E2A27" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Center mystery silver serving cloche on porcelain platter */}
      <g>
        {/* Warm mystery aroma wisps */}
        <path d="M132 70C129 62 135 58 132 50" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        <path d="M168 70C165 62 171 58 168 50" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        {/* Platter */}
        <ellipse cx="150" cy="138" rx="62" ry="15" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.7" />
        <ellipse cx="150" cy="137" rx="50" ry="10" fill="#EFE6D8" stroke="#2E2A27" strokeWidth="1.1" strokeOpacity="0.4" />
        {/* Cloche handle */}
        <circle cx="150" cy="77" r="6" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.6" />
        {/* Cloche dome */}
        <path
          d="M100 134C100 100 121 82 150 82C179 82 200 100 200 134H100Z"
          fill="#D8DEE2"
          stroke="#2E2A27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Soft highlight arc on dome */}
        <path d="M114 122C116 102 128 92 142 90" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        {/* Mystery '?' emblem on cloche */}
        <text x="150" y="121" textAnchor="middle" fill="#B44B48" fontSize="26" fontWeight="700" fontFamily="Georgia, serif">?</text>
      </g>
    </svg>
  )
}

/**
 * Q2: "In front of which store did YOU kiss me first?"
 * Evening boutique storefront + warm glowing window + couple sharing a first kiss + heart (no brand name).
 */
function StorefrontKissScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Twilight city sky */}
      <rect width="300" height="170" fill="#DDE4EA" />
      <rect y="132" width="300" height="38" fill="#EAE0D0" />
      <line x1="0" y1="132" x2="300" y2="132" stroke="#2E2A27" strokeWidth="1.4" strokeOpacity="0.35" />

      {/* Subtle evening stars */}
      <g fill="#C9A45C">
        <circle cx="34" cy="24" r="2" />
        <circle cx="264" cy="22" r="2.2" />
        <circle cx="242" cy="40" r="1.5" />
      </g>

      {/* Stylish minimalist storefront facade */}
      <g>
        <rect x="44" y="34" width="164" height="100" rx="5" fill="#F6EFE4" stroke="#2E2A27" strokeWidth="1.6" />
        {/* Store awning */}
        <path d="M38 58L46 42H206L214 58H38Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M62 42L58 58H74L76 42H62Z" fill="#FAF6EF" opacity="0.88" />
        <path d="M96 42L94 58H110L110 42H96Z" fill="#FAF6EF" opacity="0.88" />
        <path d="M132 42L132 58H148L146 42H132Z" fill="#FAF6EF" opacity="0.88" />
        <path d="M168 42L170 58H186L182 42H168Z" fill="#FAF6EF" opacity="0.88" />

        {/* Mystery hanging store sign ('?' so it doesn't spoil Carhartt) */}
        <rect x="102" y="18" width="48" height="18" rx="4" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
        <text x="126" y="31" textAnchor="middle" fill="#2E2A27" fontSize="11" fontWeight="700" fontFamily="Georgia, serif">STORE ?</text>

        {/* Warm glowing display window */}
        <rect x="58" y="68" width="90" height="52" rx="4" fill="#F4DFAD" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Minimalist jacket/display rack silhouette inside window */}
        <line x1="70" y1="84" x2="136" y2="84" stroke="#2E2A27" strokeWidth="1.3" strokeOpacity="0.4" />
        <rect x="78" y="86" width="14" height="22" rx="2" fill="#C9A886" stroke="#2E2A27" strokeWidth="1.1" opacity="0.7" />
        <rect x="98" y="86" width="14" height="24" rx="2" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.1" opacity="0.7" />
        <rect x="118" y="86" width="12" height="20" rx="2" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.1" opacity="0.7" />

        {/* Boutique door */}
        <rect x="160" y="68" width="34" height="66" rx="3" fill="#C9A886" stroke="#2E2A27" strokeWidth="1.5" />
        <rect x="166" y="75" width="22" height="28" rx="2" fill="#F4DFAD" stroke="#2E2A27" strokeWidth="1.2" />
        <circle cx="188" cy="108" r="2" fill="#2E2A27" />
      </g>

      {/* Vintage glowing streetlamp on right */}
      <g>
        <circle cx="246" cy="54" r="22" fill="#EBD8AE" opacity="0.5" />
        <line x1="246" y1="66" x2="246" y2="136" stroke="#2E2A27" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="237" y="42" width="18" height="22" rx="4" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M233 42L246 32L259 42H233Z" fill="#2E2A27" />
        <circle cx="246" cy="53" r="4.5" fill="#EBD8AE" />
      </g>

      {/* Sweet couple leaning in for a kiss right in front of the storefront */}
      <g>
        {/* Left person leaning in */}
        <path d="M90 162C92 132 100 120 113 120C125 120 132 132 134 162H90Z" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M99 95C96 112 98 124 103 129H122C125 123 126 110 123 95C120 84 102 84 99 95Z" fill="#5E4032" stroke="#2E2A27" strokeWidth="1.4" />
        <circle cx="115" cy="103" r="12.5" fill="#F4D8C4" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Happy closed eyes & blush */}
        <path d="M117 101.5C118.5 100 120.5 100 122 101.5" stroke="#2E2A27" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="116" cy="106" r="2.2" fill="#E0A5A0" opacity="0.7" />

        {/* Right person leaning in */}
        <path d="M132 162C134 128 142 115 156 115C170 115 178 128 180 162H132Z" fill="#465E4C" stroke="#2E2A27" strokeWidth="1.5" />
        <circle cx="151" cy="98" r="13" fill="#F2D3BC" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M139 95C140 84 149 81 157 83C164 85 166 91 164 99C161 92 155 90 148 91C144 92 141 93 139 95Z" fill="#4F3529" stroke="#2E2A27" strokeWidth="1.4" />
        <path d="M142 97C143.5 95.5 145.5 95.5 147 97" stroke="#2E2A27" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="147" cy="101.5" r="2.2" fill="#E0A5A0" opacity="0.65" />

        {/* Floating cranberry heart right above the kiss! */}
        <path
          d="M133 82C133 82 123 75.5 123 69.5C123 66.2 125.6 63.8 128.6 63.8C130.6 63.8 132.2 64.9 133 66.5C133.8 64.9 135.4 63.8 137.4 63.8C140.4 63.8 143 66.2 143 69.5C143 75.5 133 82 133 82Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

/**
 * Q3: "What did we eat after you kissed me?"
 * Cozy warm evening restaurant table with glowing paper lanterns, mystery lidded bowl, chopsticks, & floating heart.
 */
function AfterKissCravingsScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm cozy night restaurant backdrop */}
      <rect width="300" height="170" fill="#F3E8D8" />

      {/* String of warm paper lanterns across top */}
      <path d="M16 20C95 36 205 36 284 20" stroke="#2E2A27" strokeWidth="1.3" strokeOpacity="0.6" />
      {[
        { x: 64, y: 36, c: '#B44B48' },
        { x: 150, y: 42, c: '#EBD8AE' },
        { x: 236, y: 36, c: '#B44B48' },
      ].map((l) => (
        <g key={l.x}>
          <rect x={l.x - 5} y={l.y - 12} width="10" height="3" rx="1" fill="#2E2A27" />
          <ellipse cx={l.x} cy={l.y} rx="12" ry="10" fill={l.c} stroke="#2E2A27" strokeWidth="1.4" />
          <rect x={l.x - 4} y={l.y + 9} width="8" height="2.5" rx="1" fill="#2E2A27" />
        </g>
      ))}

      {/* Wooden dinner table */}
      <rect y="106" width="300" height="64" fill="#DFC8AA" />
      <line x1="0" y1="106" x2="300" y2="106" stroke="#2E2A27" strokeWidth="1.5" strokeOpacity="0.4" />

      {/* Little cozy ceramic tea cups & small side dish plates */}
      <g>
        <ellipse cx="64" cy="126" rx="18" ry="6.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <ellipse cx="64" cy="125" rx="11" ry="3.5" fill="#CDD9C9" />
        <rect x="40" y="136" width="22" height="18" rx="4" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.4" />
      </g>
      <g>
        <ellipse cx="236" cy="126" rx="18" ry="6.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <ellipse cx="236" cy="125" rx="11" ry="3.5" fill="#E9C2BE" />
        {/* Pair of wooden chopsticks on ceramic rest */}
        <rect x="220" y="142" width="16" height="6" rx="3" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" />
        <line x1="206" y1="143" x2="264" y2="137" stroke="#6E4E37" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="208" y1="148" x2="266" y2="143" stroke="#6E4E37" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Center steaming ceramic mystery dinner bowl with lid & floating heart */}
      <g>
        {/* Warm steam wisps + little heart */}
        <path d="M132 76C129 68 135 63 132 56" stroke="#C9A45C" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M168 76C165 68 171 63 168 56" stroke="#C9A45C" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M150 74C150 74 143 69.5 143 65.5C143 63.3 144.8 61.6 146.9 61.6C148.2 61.6 149.4 62.4 150 63.5C150.6 62.4 151.8 61.6 153.1 61.6C155.2 61.6 157 63.3 157 65.5C157 69.5 150 74 150 74Z"
          fill="#B44B48"
        />

        {/* Coaster trivet */}
        <ellipse cx="150" cy="148" rx="48" ry="10" fill="#B69977" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Dark stoneware bowl base */}
        <path
          d="M106 106C106 135 123 147 150 147C177 147 194 135 194 106H106Z"
          fill="#4A433E"
          stroke="#2E2A27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Decorative warm gold band on bowl */}
        <path d="M111 122Q150 130 189 122" stroke="#EBD8AE" strokeWidth="2.2" strokeLinecap="round" />
        {/* Mystery dome lid */}
        <path
          d="M103 106C107 86 125 80 150 80C175 80 193 86 197 106H103Z"
          fill="#FAF6EF"
          stroke="#2E2A27"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <rect x="142" y="74" width="16" height="7" rx="3" fill="#C9A45C" stroke="#2E2A27" strokeWidth="1.4" />
        <text x="150" y="101" textAnchor="middle" fill="#B44B48" fontSize="15" fontWeight="700" fontFamily="Georgia, serif">?</text>
      </g>
    </svg>
  )
}

/**
 * Q4: "How many times have we visited Cold Spring?"
 * Hudson River & Highlands scenic riverfront with wooden pier, pine trees, and COLD SPRING signpost.
 */
function ColdSpringRiverScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Crisp Hudson Valley sky */}
      <rect width="300" height="170" fill="#E6EEF2" />
      {/* Warm sun */}
      <circle cx="242" cy="34" r="15" fill="#F2DFAD" stroke="#C9A45C" strokeWidth="1.2" />

      {/* Distant Hudson Highlands hills */}
      <path d="M0 98C36 62 78 58 122 86C166 56 226 52 300 84V112H0V98Z" fill="#9BB1A0" stroke="#2E2A27" strokeWidth="1.3" strokeOpacity="0.45" />
      <path d="M0 106C54 78 106 84 156 102C206 76 254 80 300 98V116H0V106Z" fill="#6F8C76" stroke="#2E2A27" strokeWidth="1.3" strokeOpacity="0.45" />

      {/* Calm shimmering Hudson River */}
      <rect y="108" width="300" height="62" fill="#B8CAD4" />
      <line x1="0" y1="108" x2="300" y2="108" stroke="#2E2A27" strokeWidth="1.3" strokeOpacity="0.35" />
      {/* Water shimmer lines */}
      <g stroke="#FAF6EF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75">
        <line x1="34" y1="122" x2="72" y2="122" />
        <line x1="126" y1="118" x2="158" y2="118" />
        <line x1="210" y1="126" x2="256" y2="126" />
        <line x1="88" y1="138" x2="122" y2="138" />
        <line x1="232" y1="146" x2="266" y2="146" />
      </g>

      {/* Grassy riverfront bank on left + pine trees */}
      <path d="M0 124C44 122 86 130 124 146L108 170H0V124Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.5" />
      <path d="M14 130L28 92L42 130H14Z" fill="#465E4C" stroke="#2E2A27" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M36 134L48 102L60 134H36Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Classic Cold Spring wooden waterfront gazebo / pier */}
      <g>
        <rect x="116" y="138" width="94" height="8" rx="2" fill="#C9A886" stroke="#2E2A27" strokeWidth="1.4" />
        <line x1="128" y1="146" x2="128" y2="164" stroke="#6E4E37" strokeWidth="3" />
        <line x1="163" y1="146" x2="163" y2="164" stroke="#6E4E37" strokeWidth="3" />
        <line x1="198" y1="146" x2="198" y2="164" stroke="#6E4E37" strokeWidth="3" />
        {/* Tiny charming gazebo silhouette on pier */}
        <line x1="144" y1="114" x2="144" y2="138" stroke="#FAF6EF" strokeWidth="2.4" />
        <line x1="182" y1="114" x2="182" y2="138" stroke="#FAF6EF" strokeWidth="2.4" />
        <path d="M136 115L163 98L190 115H136Z" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="144" y1="128" x2="182" y2="128" stroke="#FAF6EF" strokeWidth="2" />
      </g>

      {/* Charming town wooden signpost reading COLD SPRING */}
      <g>
        <line x1="82" y1="88" x2="82" y2="148" stroke="#6E4E37" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="44" y="92" width="76" height="20" rx="4" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
        <text x="82" y="105.5" textAnchor="middle" fill="#2E2A27" fontSize="8.5" fontWeight="800" letterSpacing="0.6">COLD SPRING</text>
      </g>
    </svg>
  )
}

/**
 * Q5: "What did you like most in Canada?"
 * Old Quebec / Montreal European-style château roofline, drifting crimson maple leaves, & vintage travel suitcase.
 */
function CanadaTripScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Crisp pastel twilight sky */}
      <rect width="300" height="170" fill="#EAEFF3" />
      {/* Cobblestone avenue */}
      <rect y="130" width="300" height="40" fill="#E8DDD0" />
      <line x1="0" y1="130" x2="300" y2="130" stroke="#2E2A27" strokeWidth="1.4" strokeOpacity="0.35" />

      {/* Iconic Old Canada Château-style steep green-copper turrets */}
      <g>
        {/* Main château wall */}
        <rect x="74" y="64" width="152" height="68" fill="#E9D8BE" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Center tall tower */}
        <rect x="128" y="42" width="44" height="90" fill="#DFC9A8" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Copper-sage steep roofs */}
        <path d="M123 43L150 14L177 43H123Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M68 65L94 38L120 65H68Z" fill="#6F8C76" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M180 65L206 38L232 65H180Z" fill="#6F8C76" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Warm arched château windows */}
        {[90, 144, 198].map((x) => (
          <path
            key={x}
            d={`M${x} 96V82C${x} 76 ${x + 12} 76 ${x + 12} 82V96H${x}Z`}
            fill="#F5DFAB"
            stroke="#2E2A27"
            strokeWidth="1.3"
          />
        ))}
        <path d="M144 66V55C144 50 156 50 156 55V66H144Z" fill="#F5DFAB" stroke="#2E2A27" strokeWidth="1.3" />
        {/* Grand wooden doorway */}
        <path d="M140 132V112C140 105 160 105 160 112V132H140Z" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.5" />
      </g>

      {/* Cute vintage travel suitcase in foreground left */}
      <g>
        <path d="M40 118V113C40 111 54 111 54 113V118" stroke="#2E2A27" strokeWidth="2" />
        <rect x="26" y="118" width="42" height="30" rx="5" fill="#C9A45C" stroke="#2E2A27" strokeWidth="1.6" />
        <line x1="36" y1="118" x2="36" y2="148" stroke="#8F6B2E" strokeWidth="2.5" />
        <line x1="58" y1="118" x2="58" y2="148" stroke="#8F6B2E" strokeWidth="2.5" />
        <circle cx="47" cy="133" r="4.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" />
        <circle cx="47" cy="133" r="2" fill="#B44B48" />
      </g>

      {/* Two iconic crimson maple leaves floating in the breeze */}
      <g>
        <path
          d="M46 36L49 43L56 41L52 47L57 51L49 51L47 58H45L43 51L35 51L40 47L36 41L43 43L46 36Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M258 46L261 53L268 51L264 57L269 61L261 61L259 68H257L255 61L247 61L252 57L248 51L255 53L258 46Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Gentle snowflakes */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="24" cy="24" r="2" />
        <circle cx="110" cy="24" r="1.8" />
        <circle cx="218" cy="22" r="2" />
        <circle cx="278" cy="30" r="1.8" />
      </g>
    </svg>
  )
}

/**
 * Q6: "What movie did we watch together in cinema?"
 * Retro cozy movie theater: glowing mystery silver screen, projector beam, velvet cranberry seats, & striped popcorn bucket.
 */
function CinemaDateScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Cozy darkened cinema interior */}
      <rect width="300" height="170" fill="#32383F" />

      {/* Soft gold projector light beam */}
      <path d="M150 170L54 22H246L150 170Z" fill="#EBD8AE" opacity="0.09" />

      {/* Draped red theater curtains framing the screen */}
      <path d="M0 0H48C42 42 44 82 34 114H0V0Z" fill="#8C3634" stroke="#2E2A27" strokeWidth="1.4" />
      <path d="M300 0H252C258 42 256 82 266 114H300V0Z" fill="#8C3634" stroke="#2E2A27" strokeWidth="1.4" />

      {/* Glowing vintage cinema screen */}
      <rect x="52" y="16" width="196" height="84" rx="6" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="2.2" />
      <rect x="58" y="22" width="184" height="72" rx="3" fill="#EFE6D6" />
      {/* Mystery film clapperboard / twinkling stars on screen */}
      <g fill="#C9A45C" opacity="0.85">
        <circle cx="84" cy="40" r="2.2" />
        <circle cx="216" cy="38" r="2.4" />
        <circle cx="204" cy="76" r="1.8" />
        <circle cx="96" cy="74" r="1.8" />
      </g>
      <circle cx="150" cy="58" r="20" fill="#EBD8AE" fillOpacity="0.65" stroke="#2E2A27" strokeWidth="1.5" />
      <path d="M144 49L161 58L144 67V49Z" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Two plush cranberry cinema seats in foreground */}
      <g>
        {/* Left seat */}
        <rect x="64" y="118" width="58" height="46" rx="12" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.8" />
        <rect x="58" y="138" width="12" height="28" rx="5" fill="#963936" stroke="#2E2A27" strokeWidth="1.5" />
        {/* Right seat */}
        <rect x="178" y="118" width="58" height="46" rx="12" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.8" />
        <rect x="230" y="138" width="12" height="28" rx="5" fill="#963936" stroke="#2E2A27" strokeWidth="1.5" />
      </g>

      {/* Striped retro popcorn bucket right between the two seats */}
      <g>
        {/* Fluffy popcorn puffs */}
        <circle cx="139" cy="117" r="6.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.3" />
        <circle cx="150" cy="113" r="7.5" fill="#FFF7DC" stroke="#2E2A27" strokeWidth="1.3" />
        <circle cx="161" cy="117" r="6.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.3" />
        <circle cx="145" cy="121" r="6" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.2" />
        <circle cx="155" cy="121" r="6" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" />
        {/* Bucket body */}
        <path d="M132 122H168L163 162H137L132 122Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M140 122H147L145 162H140L140 122Z" fill="#B44B48" />
        <path d="M154 122H161L159 162H154L154 122Z" fill="#B44B48" />
        <path d="M132 122H168L163 162H137L132 122Z" stroke="#2E2A27" strokeWidth="1.7" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

/**
 * Q7: "What football match did we watch in full in a bar?"
 * Warm pub bar interior with wall TV showing a green football pitch & ball + two frothy pub glasses on wooden counter.
 */
function BarFootballScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm cozy pub brick/wood wall */}
      <rect width="300" height="170" fill="#EFE2CE" />

      {/* Two warm brass pub pendant lamps */}
      {[50, 250].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="24" stroke="#2E2A27" strokeWidth="1.5" />
          <path d={`M${x - 16} 36C${x - 14} 24 ${x + 14} 24 ${x + 16} 36H${x - 16}Z`} fill="#C9A45C" stroke="#2E2A27" strokeWidth="1.5" />
          <circle cx={x} cy="38" r="3.5" fill="#FFF7DC" />
        </g>
      ))}

      {/* Wall-mounted pub TV broadcasting a live football match */}
      <g>
        <rect x="86" y="18" width="128" height="76" rx="8" fill="#2E2A27" stroke="#2E2A27" strokeWidth="2" />
        {/* Green football pitch screen */}
        <rect x="93" y="25" width="114" height="62" rx="4" fill="#5E7A65" />
        {/* Pitch markings */}
        <rect x="99" y="30" width="102" height="52" stroke="#FAF6EF" strokeWidth="1.2" strokeOpacity="0.8" />
        <line x1="150" y1="30" x2="150" y2="82" stroke="#FAF6EF" strokeWidth="1.2" strokeOpacity="0.8" />
        <circle cx="150" cy="56" r="11" stroke="#FAF6EF" strokeWidth="1.2" strokeOpacity="0.8" />
        {/* Tiny LIVE badge */}
        <rect x="97" y="29" width="22" height="9" rx="2" fill="#B44B48" />
        <text x="108" y="36" textAnchor="middle" fill="#FAF6EF" fontSize="6" fontWeight="800">LIVE</text>
        {/* Crisp football icon in center of pitch */}
        <circle cx="150" cy="56" r="7.5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <polygon points="150,51.5 153.5,54 152,58.5 148,58.5 146.5,54" fill="#2E2A27" />
      </g>

      {/* Wooden pub bar counter */}
      <rect y="116" width="300" height="54" fill="#B58D65" />
      <rect y="114" width="300" height="8" fill="#C9A47B" stroke="#2E2A27" strokeWidth="1.5" />

      {/* Two frothy pub pint glasses resting on cardboard coasters */}
      {[106, 194].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="150" rx="24" ry="6" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.3" />
          {/* Pint glass */}
          <path
            d={`M${x - 16} 98H${x + 16}L${x + 12} 148H${x - 12}L${x - 16} 98Z`}
            fill="#E3B354"
            stroke="#2E2A27"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Creamy foam top */}
          <path
            d={`M${x - 17} 98C${x - 17} 90 ${x - 8} 88 ${x - 3} 91C${x + 1} 86 ${x + 11} 87 ${x + 13} 92C${x + 16} 91 ${x + 18} 94 ${x + 17} 98H${x - 17}Z`}
            fill="#FAF6EF"
            stroke="#2E2A27"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Glass vertical shine */}
          <line x1={x - 7} y1="106" x2={x - 5} y2="140" stroke="#FFF7DC" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        </g>
      ))}
    </svg>
  )
}

/**
 * Q8: "Would you go to watch another baseball game?"
 * Twilight ballpark with bright stadium floodlights, green outfield & clay diamond, pennants, and stitched baseball.
 */
function BaseballStadiumScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm evening ballpark dusk sky */}
      <rect width="300" height="170" fill="#DCE6EC" />
      <rect y="56" width="300" height="32" fill="#EBD8AE" opacity="0.35" />

      {/* Left & right stadium floodlight towers */}
      {[42, 258].map((x) => (
        <g key={x}>
          <line x1={x} y1="30" x2={x} y2="96" stroke="#2E2A27" strokeWidth="2.5" />
          <rect x={x - 14} y="18" width="28" height="14" rx="3" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
          <circle cx={x - 7} cy="25" r="2.2" fill="#EBD8AE" />
          <circle cx={x} cy="25" r="2.2" fill="#EBD8AE" />
          <circle cx={x + 7} cy="25" r="2.2" fill="#EBD8AE" />
        </g>
      ))}

      {/* Upper deck stands & festive pennants */}
      <path d="M0 78Q150 62 300 78V100H0V78Z" fill="#6E655E" opacity="0.35" />
      <path d="M84 70L92 56L100 70" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.1" />
      <path d="M200 70L208 56L216 70" fill="#C9A45C" stroke="#2E2A27" strokeWidth="1.1" />

      {/* Manicured green outfield */}
      <path d="M0 94Q150 78 300 94V170H0V94Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.4" />
      {/* Subtle mowing stripes */}
      <path d="M60 90L24 170H68L98 88Z" fill="#6B8972" opacity="0.55" />
      <path d="M132 86L122 170H178L168 86Z" fill="#6B8972" opacity="0.55" />
      <path d="M202 88L232 170H276L240 90Z" fill="#6B8972" opacity="0.55" />

      {/* Warm clay infield diamond */}
      <path d="M150 100L224 146L150 176L76 146L150 100Z" fill="#D5B28B" stroke="#FAF6EF" strokeWidth="2.2" />
      <path d="M150 112L198 144L150 166L102 144L150 112Z" fill="#5E7A65" />
      {/* Pitcher's mound */}
      <ellipse cx="150" cy="142" rx="10" ry="5" fill="#D5B28B" stroke="#FAF6EF" strokeWidth="1.2" />
      {/* Bases */}
      <rect x="147" y="101" width="6" height="6" transform="rotate(45 150 104)" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1" />
      <rect x="215" y="143" width="6" height="6" transform="rotate(45 218 146)" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1" />
      <rect x="79" y="143" width="6" height="6" transform="rotate(45 82 146)" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1" />

      {/* Crisp stitched baseball soaring in the evening sky */}
      <g>
        <path d="M88 64C106 52 122 48 134 48" stroke="#FAF6EF" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" />
        <circle cx="150" cy="52" r="19" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.9" />
        {/* Classic red baseball seams */}
        <path d="M139 38C145 45 145 59 139 66" stroke="#B44B48" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M161 38C155 45 155 59 161 66" stroke="#B44B48" strokeWidth="1.8" strokeLinecap="round" />
        {/* Tiny stitch ticks */}
        <path d="M141 44L145 45M142 52L146 52M141 60L145 59" stroke="#B44B48" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M159 44L155 45M158 52L154 52M159 60L155 59" stroke="#B44B48" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WinterCoupleScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="300" height="170" fill="#ECEEF0" />
      <ellipse cx="150" cy="166" rx="170" ry="38" fill="#FAF6EF" />
      <g opacity="0.55">
        <path d="M26 135L42 96L58 135H26Z" fill="#7C9682" />
        <path d="M46 136L60 105L74 136H46Z" fill="#6B8672" />
        <path d="M232 135L248 92L264 135H232Z" fill="#7C9682" />
        <path d="M254 137L269 104L284 137H254Z" fill="#5E7A65" />
      </g>
      <g>
        <rect x="242" y="132" width="6" height="12" rx="1" fill="#7B5E49" stroke="#2E2A27" strokeWidth="1.2" />
        <path d="M227 134L245 104L263 134H227Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M231 118L245 94L259 118H231Z" fill="#6E8C75" stroke="#2E2A27" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="245" cy="91" r="3" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.1" />
      </g>
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="34" cy="28" r="2.2" />
        <circle cx="116" cy="30" r="2" />
        <circle cx="188" cy="22" r="2.2" />
        <circle cx="268" cy="24" r="2.2" />
      </g>
      <g>
        <path d="M93 74C90 95 92 114 97 122H127C131 114 132 94 128 74C126 60 96 60 93 74Z" fill="#6C493A" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M84 156C86 125 94 111 111 111C128 111 137 125 139 156H84Z" fill="#C9A886" stroke="#2E2A27" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="111" cy="83" r="15" fill="#F4D8C4" stroke="#2E2A27" strokeWidth="1.5" />
        <circle cx="106.5" cy="81.5" r="1.3" fill="#2E2A27" />
        <circle cx="115.5" cy="81.5" r="1.3" fill="#2E2A27" />
        <path d="M108.5 87.5C110 89.3 112.5 89.3 114 87.5" stroke="#2E2A27" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="111" cy="56" r="5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <path d="M95 75C96 63 102 58 111 58C120 58 126 63 127 75H95Z" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.5" />
        <rect x="93" y="72" width="36" height="6.5" rx="3.2" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
      </g>
      <g>
        <path d="M155 156C157 120 167 104 185 104C203 104 214 120 216 156H155Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="185" cy="74" r="16" fill="#F2D3BC" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M169 72C168 58 177 52 187 53C196 54 202 60 201 72C198 64 191 62 184 63C177 64 172 67 169 72Z" fill="#5E4032" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="179" cy="73.5" r="1.3" fill="#2E2A27" />
        <circle cx="189" cy="73.5" r="1.3" fill="#2E2A27" />
        <path d="M181.5 80C183 81.8 186 81.8 187.5 80" stroke="#2E2A27" strokeWidth="1.3" strokeLinecap="round" />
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
      <g>
        <ellipse cx="106" cy="134" rx="34" ry="8" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <path d="M112 72L122 36L134 38" stroke="#5E7A65" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84 72H128L122 132H90L84 72Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M86 84H126L121 130H91L86 84Z" fill="#D8BA92" />
        <path d="M81 72C83 58 93 52 106 52C119 52 129 58 131 72H81Z" fill="#FAF6EF" fillOpacity="0.7" stroke="#2E2A27" strokeWidth="1.5" />
      </g>
      <g>
        <ellipse cx="196" cy="134" rx="36" ry="8" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        <path d="M220 88C234 88 235 112 220 114" stroke="#B44B48" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="168" y="76" width="54" height="56" rx="12" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.6" />
        <path d="M172 77C172 68 180 65 185 68C188 60 202 60 205 68C211 65 218 68 218 77H172Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function SnowyWalkScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="300" height="170" fill="#E9EEF1" />
      <path d="M0 132C70 116 140 122 300 114V170H0V132Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" strokeOpacity="0.25" />
      <rect x="38" y="54" width="114" height="82" rx="6" fill="#F3E5D2" stroke="#2E2A27" strokeWidth="1.5" />
      <path d="M32 76L42 58H148L158 76H32Z" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="52" y="88" width="44" height="32" rx="4" fill="#F5DFAB" stroke="#2E2A27" strokeWidth="1.4" />
      <rect x="108" y="88" width="28" height="48" rx="3" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.4" />
      <path d="M238 134L258 84L278 134H238Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function CozyHomeScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="300" height="170" fill="#F2E7D8" />
      <rect x="86" y="22" width="128" height="90" rx="10" fill="#41525D" stroke="#2E2A27" strokeWidth="1.8" />
      <circle cx="192" cy="44" r="8" fill="#EBD8AE" />
      <line x1="150" y1="22" x2="150" y2="112" stroke="#FAF6EF" strokeWidth="4" />
      <line x1="86" y1="68" x2="214" y2="68" stroke="#FAF6EF" strokeWidth="4" />
      <rect x="86" y="22" width="128" height="90" rx="10" stroke="#2E2A27" strokeWidth="1.8" />
      <rect x="74" y="110" width="152" height="10" rx="4" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
    </svg>
  )
}

/**
 * Q10: "What is Mate's favorite bagel?"
 * Cozy morning NYC bagel shop counter with warm bakery sign, toasted bagel halves with cream cheese, & floating heart.
 */
function BagelShopScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm morning bakery wall */}
      <rect width="300" height="170" fill="#F5EEE2" />

      {/* Classic striped bagel shop awning along top */}
      <rect width="300" height="24" fill="#B44B48" />
      {[16, 56, 96, 136, 176, 216, 256].map((x) => (
        <rect key={x} x={x} y="0" width="20" height="24" fill="#FAF6EF" opacity="0.92" />
      ))}
      <line x1="0" y1="24" x2="300" y2="24" stroke="#2E2A27" strokeWidth="1.5" />

      {/* Hanging bakery sign */}
      <rect x="108" y="34" width="84" height="20" rx="5" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
      <text x="150" y="47.5" textAnchor="middle" fill="#2E2A27" fontSize="9.5" fontWeight="800" letterSpacing="1.4">BAGEL SHOP</text>

      {/* Wooden bakery counter */}
      <rect y="110" width="300" height="60" fill="#E3D0B6" />
      <line x1="0" y1="110" x2="300" y2="110" stroke="#2E2A27" strokeWidth="1.5" strokeOpacity="0.45" />

      {/* Left cozy paper coffee cup */}
      <g>
        <path d="M48 76C46 70 50 66 48 61" stroke="#C9A45C" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M36 86H64L60 128H40L36 86Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M37.5 101H62.5L61 116H39L37.5 101Z" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.2" />
        <rect x="33" y="81" width="34" height="6" rx="2.5" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.4" />
      </g>

      {/* Right small paper bag of fresh bagels */}
      <g>
        <path d="M234 74L242 66L249 74L256 66L264 74V128H234V74Z" fill="#D5B28B" stroke="#2E2A27" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="249" cy="102" r="8" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.2" />
        <circle cx="249" cy="102" r="3" fill="#B44B48" />
      </g>

      {/* Center porcelain plate with a warm golden toasted bagel + creamy schmear + little heart */}
      <g>
        {/* Warm aroma wisps & floating cranberry heart */}
        <path d="M130 78C127 71 133 67 130 61" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M170 78C167 71 173 67 170 61" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M150 77C150 77 143 72.5 143 68.5C143 66.3 144.8 64.6 146.9 64.6C148.2 64.6 149.4 65.4 150 66.5C150.6 65.4 151.8 64.6 153.1 64.6C155.2 64.6 157 66.3 157 68.5C157 72.5 150 77 150 77Z"
          fill="#B44B48"
        />

        {/* Plate */}
        <ellipse cx="150" cy="138" rx="60" ry="15" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.6" />
        <ellipse cx="150" cy="137" rx="46" ry="9.5" fill="#EFE6D8" stroke="#2E2A27" strokeWidth="1.1" strokeOpacity="0.35" />

        {/* Back bagel half (warm golden crust) */}
        <ellipse cx="136" cy="116" rx="28" ry="20" fill="#D49A57" stroke="#2E2A27" strokeWidth="1.7" />
        <ellipse cx="136" cy="116" rx="9" ry="6" fill="#F5EEE2" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Sesame & poppy seeds */}
        <g fill="#FAF6EF">
          <ellipse cx="122" cy="107" rx="2.2" ry="1.1" transform="rotate(-20 122 107)" />
          <ellipse cx="138" cy="102" rx="2.2" ry="1.1" transform="rotate(10 138 102)" />
          <ellipse cx="151" cy="108" rx="2.2" ry="1.1" transform="rotate(24 151 108)" />
        </g>

        {/* Front bagel half with thick cream cheese schmear */}
        <ellipse cx="162" cy="124" rx="29" ry="19" fill="#C98D49" stroke="#2E2A27" strokeWidth="1.7" />
        <ellipse cx="162" cy="121" rx="25" ry="14.5" fill="#FFFDF7" stroke="#2E2A27" strokeWidth="1.3" />
        <ellipse cx="162" cy="121" rx="7.5" ry="4.5" fill="#D49A57" stroke="#2E2A27" strokeWidth="1.3" />
      </g>
    </svg>
  )
}

/**
 * Q11: "Who is more likely to say 'I'm not thirsty' then drink half of the drink?"
 * Tall iced drink cup already half-empty with a striped straw & guilty little sparkles on a cozy cafe table.
 */
function SharedDrinkScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm cream cafe wall */}
      <rect width="300" height="170" fill="#F4EDE1" />
      {/* Wooden cafe table */}
      <rect y="118" width="300" height="52" fill="#E4D2BA" />
      <line x1="0" y1="118" x2="300" y2="118" stroke="#2E2A27" strokeWidth="1.5" strokeOpacity="0.4" />

      {/* Guilty speech bubble on left: "Not thirsty!" */}
      <g>
        <rect x="26" y="34" width="84" height="30" rx="12" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.5" />
        <path d="M98 62L110 68L104 54Z" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M95 55L105 55L102 62L95 62Z" fill="#FAF6EF" />
        <text x="68" y="52.5" textAnchor="middle" fill="#2E2A27" fontSize="9.5" fontWeight="700">"Not thirsty!"</text>
      </g>

      {/* Playful 50% level marker on right */}
      <g>
        <line x1="184" y1="104" x2="210" y2="104" stroke="#B44B48" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="212" y="94" width="46" height="20" rx="8" fill="#E9C2BE" stroke="#B44B48" strokeWidth="1.3" />
        <text x="235" y="107" textAnchor="middle" fill="#7D2421" fontSize="9.5" fontWeight="800">50% left</text>
      </g>

      {/* Center tall iced drink cup — clearly half gone! */}
      <g>
        {/* Coaster */}
        <ellipse cx="150" cy="144" rx="40" ry="9" fill="#FAF6EF" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Striped boba/iced straw */}
        <path d="M156 58L166 20L180 23" stroke="#B44B48" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M156 58L166 20L180 23" stroke="#FAF6EF" strokeWidth="4.5" strokeDasharray="4 5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Clear cup silhouette */}
        <path
          d="M122 58H178L170 142H130L122 58Z"
          fill="#FAF6EF"
          fillOpacity="0.88"
          stroke="#2E2A27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Remaining half of the drink */}
        <path d="M126 104H174L169 140H131L126 104Z" fill="#D5A874" />
        <ellipse cx="150" cy="104" rx="24" ry="4" fill="#E5C093" stroke="#2E2A27" strokeWidth="1.1" strokeOpacity="0.45" />
        {/* Floating ice cubes at the halfway line */}
        <rect x="135" y="98" width="11" height="10" rx="2" fill="#FAF6EF" fillOpacity="0.9" stroke="#2E2A27" strokeWidth="1.1" transform="rotate(-10 135 98)" />
        <rect x="154" y="99" width="11" height="10" rx="2" fill="#FAF6EF" fillOpacity="0.9" stroke="#2E2A27" strokeWidth="1.1" transform="rotate(12 154 99)" />
        {/* Condensation droplets on empty upper half */}
        <circle cx="133" cy="76" r="1.8" fill="#9DB5C2" opacity="0.8" />
        <circle cx="164" cy="82" r="2" fill="#9DB5C2" opacity="0.8" />
        <circle cx="144" cy="85" r="1.5" fill="#9DB5C2" opacity="0.7" />
        {/* Dome lid */}
        <path d="M119 58C122 43 134 36 150 36C166 36 178 43 181 58H119Z" fill="#FAF6EF" fillOpacity="0.72" stroke="#2E2A27" strokeWidth="1.6" />
      </g>
    </svg>
  )
}

/**
 * Q12 (Always Last): "Before you unlock the final present, do you promise to keep bothering me...? 🥺"
 * Glowing gold-wrapped final Christmas gift box tied with a cranberry satin bow & twinkling holiday sparkles.
 */
function FinalGiftPromiseScene() {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Warm festive dusk cream background */}
      <rect width="300" height="170" fill="#F6EFE3" />
      {/* Radiant champagne-gold halo behind the final gift */}
      <circle cx="150" cy="96" r="64" fill="#EBD8AE" opacity="0.52" />
      <circle cx="150" cy="96" r="44" fill="#FFF7DC" opacity="0.7" />

      {/* Ground shadow */}
      <ellipse cx="150" cy="148" rx="54" ry="9" fill="#2E2A27" opacity="0.12" />

      {/* Twinkling stars & floating hearts around the final present */}
      <g fill="#C9A45C">
        <path d="M74 44L76 50L82 52L76 54L74 60L72 54L66 52L72 50L74 44Z" />
        <path d="M228 40L230 46L236 48L230 50L228 56L226 50L220 48L226 46L228 40Z" />
        <circle cx="54" cy="92" r="2.6" />
        <circle cx="246" cy="94" r="2.6" />
      </g>
      {/* Tiny cranberry hearts */}
      <path
        d="M92 78C92 78 86 74 86 70.5C86 68.5 87.6 67 89.4 67C90.5 67 91.5 67.6 92 68.6C92.5 67.6 93.5 67 94.6 67C96.4 67 98 68.5 98 70.5C98 74 92 78 92 78Z"
        fill="#B44B48"
      />
      <path
        d="M210 76C210 76 204 72 204 68.5C204 66.5 205.6 65 207.4 65C208.5 65 209.5 65.6 210 66.6C210.5 65.6 211.5 65 212.6 65C214.4 65 216 66.5 216 68.5C216 72 210 76 210 76Z"
        fill="#B44B48"
      />

      {/* Grand gold-wrapped gift box */}
      <g>
        {/* Box body */}
        <rect x="108" y="78" width="84" height="66" rx="7" fill="#DEC077" stroke="#2E2A27" strokeWidth="1.9" />
        {/* Box lid */}
        <rect x="102" y="64" width="96" height="18" rx="5" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.9" />
        {/* Vertical cranberry satin ribbon */}
        <rect x="142" y="64" width="16" height="80" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.6" />
        {/* Horizontal ribbon band */}
        <rect x="108" y="104" width="84" height="12" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.4" />
        {/* Center knot overlap */}
        <rect x="142" y="104" width="16" height="12" fill="#9E3E3B" />

        {/* Big plush satin ribbon bow on top */}
        <path
          d="M150 62C136 44 114 42 114 54C114 64 134 66 150 62Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M150 62C164 44 186 42 186 54C186 64 166 66 150 62Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="150" cy="61" r="6" fill="#C95A56" stroke="#2E2A27" strokeWidth="1.7" />
      </g>

      {/* Subtle evergreen holly sprigs tucked on corners of box */}
      <g>
        <ellipse cx="134" cy="64" rx="6" ry="3" transform="rotate(-25 134 64)" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.1" />
        <ellipse cx="166" cy="64" rx="6" ry="3" transform="rotate(25 166 64)" fill="#5E7A65" stroke="#2E2A27" strokeWidth="1.1" />
      </g>
    </svg>
  )
}

export function QuizSceneIllustration({ type }: { type: QuizIllustration }) {
  switch (type) {
    case 'first-date-table':
      return <FirstDateTableScene />
    case 'storefront-kiss':
      return <StorefrontKissScene />
    case 'after-kiss-cravings':
      return <AfterKissCravingsScene />
    case 'cold-spring-river':
      return <ColdSpringRiverScene />
    case 'canada-trip':
      return <CanadaTripScene />
    case 'cinema-date':
      return <CinemaDateScene />
    case 'bar-football':
      return <BarFootballScene />
    case 'baseball-stadium':
      return <BaseballStadiumScene />
    case 'bagel-shop':
      return <BagelShopScene />
    case 'shared-drink':
      return <SharedDrinkScene />
    case 'final-gift-promise':
      return <FinalGiftPromiseScene />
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
