/**
 * Sprite SVG AshHero — symbols copiés à l'identique depuis
 * assets/ashhero-ui-frames_1.html (ne pas redessiner les personnages).
 * À monter une seule fois dans la page ; les visuels s'y réfèrent
 * via <use href="#h-idle" /> etc. (composants Hero/Boss/Icon).
 */
export function SpriteDefs() {
  return (
    <svg style={{ display: "none" }} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* HERO poses */}
      <symbol id="h-idle" viewBox="0 0 140 170">
        <ellipse cx="70" cy="50" rx="34" ry="33" fill="#2D3748" />
        <circle cx="70" cy="52" r="26" fill="#FDDCB5" />
        <path d="M45 40 Q70 22 95 40 L95 33 Q70 14 45 33 Z" fill="#2D3748" />
        <circle cx="61" cy="52" r="3.5" fill="#2D3748" />
        <circle cx="79" cy="52" r="3.5" fill="#2D3748" />
        <path d="M62 63 Q70 69 78 63" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="38" y="82" width="64" height="58" rx="18" fill="#2D3748" />
        <rect x="63" y="82" width="14" height="58" rx="6" fill="#68D391" opacity=".7" />
        <rect x="29" y="88" width="14" height="42" rx="7" fill="#2D3748" />
        <rect x="97" y="88" width="14" height="42" rx="7" fill="#2D3748" />
        <rect x="47" y="136" width="17" height="26" rx="8" fill="#1E293B" />
        <rect x="76" y="136" width="17" height="26" rx="8" fill="#1E293B" />
      </symbol>
      <symbol id="h-breathe" viewBox="0 0 140 170">
        <ellipse cx="70" cy="50" rx="34" ry="33" fill="#2D3748" />
        <circle cx="70" cy="52" r="26" fill="#FDDCB5" />
        <path d="M45 40 Q70 22 95 40 L95 33 Q70 14 45 33 Z" fill="#2D3748" />
        <path d="M56 52 Q61 56 66 52" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M74 52 Q79 56 84 52" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M64 64 Q70 68 76 64" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="38" y="82" width="64" height="58" rx="18" fill="#2D3748" />
        <rect x="63" y="82" width="14" height="58" rx="6" fill="#68D391" opacity=".7" />
        <rect x="33" y="92" width="14" height="38" rx="7" fill="#2D3748" transform="rotate(14 40 92)" />
        <rect x="93" y="92" width="14" height="38" rx="7" fill="#2D3748" transform="rotate(-14 100 92)" />
        <rect x="47" y="136" width="17" height="26" rx="8" fill="#1E293B" />
        <rect x="76" y="136" width="17" height="26" rx="8" fill="#1E293B" />
      </symbol>
      <symbol id="h-attack" viewBox="0 0 150 170">
        <g transform="rotate(6 75 90)">
          <ellipse cx="70" cy="50" rx="34" ry="33" fill="#2D3748" />
          <circle cx="70" cy="52" r="26" fill="#FDDCB5" />
          <path d="M45 40 Q70 22 95 40 L95 33 Q70 14 45 33 Z" fill="#2D3748" />
          <path d="M55 46 L67 49" stroke="#2D3748" strokeWidth="3" strokeLinecap="round" />
          <path d="M85 49 L97 45" stroke="#2D3748" strokeWidth="3" strokeLinecap="round" />
          <circle cx="62" cy="54" r="3.5" fill="#2D3748" />
          <circle cx="80" cy="54" r="3.5" fill="#2D3748" />
          <path d="M64 64 L78 64" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="38" y="82" width="64" height="58" rx="18" fill="#2D3748" />
          <rect x="63" y="82" width="14" height="58" rx="6" fill="#68D391" opacity=".7" />
          <rect x="30" y="92" width="14" height="40" rx="7" fill="#2D3748" />
          <rect x="96" y="86" width="46" height="14" rx="7" fill="#2D3748" />
          <circle cx="142" cy="93" r="7" fill="#FDDCB5" />
          <rect x="45" y="136" width="17" height="26" rx="8" fill="#1E293B" />
          <rect x="80" y="136" width="17" height="26" rx="8" fill="#1E293B" transform="rotate(10 88 149)" />
        </g>
      </symbol>
      <symbol id="h-hurt" viewBox="0 0 140 170">
        <g transform="rotate(-9 70 100)">
          <ellipse cx="70" cy="50" rx="34" ry="33" fill="#2D3748" />
          <circle cx="70" cy="52" r="26" fill="#FDDCB5" />
          <path d="M45 40 Q70 22 95 40 L95 33 Q70 14 45 33 Z" fill="#2D3748" />
          <path d="M57 48 L65 55 M65 48 L57 55" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M75 48 L83 55 M83 48 L75 55" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="70" cy="65" rx="5" ry="6" fill="#2D3748" />
          <rect x="38" y="82" width="64" height="58" rx="18" fill="#2D3748" />
          <rect x="63" y="82" width="14" height="58" rx="6" fill="#68D391" opacity=".7" />
          <rect x="26" y="86" width="14" height="40" rx="7" fill="#2D3748" transform="rotate(-22 33 86)" />
          <rect x="100" y="86" width="14" height="40" rx="7" fill="#2D3748" transform="rotate(22 107 86)" />
          <rect x="47" y="136" width="17" height="26" rx="8" fill="#1E293B" />
          <rect x="76" y="136" width="17" height="26" rx="8" fill="#1E293B" />
        </g>
      </symbol>
      <symbol id="h-victory" viewBox="0 0 140 175">
        <ellipse cx="70" cy="55" rx="34" ry="33" fill="#2D3748" />
        <circle cx="70" cy="57" r="26" fill="#FDDCB5" />
        <path d="M45 45 Q70 27 95 45 L95 38 Q70 19 45 38 Z" fill="#2D3748" />
        <path d="M55 55 Q61 50 66 55" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M74 55 Q80 50 85 55" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M60 66 Q70 76 80 66" stroke="#2D3748" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="38" y="87" width="64" height="58" rx="18" fill="#2D3748" />
        <rect x="63" y="87" width="14" height="58" rx="6" fill="#68D391" opacity=".7" />
        <rect x="24" y="46" width="14" height="46" rx="7" fill="#2D3748" transform="rotate(28 31 69)" />
        <rect x="102" y="46" width="14" height="46" rx="7" fill="#2D3748" transform="rotate(-28 109 69)" />
        <rect x="47" y="141" width="17" height="26" rx="8" fill="#1E293B" />
        <rect x="76" y="141" width="17" height="26" rx="8" fill="#1E293B" />
      </symbol>
      <symbol id="h-death" viewBox="0 0 160 120">
        <g transform="rotate(-76 80 60)" opacity=".85">
          <ellipse cx="80" cy="30" rx="30" ry="29" fill="#2D3748" />
          <circle cx="80" cy="32" r="23" fill="#FDDCB5" />
          <path d="M69 28 L76 34 M76 28 L69 34" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M85 28 L92 34 M92 28 L85 34" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M73 43 Q80 39 87 43" stroke="#2D3748" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="52" y="58" width="56" height="50" rx="16" fill="#2D3748" />
          <rect x="74" y="58" width="12" height="50" rx="5" fill="#68D391" opacity=".6" />
        </g>
      </symbol>
      {/* BOSS « L'Envie » poses */}
      <symbol id="b-idle" viewBox="0 0 170 170">
        <defs>
          <radialGradient id="gb1" cx=".5" cy=".38" r=".75">
            <stop offset="0" stopColor="#c084fc" />
            <stop offset="1" stopColor="#581c87" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="34" r="9" fill="#a855f7" opacity=".35" />
        <circle cx="122" cy="26" r="6" fill="#a855f7" opacity=".45" />
        <circle cx="140" cy="52" r="5" fill="#c084fc" opacity=".35" />
        <path
          d="M85 18 C122 18 148 50 142 92 C154 114 136 152 85 152 C34 152 16 114 28 92 C22 50 48 18 85 18 Z"
          fill="url(#gb1)"
        />
        <circle cx="42" cy="130" r="12" fill="#6b21a8" opacity=".8" />
        <circle cx="130" cy="134" r="10" fill="#6b21a8" opacity=".8" />
        <path d="M56 66 L82 76 L58 84 Z" fill="#f5e7ff" />
        <path d="M114 66 L88 76 L112 84 Z" fill="#f5e7ff" />
        <path
          d="M62 108 L72 100 L82 108 L92 100 L102 108 L108 102"
          stroke="#3b0764"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="b-attack" viewBox="0 0 200 170">
        <defs>
          <radialGradient id="gb2" cx=".55" cy=".38" r=".75">
            <stop offset="0" stopColor="#d8b4fe" />
            <stop offset="1" stopColor="#581c87" />
          </radialGradient>
        </defs>
        <g transform="rotate(-8 100 90)">
          <path
            d="M110 18 C147 18 173 50 167 92 C179 114 161 152 110 152 C59 152 41 114 53 92 C47 50 73 18 110 18 Z"
            fill="url(#gb2)"
          />
          <path d="M56 96 C34 88 20 96 6 84 C22 108 40 108 58 116 Z" fill="#7e22ce" />
          <circle cx="14" cy="92" r="8" fill="#a855f7" opacity=".7" />
          <path d="M80 62 L108 74 L82 84 Z" fill="#fff" />
          <path d="M140 62 L112 74 L138 84 Z" fill="#fff" />
          <path
            d="M84 110 L96 98 L108 110 L120 98 L132 110"
            stroke="#3b0764"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </symbol>
      <symbol id="b-hurt" viewBox="0 0 170 170">
        <defs>
          <radialGradient id="gb3" cx=".5" cy=".4" r=".75">
            <stop offset="0" stopColor="#a855f7" />
            <stop offset="1" stopColor="#4c1d95" />
          </radialGradient>
        </defs>
        <g transform="scale(1 .88) translate(0 22)">
          <path
            d="M85 18 C122 18 148 50 142 92 C154 114 136 152 85 152 C34 152 16 114 28 92 C22 50 48 18 85 18 Z"
            fill="url(#gb3)"
          />
          <path d="M56 64 L68 74 M68 64 L56 74" stroke="#f5e7ff" strokeWidth="5" strokeLinecap="round" />
          <path d="M102 64 L114 74 M114 64 L102 74" stroke="#f5e7ff" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="85" cy="104" rx="12" ry="14" fill="#3b0764" />
        </g>
        <circle cx="30" cy="40" r="7" fill="#c084fc" opacity=".5" />
        <circle cx="146" cy="34" r="6" fill="#c084fc" opacity=".5" />
      </symbol>
      {/* Icônes */}
      <symbol id="ic-lungs" viewBox="0 0 24 24">
        <path
          d="M12 3v7M12 10c-1.5 0-2 1-3.5 1M12 10c1.5 0 2 1 3.5 1"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M8.5 9C5.5 10 4 13 4 17c0 2.5 1 3.5 2.6 3.5S9.5 19.5 9.5 17v-6.5C9.5 9.6 9.2 8.8 8.5 9Z" fill="currentColor" />
        <path d="M15.5 9c3 1 4.5 4 4.5 8 0 2.5-1 3.5-2.6 3.5S14.5 19.5 14.5 17v-6.5c0-.9.3-1.7 1-1.5Z" fill="currentColor" />
      </symbol>
      <symbol id="ic-drop" viewBox="0 0 24 24">
        <path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5Z" fill="currentColor" />
      </symbol>
      <symbol id="ic-pad" viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="11" rx="5.5" fill="currentColor" />
        <rect x="6" y="10.5" width="6" height="2.4" rx="1.2" fill="#08000f" opacity=".55" />
        <rect x="7.8" y="8.7" width="2.4" height="6" rx="1.2" fill="#08000f" opacity=".55" />
        <circle cx="16.2" cy="11" r="1.4" fill="#08000f" opacity=".55" />
        <circle cx="19" cy="13.5" r="1.4" fill="#08000f" opacity=".55" />
      </symbol>
      <symbol id="ic-bolt" viewBox="0 0 24 24">
        <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" fill="currentColor" />
      </symbol>
      <symbol id="ic-lock" viewBox="0 0 24 24">
        <rect x="5" y="10" width="14" height="10" rx="3" fill="currentColor" />
        <path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="currentColor" strokeWidth="2.4" fill="none" />
      </symbol>
      <symbol id="ic-shield" viewBox="0 0 24 24">
        <path d="M12 2 4 5.5V11c0 5.5 3.5 9.5 8 11 4.5-1.5 8-5.5 8-11V5.5L12 2Z" fill="currentColor" />
      </symbol>
      <symbol id="ic-home" viewBox="0 0 24 24">
        <path d="M4 11 12 4l8 7v8a1.5 1.5 0 0 1-1.5 1.5H14v-6h-4v6H5.5A1.5 1.5 0 0 1 4 19v-8Z" fill="currentColor" />
      </symbol>
      <symbol id="ic-swords" viewBox="0 0 24 24">
        <path d="M4 4l11 11M20 4 9 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M13.5 16.5 16 19M7.5 16.5 5 19M15 15l3 3M9 15l-3 3"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="ic-user" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4.2" fill="currentColor" />
        <path d="M4 20.5c1.4-4 4.4-6 8-6s6.6 2 8 6" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      </symbol>
      <symbol id="ic-coin" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" fill="currentColor" />
        <circle cx="12" cy="12" r="5.5" fill="none" stroke="#b45309" strokeWidth="1.8" />
      </symbol>
      <symbol id="ic-crown" viewBox="0 0 24 24">
        <path d="M3 8l4.5 3.5L12 5l4.5 6.5L21 8l-1.8 10H4.8L3 8Z" fill="currentColor" />
      </symbol>
      <symbol id="ic-gem" viewBox="0 0 24 24">
        <path d="M7 3h10l4 6-9 12L3 9l4-6Z" fill="currentColor" />
        <path d="M3 9h18M12 21 8.5 9M12 21 15.5 9" stroke="rgba(0,0,0,.25)" strokeWidth="1.4" />
      </symbol>
    </svg>
  );
}
