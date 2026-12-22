export function WorldTradeMap({
  exportLegend,
  importLegend,
}: {
  exportLegend: string;
  importLegend: string;
}) {
  return (
    <div>
      <svg
        viewBox="0 0 800 420"
        className="w-full h-auto"
        fill="none"
        role="img"
        aria-label="Dotted world map highlighting Vietnam as OceanTrade's import and export trading hub"
      >
        <defs>
          <radialGradient id="vnGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38A6B5" stopOpacity="0.75" />
            <stop offset="45%" stopColor="#38A6B5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38A6B5" stopOpacity="0" />
          </radialGradient>
          <filter id="aquaBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g stroke="#1E4763" strokeWidth="0.6" strokeOpacity="0.45">
          <line x1="20" y1="105" x2="780" y2="105" strokeDasharray="2 6" />
          <line x1="20" y1="210" x2="780" y2="210" strokeDasharray="2 6" />
          <line x1="20" y1="315" x2="780" y2="315" strokeDasharray="2 6" />
          <line x1="200" y1="25" x2="200" y2="395" strokeDasharray="2 6" />
          <line x1="400" y1="25" x2="400" y2="395" strokeDasharray="2 6" />
          <line x1="600" y1="25" x2="600" y2="395" strokeDasharray="2 6" />
        </g>

        <g fill="#255473">
          {/* North America */}
          <circle cx="88" cy="82" r="2.2" /><circle cx="102" cy="78" r="2.2" /><circle cx="116" cy="76" r="2.2" /><circle cx="130" cy="78" r="2.2" /><circle cx="144" cy="82" r="2.2" /><circle cx="158" cy="86" r="2.2" /><circle cx="172" cy="90" r="2.2" /><circle cx="186" cy="84" r="2.2" />
          <circle cx="96" cy="96" r="2.2" /><circle cx="110" cy="94" r="2.2" /><circle cx="124" cy="94" r="2.2" /><circle cx="138" cy="96" r="2.2" /><circle cx="152" cy="98" r="2.2" /><circle cx="166" cy="100" r="2.2" /><circle cx="180" cy="102" r="2.2" /><circle cx="194" cy="98" r="2.2" />
          <circle cx="104" cy="110" r="2.2" /><circle cx="118" cy="110" r="2.2" /><circle cx="132" cy="110" r="2.2" /><circle cx="146" cy="112" r="2.2" /><circle cx="160" cy="114" r="2.2" /><circle cx="174" cy="116" r="2.2" /><circle cx="188" cy="114" r="2.2" />
          <circle cx="112" cy="124" r="2.2" /><circle cx="126" cy="124" r="2.2" /><circle cx="140" cy="126" r="2.2" /><circle cx="154" cy="128" r="2.2" /><circle cx="168" cy="130" r="2.2" /><circle cx="182" cy="128" r="2.2" />
          <circle cx="120" cy="138" r="2.2" /><circle cx="134" cy="140" r="2.2" /><circle cx="148" cy="142" r="2.2" /><circle cx="162" cy="144" r="2.2" /><circle cx="174" cy="142" r="2.2" />
          <circle cx="128" cy="152" r="2.2" /><circle cx="142" cy="154" r="2.2" /><circle cx="156" cy="156" r="2.2" />
          <circle cx="138" cy="166" r="2.2" /><circle cx="150" cy="170" r="2.2" /><circle cx="160" cy="178" r="2.2" />
          {/* Greenland */}
          <circle cx="222" cy="54" r="2.1" /><circle cx="236" cy="50" r="2.1" /><circle cx="248" cy="56" r="2.1" /><circle cx="234" cy="64" r="2.1" /><circle cx="246" cy="68" r="2.1" />
          {/* South America */}
          <circle cx="178" cy="202" r="2.2" /><circle cx="192" cy="204" r="2.2" /><circle cx="206" cy="208" r="2.2" />
          <circle cx="182" cy="216" r="2.2" /><circle cx="196" cy="218" r="2.2" /><circle cx="210" cy="222" r="2.2" /><circle cx="224" cy="228" r="2.2" />
          <circle cx="186" cy="230" r="2.2" /><circle cx="200" cy="232" r="2.2" /><circle cx="214" cy="236" r="2.2" /><circle cx="228" cy="242" r="2.2" />
          <circle cx="192" cy="244" r="2.2" /><circle cx="206" cy="248" r="2.2" /><circle cx="220" cy="252" r="2.2" />
          <circle cx="196" cy="258" r="2.2" /><circle cx="210" cy="262" r="2.2" /><circle cx="222" cy="266" r="2.2" />
          <circle cx="196" cy="274" r="2.2" /><circle cx="208" cy="278" r="2.2" />
          <circle cx="194" cy="290" r="2.2" /><circle cx="204" cy="294" r="2.2" />
          <circle cx="190" cy="306" r="2.2" /><circle cx="198" cy="312" r="2.2" /><circle cx="188" cy="322" r="2.2" />
          {/* Europe */}
          <circle cx="352" cy="82" r="2.2" /><circle cx="366" cy="78" r="2.2" /><circle cx="380" cy="76" r="2.2" /><circle cx="394" cy="78" r="2.2" /><circle cx="408" cy="82" r="2.2" />
          <circle cx="346" cy="96" r="2.2" /><circle cx="360" cy="94" r="2.2" /><circle cx="374" cy="94" r="2.2" /><circle cx="388" cy="96" r="2.2" /><circle cx="402" cy="98" r="2.2" /><circle cx="416" cy="96" r="2.2" />
          <circle cx="344" cy="110" r="2.2" /><circle cx="358" cy="110" r="2.2" /><circle cx="372" cy="110" r="2.2" /><circle cx="386" cy="112" r="2.2" /><circle cx="400" cy="112" r="2.2" /><circle cx="414" cy="110" r="2.2" />
          <circle cx="352" cy="124" r="2.2" /><circle cx="366" cy="126" r="2.2" /><circle cx="380" cy="126" r="2.2" /><circle cx="394" cy="126" r="2.2" /><circle cx="408" cy="124" r="2.2" />
          <circle cx="360" cy="138" r="2.2" /><circle cx="374" cy="140" r="2.2" /><circle cx="388" cy="140" r="2.2" /><circle cx="402" cy="138" r="2.2" />
          {/* Africa */}
          <circle cx="356" cy="162" r="2.2" /><circle cx="370" cy="160" r="2.2" /><circle cx="384" cy="162" r="2.2" /><circle cx="398" cy="164" r="2.2" /><circle cx="412" cy="168" r="2.2" />
          <circle cx="350" cy="176" r="2.2" /><circle cx="364" cy="176" r="2.2" /><circle cx="378" cy="176" r="2.2" /><circle cx="392" cy="178" r="2.2" /><circle cx="406" cy="182" r="2.2" /><circle cx="420" cy="186" r="2.2" />
          <circle cx="354" cy="190" r="2.2" /><circle cx="368" cy="192" r="2.2" /><circle cx="382" cy="194" r="2.2" /><circle cx="396" cy="196" r="2.2" /><circle cx="410" cy="200" r="2.2" /><circle cx="424" cy="204" r="2.2" />
          <circle cx="366" cy="206" r="2.2" /><circle cx="380" cy="208" r="2.2" /><circle cx="394" cy="210" r="2.2" /><circle cx="408" cy="214" r="2.2" /><circle cx="420" cy="218" r="2.2" />
          <circle cx="382" cy="222" r="2.2" /><circle cx="396" cy="224" r="2.2" /><circle cx="410" cy="228" r="2.2" />
          <circle cx="384" cy="238" r="2.2" /><circle cx="398" cy="240" r="2.2" /><circle cx="410" cy="244" r="2.2" />
          <circle cx="388" cy="254" r="2.2" /><circle cx="400" cy="256" r="2.2" />
          <circle cx="392" cy="270" r="2.2" /><circle cx="402" cy="272" r="2.2" /><circle cx="396" cy="284" r="2.2" />
          {/* Middle East & Asia */}
          <circle cx="432" cy="156" r="2.2" /><circle cx="446" cy="160" r="2.2" /><circle cx="460" cy="164" r="2.2" />
          <circle cx="436" cy="172" r="2.2" /><circle cx="450" cy="174" r="2.2" />
          <circle cx="434" cy="94" r="2.2" /><circle cx="448" cy="88" r="2.2" /><circle cx="462" cy="86" r="2.2" /><circle cx="476" cy="86" r="2.2" /><circle cx="490" cy="88" r="2.2" /><circle cx="504" cy="90" r="2.2" /><circle cx="518" cy="92" r="2.2" /><circle cx="532" cy="96" r="2.2" /><circle cx="546" cy="98" r="2.2" /><circle cx="560" cy="100" r="2.2" /><circle cx="574" cy="102" r="2.2" />
          <circle cx="440" cy="110" r="2.2" /><circle cx="454" cy="106" r="2.2" /><circle cx="468" cy="104" r="2.2" /><circle cx="482" cy="104" r="2.2" /><circle cx="496" cy="106" r="2.2" /><circle cx="510" cy="108" r="2.2" /><circle cx="524" cy="110" r="2.2" /><circle cx="538" cy="112" r="2.2" /><circle cx="552" cy="114" r="2.2" /><circle cx="566" cy="116" r="2.2" /><circle cx="580" cy="118" r="2.2" />
          <circle cx="452" cy="124" r="2.2" /><circle cx="466" cy="122" r="2.2" /><circle cx="480" cy="122" r="2.2" /><circle cx="494" cy="124" r="2.2" /><circle cx="508" cy="126" r="2.2" /><circle cx="522" cy="128" r="2.2" /><circle cx="536" cy="130" r="2.2" /><circle cx="550" cy="132" r="2.2" /><circle cx="564" cy="134" r="2.2" /><circle cx="578" cy="136" r="2.2" /><circle cx="592" cy="138" r="2.2" />
          <circle cx="468" cy="140" r="2.2" /><circle cx="482" cy="140" r="2.2" /><circle cx="496" cy="142" r="2.2" /><circle cx="510" cy="144" r="2.2" /><circle cx="524" cy="146" r="2.2" /><circle cx="538" cy="148" r="2.2" /><circle cx="552" cy="150" r="2.2" /><circle cx="566" cy="152" r="2.2" /><circle cx="580" cy="154" r="2.2" />
          <circle cx="484" cy="156" r="2.2" /><circle cx="498" cy="158" r="2.2" /><circle cx="512" cy="160" r="2.2" /><circle cx="526" cy="162" r="2.2" /><circle cx="540" cy="164" r="2.2" /><circle cx="554" cy="166" r="2.2" /><circle cx="568" cy="168" r="2.2" />
          <circle cx="496" cy="174" r="2.2" /><circle cx="510" cy="176" r="2.2" /><circle cx="524" cy="178" r="2.2" /><circle cx="538" cy="180" r="2.2" /><circle cx="552" cy="182" r="2.2" />
          <circle cx="504" cy="190" r="2.2" /><circle cx="544" cy="196" r="2.2" /><circle cx="558" cy="204" r="2.2" /><circle cx="572" cy="214" r="2.2" /><circle cx="586" cy="222" r="2.2" /><circle cx="566" cy="228" r="2.2" /><circle cx="580" cy="234" r="2.2" />
          {/* Japan / East Asia */}
          <circle cx="606" cy="128" r="2.2" /><circle cx="614" cy="140" r="2.2" /><circle cx="608" cy="152" r="2.2" />
          {/* Oceania */}
          <circle cx="604" cy="268" r="2.2" /><circle cx="618" cy="264" r="2.2" /><circle cx="632" cy="266" r="2.2" /><circle cx="646" cy="272" r="2.2" />
          <circle cx="602" cy="282" r="2.2" /><circle cx="616" cy="282" r="2.2" /><circle cx="630" cy="284" r="2.2" /><circle cx="644" cy="288" r="2.2" /><circle cx="658" cy="292" r="2.2" />
          <circle cx="614" cy="298" r="2.2" /><circle cx="628" cy="300" r="2.2" /><circle cx="642" cy="304" r="2.2" />
          <circle cx="678" cy="316" r="2.1" /><circle cx="686" cy="306" r="2.1" />
        </g>

        <g stroke="#1E4763" strokeWidth="1" strokeOpacity="0.7">
          <path d="M556 192 Q 465 102, 378 112" />
          <path d="M556 192 Q 596 146, 610 140" />
          <path d="M556 192 Q 618 228, 632 282" />
          <path d="M556 192 Q 350 42, 152 130" />
          <path d="M556 192 Q 486 172, 446 168" />
          <path d="M556 192 Q 382 295, 206 248" />
        </g>

        <g stroke="#38A6B5" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="8 16" filter="url(#aquaBlur)">
          <path className="trade-line-out" d="M556 192 Q 465 102, 378 112" />
          <path className="trade-line-out" d="M556 192 Q 596 146, 610 140" />
          <path className="trade-line-out" d="M556 192 Q 618 228, 632 282" />
          <path className="trade-line-out" d="M556 192 Q 350 42, 152 130" />
        </g>

        <g stroke="#EAF4F6" strokeWidth="1.35" strokeOpacity="0.85" strokeLinecap="round" strokeDasharray="5 19">
          <path className="trade-line-in" d="M556 192 Q 486 172, 446 168" />
          <path className="trade-line-in" d="M556 192 Q 382 295, 206 248" />
          <path className="trade-line-in" d="M556 192 Q 465 102, 378 112" />
          <path className="trade-line-in" d="M556 192 Q 618 228, 632 282" />
        </g>

        <g>
          <circle cx="378" cy="112" r="4" fill="#38A6B5" /><circle cx="378" cy="112" r="8" stroke="#38A6B5" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="610" cy="140" r="4" fill="#38A6B5" /><circle cx="610" cy="140" r="8" stroke="#38A6B5" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="632" cy="282" r="4" fill="#38A6B5" /><circle cx="632" cy="282" r="8" stroke="#38A6B5" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="152" cy="130" r="4" fill="#38A6B5" /><circle cx="152" cy="130" r="8" stroke="#38A6B5" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="446" cy="168" r="3.5" fill="#EAF4F6" /><circle cx="446" cy="168" r="7" stroke="#EAF4F6" strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="206" cy="248" r="3.5" fill="#EAF4F6" /><circle cx="206" cy="248" r="7" stroke="#EAF4F6" strokeOpacity="0.3" strokeWidth="1" />
        </g>

        <circle cx="556" cy="192" r="42" fill="url(#vnGlow)" />
        <circle cx="556" cy="192" r="14" stroke="#38A6B5" strokeWidth="1.2" strokeOpacity="0.7">
          <animate attributeName="r" values="8;26;8" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.85;0;0.85" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="556" cy="192" r="20" stroke="#EAF4F6" strokeWidth="0.9" strokeOpacity="0.45">
          <animate attributeName="r" values="10;34;10" dur="3.2s" begin="0.8s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.55;0;0.55" dur="3.2s" begin="0.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="556" cy="192" r="6.5" fill="#38A6B5" filter="url(#aquaBlur)" />
        <circle cx="556" cy="192" r="3" fill="#FFFFFF" />
        <text
          x="574"
          y="196"
          fill="#FFFFFF"
          fontFamily="DM Sans, sans-serif"
          fontSize="11"
          fontWeight="500"
          letterSpacing="1.6"
        >
          VIETNAM
        </text>
      </svg>

      <div className="mt-gutter-sm flex flex-wrap items-center justify-end gap-gutter-lg text-label-sm font-label uppercase text-text-light-muted">
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-0.5 bg-accent-aqua inline-block" />
          <span>{exportLegend}</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-0.5 bg-ice-blue inline-block" />
          <span>{importLegend}</span>
        </span>
      </div>
    </div>
  );
}
