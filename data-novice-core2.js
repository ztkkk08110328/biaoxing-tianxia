window.PLATFORM_DATA = window.PLATFORM_DATA || {};
window.PLATFORM_DATA.noviceTrackItems = window.PLATFORM_DATA.noviceTrackItems || {};
window.PLATFORM_DATA.artifactVisuals = window.PLATFORM_DATA.artifactVisuals || {};

/* ==================== 自然科普降級 SVG 視覺資產 ==================== */
Object.assign(window.PLATFORM_DATA.artifactVisuals, {
  butterfly: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#FFF7ED" rx="8"/>
    <path d="M58 54 C38 22, 16 28, 22 52 C26 66, 44 64, 58 60 Z" fill="#EA580C" stroke="#1E242B" stroke-width="2"/>
    <path d="M62 54 C82 22, 104 28, 98 52 C94 66, 76 64, 62 60 Z" fill="#EA580C" stroke="#1E242B" stroke-width="2"/>
    <path d="M58 62 C38 66, 26 84, 38 92 C48 96, 56 80, 58 68 Z" fill="#F59E0B" stroke="#1E242B" stroke-width="2"/>
    <path d="M62 62 C82 66, 94 84, 82 92 C72 96, 64 80, 62 68 Z" fill="#F59E0B" stroke="#1E242B" stroke-width="2"/>
    <circle cx="34" cy="44" r="4" fill="#FFFFFF"/>
    <circle cx="86" cy="44" r="4" fill="#FFFFFF"/>
    <rect x="57" y="40" width="6" height="36" rx="3" fill="#1E242B"/>
    <path d="M58 40 Q50 26 44 26 M62 40 Q70 26 76 26" stroke="#1E242B" stroke-width="2" fill="none"/>
    <text x="60" y="110" font-size="11" text-anchor="middle" fill="#9A3412" font-weight="bold">完全變態・蝴蝶</text>
  </svg>`,
  formosan_bear: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#F0FDF4" rx="8"/>
    <circle cx="38" cy="34" r="10" fill="#1E242B"/>
    <circle cx="82" cy="34" r="10" fill="#1E242B"/>
    <circle cx="60" cy="56" r="28" fill="#1E242B"/>
    <ellipse cx="60" cy="64" rx="12" ry="9" fill="#D6D3D1"/>
    <circle cx="50" cy="50" r="3" fill="#FFFFFF"/>
    <circle cx="70" cy="50" r="3" fill="#FFFFFF"/>
    <ellipse cx="60" cy="61" rx="4" ry="3" fill="#1E242B"/>
    <path d="M40 82 L80 82 L86 98 L34 98 Z" fill="#1E242B"/>
    <path d="M46 84 L60 95 L74 84" stroke="#FFFFFF" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="60" y="112" font-size="11" text-anchor="middle" fill="#14532D" font-weight="bold">台灣黑熊・白V紋</text>
  </svg>`,
  treefrog: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#ECFDF5" rx="8"/>
    <ellipse cx="60" cy="84" rx="40" ry="12" fill="#86EFAC" stroke="#15803D" stroke-width="1.5"/>
    <ellipse cx="60" cy="62" rx="22" ry="16" fill="#22C55E" stroke="#14532D" stroke-width="2"/>
    <circle cx="46" cy="46" r="7" fill="#FEF08A" stroke="#14532D" stroke-width="1.8"/>
    <circle cx="74" cy="46" r="7" fill="#FEF08A" stroke="#14532D" stroke-width="1.8"/>
    <circle cx="46" cy="46" r="3" fill="#1E242B"/>
    <circle cx="74" cy="46" r="3" fill="#1E242B"/>
    <path d="M42 74 Q32 82 38 86 M78 74 Q88 82 82 86" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
    <text x="60" y="110" font-size="11" text-anchor="middle" fill="#14532D" font-weight="bold">台灣樹蛙・兩生類</text>
  </svg>`,
  yushan: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#EFF6FF" rx="8"/>
    <polygon points="14,90 46,36 78,90" fill="#64748B"/>
    <polygon points="44,90 76,26 108,90" fill="#334155"/>
    <polygon points="76,26 65,45 76,41 87,45" fill="#F8FAFC"/>
    <polygon points="28,90 36,72 44,90" fill="#15803D"/>
    <polygon points="84,90 92,70 100,90" fill="#166534"/>
    <text x="60" y="110" font-size="11" text-anchor="middle" fill="#1E3A8A" font-weight="bold">玉山主峰・垂直分層</text>
  </svg>`
});

/* ==================== 必修四：故宮統計館 (C01–C10) ==================== */
window.PLATFORM_DATA.noviceTrackItems.chart = [
  {
    roundId: "C01",
    trackId: "chart",
    scaffoldType: "chart",
    category: "帳",
    name: "精選典藏展品數對比",
    subtitle: "直條圖判讀",
    chartTitle: "故宮四大類精選展品件數統計圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">故宮四大類精選展品數量（單位：件）</text>
      <line x1="76" y1="38" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">件數（件）</text>
      <line x1="76" y1="148" x2="430" y2="148" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="153" font-size="13" fill="#1E242B" text-anchor="end">25</text>
      <line x1="76" y1="112" x2="430" y2="112" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="117" font-size="13" fill="#1E242B" text-anchor="end">50</text>
      <line x1="76" y1="76" x2="430" y2="76" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="81" font-size="13" fill="#1E242B" text-anchor="end">75</text>
      <line x1="76" y1="40" x2="430" y2="40" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="45" font-size="13" fill="#1E242B" text-anchor="end">100</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <rect x="104" y="119" width="48" height="65" fill="#B45309"/><text x="128" y="112" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">45</text>
      <text x="128" y="208" font-size="14" fill="#1E242B" text-anchor="middle">青銅器</text>
      <rect x="192" y="98" width="48" height="86" fill="#047857"/><text x="216" y="91" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">60</text>
      <text x="216" y="208" font-size="14" fill="#1E242B" text-anchor="middle">玉器</text>
      <rect x="280" y="62" width="48" height="122" fill="#1D5B79"/><text x="304" y="55" font-size="14" font-weight="bold" fill="#1D5B79" text-anchor="middle">85</text>
      <text x="304" y="208" font-size="14" fill="#1E242B" text-anchor="middle">瓷器</text>
      <rect x="368" y="112" width="48" height="72" fill="#9E2A2B"/><text x="392" y="105" font-size="14" font-weight="bold" fill="#9E2A2B" text-anchor="middle">50</text>
      <text x="392" y="208" font-size="14" fill="#1E242B" text-anchor="middle">書畫</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸單位為展品件數（件）", "縱軸單位為文物年代（年）"], correct: "縱軸單位為展品件數（件）" },
      { dimName: "② 極值／趨勢判讀", options: ["瓷器展出件數最多（85件）", "玉器展出件數最多（60件）"], correct: "瓷器展出件數最多（85件）" },
      { dimName: "③ 數據加減／比較", options: ["瓷器比青銅器多出40件", "瓷器比青銅器多出130件"], correct: "瓷器比青銅器多出40件" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "統計圖縱軸代表展品件數（件），" },
      { dimIndex: 1, text: "四類之中以瓷器數量最多達 85 件，" },
      { dimIndex: 2, text: "比青銅器的 45 件多出 40 件。" }
    ]
  },
  {
    roundId: "C02",
    trackId: "chart",
    scaffoldType: "chart",
    category: "數",
    name: "特展歷年參觀人次",
    subtitle: "折線趨勢圖",
    chartTitle: "故宮特展五年參觀人次變化趨勢圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">2020–2024 年故宮特展參觀人次（萬人）</text>
      <line x1="76" y1="38" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">人次（萬人）</text>
      <line x1="76" y1="148" x2="430" y2="148" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="153" font-size="13" fill="#1E242B" text-anchor="end">25</text>
      <line x1="76" y1="112" x2="430" y2="112" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="117" font-size="13" fill="#1E242B" text-anchor="end">50</text>
      <line x1="76" y1="76" x2="430" y2="76" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="81" font-size="13" fill="#1E242B" text-anchor="end">75</text>
      <line x1="76" y1="40" x2="430" y2="40" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="45" font-size="13" fill="#1E242B" text-anchor="end">100</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <polyline points="114,124 186,129 258,105 330,77 402,60" fill="none" stroke="#1D5B79" stroke-width="3"/>
      <circle cx="114" cy="124" r="5" fill="#1D5B79"/><text x="114" y="113" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">42</text>
      <circle cx="186" cy="129" r="5" fill="#9E2A2B"/><text x="186" y="150" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">38</text>
      <circle cx="258" cy="105" r="5" fill="#1D5B79"/><text x="258" y="94" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">55</text>
      <circle cx="330" cy="77" r="5" fill="#1D5B79"/><text x="330" y="66" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">74</text>
      <circle cx="402" cy="60" r="5" fill="#1D5B79"/><text x="402" y="49" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">86</text>
      <text x="114" y="208" font-size="13" fill="#1E242B" text-anchor="middle">2020</text>
      <text x="186" y="208" font-size="13" fill="#1E242B" text-anchor="middle">2021</text>
      <text x="258" y="208" font-size="13" fill="#1E242B" text-anchor="middle">2022</text>
      <text x="330" y="208" font-size="13" fill="#1E242B" text-anchor="middle">2023</text>
      <text x="402" y="208" font-size="13" fill="#1E242B" text-anchor="middle">2024</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸為參觀人次（萬人），橫軸為年份", "縱軸為門票價格（元），橫軸為展間"], correct: "縱軸為參觀人次（萬人），橫軸為年份" },
      { dimName: "② 極值／趨勢判讀", options: ["2021年最低後，連續三年穩定上升", "2020至2024年人數每年持續下跌"], correct: "2021年最低後，連續三年穩定上升" },
      { dimName: "③ 數據加減／比較", options: ["2024年比最低的2021年增加48萬人", "2024年比最低的2021年增加31萬人"], correct: "2024年比最低的2021年增加48萬人" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "折線圖縱軸以萬人為單位，" },
      { dimIndex: 1, text: "2021 年降至最低 38 萬後逐年回升，" },
      { dimIndex: 2, text: "到 2024 年的 86 萬人，共增加了 48 萬人次。" }
    ]
  },
  {
    roundId: "C03",
    trackId: "chart",
    scaffoldType: "chart",
    category: "帳",
    name: "北宋名窯展品統計",
    subtitle: "橫條圖判讀",
    chartTitle: "北宋五大名窯展櫃件數橫條圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">北宋五大名窯陳列件數統計（單位：件）</text>
      <line x1="92" y1="36" x2="92" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="92" y1="184" x2="432" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="172" y1="36" x2="172" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="172" y="204" font-size="13" fill="#1E242B" text-anchor="middle">10</text>
      <line x1="252" y1="36" x2="252" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="252" y="204" font-size="13" fill="#1E242B" text-anchor="middle">20</text>
      <line x1="332" y1="36" x2="332" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="332" y="204" font-size="13" fill="#1E242B" text-anchor="middle">30</text>
      <line x1="412" y1="36" x2="412" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="412" y="204" font-size="13" fill="#1E242B" text-anchor="middle">40</text>
      <text x="92" y="204" font-size="13" fill="#1E242B" text-anchor="middle">0</text>
      <text x="262" y="223" font-size="13" fill="#1E242B" text-anchor="middle">展櫃件數（件）</text>
      <text x="82" y="57" font-size="14" fill="#1E242B" text-anchor="end">汝窯</text><rect x="92" y="42" width="168" height="20" fill="#1D5B79"/><text x="268" y="57" font-size="13" font-weight="bold" fill="#1D5B79">21</text>
      <text x="82" y="86" font-size="14" fill="#1E242B" text-anchor="end">官窯</text><rect x="92" y="71" width="144" height="20" fill="#1D5B79"/><text x="244" y="86" font-size="13" font-weight="bold" fill="#1D5B79">18</text>
      <text x="82" y="115" font-size="14" fill="#1E242B" text-anchor="end">哥窯</text><rect x="92" y="100" width="192" height="20" fill="#1D5B79"/><text x="292" y="115" font-size="13" font-weight="bold" fill="#1D5B79">24</text>
      <text x="82" y="144" font-size="14" fill="#1E242B" text-anchor="end">定窯</text><rect x="92" y="129" width="280" height="20" fill="#047857"/><text x="380" y="144" font-size="13" font-weight="bold" fill="#047857">35</text>
      <text x="82" y="173" font-size="14" fill="#1E242B" text-anchor="end">鈞窯</text><rect x="92" y="158" width="128" height="20" fill="#9E2A2B"/><text x="228" y="173" font-size="13" font-weight="bold" fill="#9E2A2B">16</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["橫軸數值代表各窯口展櫃件數（件）", "橫軸數值代表燒窯所需溫度（℃）"], correct: "橫軸數值代表各窯口展櫃件數（件）" },
      { dimName: "② 極值／趨勢判讀", options: ["定窯最多（35件），鈞窯最少（16件）", "汝窯最多（21件），哥窯最少（24件）"], correct: "定窯最多（35件），鈞窯最少（16件）" },
      { dimName: "③ 數據加減／比較", options: ["定窯與汝窯兩者合計共有56件", "定窯與汝窯兩者合計共有14件"], correct: "定窯與汝窯兩者合計共有56件" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "橫條圖橫軸顯示名窯展櫃件數，" },
      { dimIndex: 1, text: "其中定窯 35 件居首、鈞窯 16 件最少，" },
      { dimIndex: 2, text: "若將定窯 35 件與汝窯 21 件相加共得 56 件。" }
    ]
  },
  {
    roundId: "C04",
    trackId: "chart",
    scaffoldType: "chart",
    category: "數",
    name: "青銅器銘文字數對比",
    subtitle: "直條圖判讀",
    chartTitle: "故宮四件代表青銅器銘文字數統計",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">故宮四件青銅禮器銘文字數比較（字）</text>
      <line x1="76" y1="38" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">字數（字）</text>
      <line x1="76" y1="150" x2="430" y2="150" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="155" font-size="13" fill="#1E242B" text-anchor="end">125</text>
      <line x1="76" y1="116" x2="430" y2="116" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="121" font-size="13" fill="#1E242B" text-anchor="end">250</text>
      <line x1="76" y1="82" x2="430" y2="82" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="87" font-size="13" fill="#1E242B" text-anchor="end">375</text>
      <line x1="76" y1="48" x2="430" y2="48" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="53" font-size="13" fill="#1E242B" text-anchor="end">500</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <rect x="104" y="180" width="48" height="4" fill="#9E2A2B"/><text x="128" y="172" font-size="14" font-weight="bold" fill="#9E2A2B" text-anchor="middle">3</text>
      <text x="128" y="208" font-size="14" fill="#1E242B" text-anchor="middle">祖丁鼎</text>
      <rect x="192" y="151" width="48" height="33" fill="#B45309"/><text x="216" y="143" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">123</text>
      <text x="216" y="208" font-size="14" fill="#1E242B" text-anchor="middle">宗周鐘</text>
      <rect x="280" y="89" width="48" height="95" fill="#1D5B79"/><text x="304" y="81" font-size="14" font-weight="bold" fill="#1D5B79" text-anchor="middle">350</text>
      <text x="304" y="208" font-size="14" fill="#1E242B" text-anchor="middle">散氏盤</text>
      <rect x="368" y="48" width="48" height="136" fill="#047857"/><text x="392" y="40" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">500</text>
      <text x="392" y="208" font-size="14" fill="#1E242B" text-anchor="middle">毛公鼎</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸測量每件器物的銘文字數（字）", "縱軸測量每件器物的實際重量（公斤）"], correct: "縱軸測量每件器物的銘文字數（字）" },
      { dimName: "② 極值／趨勢判讀", options: ["祖丁鼎最少（3字），毛公鼎最多（500字）", "宗周鐘最少（123字），散氏盤最多（350字）"], correct: "祖丁鼎最少（3字），毛公鼎最多（500字）" },
      { dimName: "③ 數據加減／比較", options: ["毛公鼎比散氏盤多出150字銘文", "毛公鼎比散氏盤多出850字銘文"], correct: "毛公鼎比散氏盤多出150字銘文" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "本圖縱軸紀錄青銅器銘文字數，" },
      { dimIndex: 1, text: "祖丁鼎僅 3 字最少而毛公鼎 500 字最多，" },
      { dimIndex: 2, text: "毛公鼎比 350 字的散氏盤多出了 150 字。" }
    ]
  },
  {
    roundId: "C05",
    trackId: "chart",
    scaffoldType: "chart",
    category: "帳",
    name: "各朝代書畫捲軸分組",
    subtitle: "分組長條圖",
    chartTitle: "特展各朝代立軸與手卷展出件數",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="195" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">書畫特展各朝代形制件數（件）</text>
      <rect x="330" y="12" width="14" height="14" fill="#1D5B79"/><text x="348" y="24" font-size="13" fill="#1E242B">立軸</text>
      <rect x="392" y="12" width="14" height="14" fill="#9E2A2B"/><text x="410" y="24" font-size="13" fill="#1E242B">手卷</text>
      <line x1="76" y1="42" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="114" font-size="13" fill="#1E242B" transform="rotate(-90 20,114)" text-anchor="middle">件數（件）</text>
      <line x1="76" y1="152" x2="430" y2="152" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="157" font-size="13" fill="#1E242B" text-anchor="end">10</text>
      <line x1="76" y1="120" x2="430" y2="120" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="125" font-size="13" fill="#1E242B" text-anchor="end">20</text>
      <line x1="76" y1="88" x2="430" y2="88" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="93" font-size="13" fill="#1E242B" text-anchor="end">30</text>
      <line x1="76" y1="56" x2="430" y2="56" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="61" font-size="13" fill="#1E242B" text-anchor="end">40</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <rect x="108" y="146" width="32" height="38" fill="#1D5B79"/><text x="124" y="139" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">12</text>
      <rect x="146" y="126" width="32" height="58" fill="#9E2A2B"/><text x="162" y="119" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">18</text>
      <text x="143" y="208" font-size="14" fill="#1E242B" text-anchor="middle">唐宋</text>
      <rect x="224" y="94" width="32" height="90" fill="#1D5B79"/><text x="240" y="87" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">28</text>
      <rect x="262" y="139" width="32" height="45" fill="#9E2A2B"/><text x="278" y="132" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">14</text>
      <text x="259" y="208" font-size="14" fill="#1E242B" text-anchor="middle">元明</text>
      <rect x="340" y="56" width="32" height="128" fill="#1D5B79"/><text x="356" y="49" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">40</text>
      <rect x="378" y="114" width="32" height="70" fill="#9E2A2B"/><text x="394" y="107" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">22</text>
      <text x="375" y="208" font-size="14" fill="#1E242B" text-anchor="middle">清代</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["深藍為立軸、赭紅為手卷（單位：件）", "深藍為書法、赭紅為青銅（單位：軸）"], correct: "深藍為立軸、赭紅為手卷（單位：件）" },
      { dimName: "② 極值／趨勢判讀", options: ["僅唐宋時期手卷數量（18件）高於立軸（12件）", "三個朝代都是手卷數量高於立軸"], correct: "僅唐宋時期手卷數量（18件）高於立軸（12件）" },
      { dimName: "③ 數據加減／比較", options: ["清代立軸與手卷一共展出62件", "清代立軸與手卷一共展出18件"], correct: "清代立軸與手卷一共展出62件" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "分組圖以深藍標示立軸、赭紅標示手卷，" },
      { dimIndex: 1, text: "只有唐宋手卷（18件）多於立軸（12件），" },
      { dimIndex: 2, text: "清代立軸 40 件加上手卷 22 件合計共 62 件。" }
    ]
  },
  {
    roundId: "C06",
    trackId: "chart",
    scaffoldType: "chart",
    category: "數",
    name: "特展觀眾年齡層抽樣",
    subtitle: "橫條圖判讀",
    chartTitle: "暑期特展每千人抽樣年齡層分布圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">暑期文物特展千人抽樣觀眾人數（人）</text>
      <line x1="126" y1="38" x2="126" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="126" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="196" y1="38" x2="196" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="196" y="204" font-size="13" fill="#1E242B" text-anchor="middle">100</text>
      <line x1="266" y1="38" x2="266" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="266" y="204" font-size="13" fill="#1E242B" text-anchor="middle">200</text>
      <line x1="336" y1="38" x2="336" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="336" y="204" font-size="13" fill="#1E242B" text-anchor="middle">300</text>
      <line x1="406" y1="38" x2="406" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="406" y="204" font-size="13" fill="#1E242B" text-anchor="middle">400</text>
      <text x="126" y="204" font-size="13" fill="#1E242B" text-anchor="middle">0</text>
      <text x="280" y="223" font-size="13" fill="#1E242B" text-anchor="middle">抽樣人數（人）</text>
      <text x="118" y="64" font-size="13" fill="#1E242B" text-anchor="end">國中小學生</text><rect x="126" y="48" width="224" height="22" fill="#047857"/><text x="358" y="64" font-size="13" font-weight="bold" fill="#047857">320</text>
      <text x="118" y="99" font-size="13" fill="#1E242B" text-anchor="end">高中大學生</text><rect x="126" y="83" width="182" height="22" fill="#1D5B79"/><text x="316" y="99" font-size="13" font-weight="bold" fill="#1D5B79">260</text>
      <text x="118" y="134" font-size="13" fill="#1E242B" text-anchor="end">青壯上班族</text><rect x="126" y="118" width="203" height="22" fill="#B45309"/><text x="337" y="134" font-size="13" font-weight="bold" fill="#B45309">290</text>
      <text x="118" y="169" font-size="13" fill="#1E242B" text-anchor="end">樂齡銀髮族</text><rect x="126" y="153" width="91" height="22" fill="#9E2A2B"/><text x="225" y="169" font-size="13" font-weight="bold" fill="#9E2A2B">130</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["橫軸為抽樣人數（人），四組共計1000人", "橫軸為停留時間（分鐘），共計400分鐘"], correct: "橫軸為抽樣人數（人），四組共計1000人" },
      { dimName: "② 極值／趨勢判讀", options: ["國中小學生人數最多（320人）", "樂齡銀髮族人數最多（130人）"], correct: "國中小學生人數最多（320人）" },
      { dimName: "③ 數據加減／比較", options: ["國中小與高中大學學生合計共580人", "國中小與高中大學學生合計共60人"], correct: "國中小與高中大學學生合計共580人" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "橫軸顯示抽樣觀眾人數（總計千人），" },
      { dimIndex: 1, text: "暑期以國中小學生 320 人最多，" },
      { dimIndex: 2, text: "加上高中大學生 260 人，學生族群共 580 人。" }
    ]
  },
  {
    roundId: "C07",
    trackId: "chart",
    scaffoldType: "chart",
    category: "帳",
    name: "文創禮品季度銷量",
    subtitle: "雙折線趨勢圖",
    chartTitle: "兩款人氣文創品四季銷售量折線圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="148" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">文創禮品四季銷售量（組）</text>
      <line x1="258" y1="18" x2="280" y2="18" stroke="#047857" stroke-width="3"/><text x="285" y="23" font-size="13" fill="#1E242B">白菜周邊</text>
      <line x1="358" y1="18" x2="380" y2="18" stroke="#9E2A2B" stroke-width="3"/><text x="385" y="23" font-size="13" fill="#1E242B">紙膠帶</text>
      <line x1="76" y1="40" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">銷量（組）</text>
      <line x1="76" y1="148" x2="430" y2="148" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="153" font-size="13" fill="#1E242B" text-anchor="end">100</text>
      <line x1="76" y1="112" x2="430" y2="112" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="117" font-size="13" fill="#1E242B" text-anchor="end">200</text>
      <line x1="76" y1="76" x2="430" y2="76" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="81" font-size="13" fill="#1E242B" text-anchor="end">300</text>
      <line x1="76" y1="40" x2="430" y2="40" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="45" font-size="13" fill="#1E242B" text-anchor="end">400</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <polyline points="122,119 216,98 310,72 404,80" fill="none" stroke="#047857" stroke-width="3"/>
      <polyline points="122,105 216,112 310,90 404,62" fill="none" stroke="#9E2A2B" stroke-width="3"/>
      <circle cx="122" cy="119" r="5" fill="#047857"/><text x="122" y="138" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">180</text>
      <circle cx="216" cy="98" r="5" fill="#047857"/><text x="216" y="87" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">240</text>
      <circle cx="310" cy="72" r="5" fill="#047857"/><text x="310" y="61" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">310</text>
      <circle cx="404" cy="80" r="5" fill="#047857"/><text x="404" y="100" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">290</text>
      <circle cx="122" cy="105" r="5" fill="#9E2A2B"/><text x="122" y="94" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">220</text>
      <circle cx="216" cy="112" r="5" fill="#9E2A2B"/><text x="216" y="131" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">200</text>
      <circle cx="310" cy="90" r="5" fill="#9E2A2B"/><text x="310" y="110" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">260</text>
      <circle cx="404" cy="62" r="5" fill="#9E2A2B"/><text x="404" y="51" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">340</text>
      <text x="122" y="208" font-size="13" fill="#1E242B" text-anchor="middle">Q1 第一季</text>
      <text x="216" y="208" font-size="13" fill="#1E242B" text-anchor="middle">Q2 第二季</text>
      <text x="310" y="208" font-size="13" fill="#1E242B" text-anchor="middle">Q3 第三季</text>
      <text x="404" y="208" font-size="13" fill="#1E242B" text-anchor="middle">Q4 第四季</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸數值單位為銷售量（組）", "縱軸數值單位為禮品單價（元）"], correct: "縱軸數值單位為銷售量（組）" },
      { dimName: "② 極值／趨勢判讀", options: ["第四季紙膠帶銷量達全年最高（340組）", "第三季紙膠帶銷量高於白菜周邊"], correct: "第四季紙膠帶銷量達全年最高（340組）" },
      { dimName: "③ 數據加減／比較", options: ["白菜周邊Q1至Q3增加130組", "白菜周邊Q1至Q3減少130組"], correct: "白菜周邊Q1至Q3增加130組" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "雙折線圖以「組」作為縱軸銷售單位，" },
      { dimIndex: 1, text: "紙膠帶於第四季達到全年最高 340 組，" },
      { dimIndex: 2, text: "白菜周邊從 Q1 的 180 組升至 Q3，共增加 130 組。" }
    ]
  },
  {
    roundId: "C08",
    trackId: "chart",
    scaffoldType: "chart",
    category: "數",
    name: "各類古物修復工時",
    subtitle: "直條圖判讀",
    chartTitle: "不同材質文物單件平均修復工時統計",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">各材質古物單件平均修復工時（小時）</text>
      <line x1="76" y1="38" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">工時（小時）</text>
      <line x1="76" y1="148" x2="430" y2="148" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="153" font-size="13" fill="#1E242B" text-anchor="end">25</text>
      <line x1="76" y1="112" x2="430" y2="112" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="117" font-size="13" fill="#1E242B" text-anchor="end">50</text>
      <line x1="76" y1="76" x2="430" y2="76" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="81" font-size="13" fill="#1E242B" text-anchor="end">75</text>
      <line x1="76" y1="40" x2="430" y2="40" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="45" font-size="13" fill="#1E242B" text-anchor="end">100</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <rect x="104" y="119" width="48" height="65" fill="#B45309"/><text x="128" y="112" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">45</text>
      <text x="128" y="208" font-size="14" fill="#1E242B" text-anchor="middle">青銅器</text>
      <rect x="192" y="148" width="48" height="36" fill="#047857"/><text x="216" y="141" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">25</text>
      <text x="216" y="208" font-size="14" fill="#1E242B" text-anchor="middle">玉石器</text>
      <rect x="280" y="98" width="48" height="86" fill="#1D5B79"/><text x="304" y="91" font-size="14" font-weight="bold" fill="#1D5B79" text-anchor="middle">60</text>
      <text x="304" y="208" font-size="14" fill="#1E242B" text-anchor="middle">古瓷器</text>
      <rect x="368" y="47" width="48" height="137" fill="#9E2A2B"/><text x="392" y="40" font-size="14" font-weight="bold" fill="#9E2A2B" text-anchor="middle">95</text>
      <text x="392" y="208" font-size="14" fill="#1E242B" text-anchor="middle">古書畫</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸數值代表平均修復工時（小時）", "縱軸數值代表修復花費金額（千元）"], correct: "縱軸數值代表平均修復工時（小時）" },
      { dimName: "② 極值／趨勢判讀", options: ["古書畫修復耗時最長（95小時）", "玉石器修復耗時最長（25小時）"], correct: "古書畫修復耗時最長（95小時）" },
      { dimName: "③ 數據加減／比較", options: ["古書畫比青銅器多花50小時修復", "古書畫比青銅器多花140小時修復"], correct: "古書畫比青銅器多花50小時修復" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "縱軸顯示各類文物平均修復工時（小時），" },
      { dimIndex: 1, text: "脆弱的古書畫需 95 小時，在四類中最長，" },
      { dimIndex: 2, text: "比青銅器的 45 小時多出 50 小時。" }
    ]
  },
  {
    roundId: "C09",
    trackId: "chart",
    scaffoldType: "chart",
    category: "帳",
    name: "數位典藏專區瀏覽量",
    subtitle: "分組長條圖",
    chartTitle: "數位學習網兩季熱門專區瀏覽次數",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="178" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">數位典藏專區兩季瀏覽量（萬次）</text>
      <rect x="304" y="12" width="14" height="14" fill="#1D5B79"/><text x="322" y="24" font-size="13" fill="#1E242B">春季</text>
      <rect x="366" y="12" width="14" height="14" fill="#B45309"/><text x="384" y="24" font-size="13" fill="#1E242B">秋季</text>
      <line x1="76" y1="42" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="114" font-size="13" fill="#1E242B" transform="rotate(-90 20,114)" text-anchor="middle">次數（萬次）</text>
      <line x1="76" y1="152" x2="430" y2="152" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="157" font-size="13" fill="#1E242B" text-anchor="end">20</text>
      <line x1="76" y1="120" x2="430" y2="120" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="125" font-size="13" fill="#1E242B" text-anchor="end">40</text>
      <line x1="76" y1="88" x2="430" y2="88" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="93" font-size="13" fill="#1E242B" text-anchor="end">60</text>
      <line x1="76" y1="56" x2="430" y2="56" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="61" font-size="13" fill="#1E242B" text-anchor="end">80</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <rect x="104" y="120" width="32" height="64" fill="#1D5B79"/><text x="120" y="113" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">40</text>
      <rect x="142" y="96" width="32" height="88" fill="#B45309"/><text x="158" y="89" font-size="13" font-weight="bold" fill="#B45309" text-anchor="middle">55</text>
      <text x="139" y="208" font-size="14" fill="#1E242B" text-anchor="middle">青銅禮器</text>
      <rect x="220" y="80" width="32" height="104" fill="#1D5B79"/><text x="236" y="73" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">65</text>
      <rect x="258" y="56" width="32" height="128" fill="#B45309"/><text x="274" y="49" font-size="13" font-weight="bold" fill="#B45309" text-anchor="middle">80</text>
      <text x="255" y="208" font-size="14" fill="#1E242B" text-anchor="middle">玉石巧雕</text>
      <rect x="336" y="128" width="32" height="56" fill="#1D5B79"/><text x="352" y="121" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">35</text>
      <rect x="374" y="104" width="32" height="80" fill="#B45309"/><text x="390" y="97" font-size="13" font-weight="bold" fill="#B45309" text-anchor="middle">50</text>
      <text x="371" y="208" font-size="14" fill="#1E242B" text-anchor="middle">名窯瓷器</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸數值單位為瀏覽次數（萬次）", "縱軸數值單位為檔案大小（MB）"], correct: "縱軸數值單位為瀏覽次數（萬次）" },
      { dimName: "② 極值／趨勢判讀", options: ["玉石巧雕專區在兩季皆居瀏覽量冠軍", "名窯瓷器專區在兩季皆居瀏覽量冠軍"], correct: "玉石巧雕專區在兩季皆居瀏覽量冠軍" },
      { dimName: "③ 數據加減／比較", options: ["青銅禮器秋季比春季增加15萬次", "青銅禮器秋季比春季增加95萬次"], correct: "青銅禮器秋季比春季增加15萬次" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "統計圖縱軸代表專區瀏覽量（萬次），" },
      { dimIndex: 1, text: "玉石巧雕兩季分別達 65 與 80 萬次，瀏覽量最高，" },
      { dimIndex: 2, text: "青銅禮器秋季的 55 萬次比春季增加 15 萬次。" }
    ]
  },
  {
    roundId: "C10",
    trackId: "chart",
    scaffoldType: "chart",
    category: "數",
    name: "庫房半年濕度監測",
    subtitle: "折線趨勢圖",
    chartTitle: "典藏庫房上半年相對濕度變化曲線",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">典藏庫房 1–6 月平均相對濕度（%）</text>
      <line x1="76" y1="38" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">相對濕度（%）</text>
      <line x1="76" y1="154" x2="430" y2="154" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="159" font-size="13" fill="#1E242B" text-anchor="end">45</text>
      <line x1="76" y1="120" x2="430" y2="120" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="125" font-size="13" fill="#1E242B" text-anchor="end">50</text>
      <line x1="76" y1="86" x2="430" y2="86" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="91" font-size="13" fill="#1E242B" text-anchor="end">55</text>
      <line x1="76" y1="52" x2="430" y2="52" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="57" font-size="13" fill="#1E242B" text-anchor="end">60</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">40</text>
      <polyline points="110,106 168,93 226,79 284,66 342,52 400,86" fill="none" stroke="#1D5B79" stroke-width="3"/>
      <circle cx="110" cy="106" r="5" fill="#1D5B79"/><text x="110" y="126" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">52%</text>
      <circle cx="168" cy="93" r="5" fill="#1D5B79"/><text x="168" y="113" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">54%</text>
      <circle cx="226" cy="79" r="5" fill="#1D5B79"/><text x="226" y="99" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">56%</text>
      <circle cx="284" cy="66" r="5" fill="#1D5B79"/><text x="284" y="86" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">58%</text>
      <circle cx="342" cy="52" r="5" fill="#9E2A2B"/><text x="342" y="42" font-size="13" font-weight="bold" fill="#9E2A2B" text-anchor="middle">60%</text>
      <circle cx="400" cy="86" r="5" fill="#047857"/><text x="400" y="106" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">55%</text>
      <text x="110" y="208" font-size="13" fill="#1E242B" text-anchor="middle">1月</text>
      <text x="168" y="208" font-size="13" fill="#1E242B" text-anchor="middle">2月</text>
      <text x="226" y="208" font-size="13" fill="#1E242B" text-anchor="middle">3月</text>
      <text x="284" y="208" font-size="13" fill="#1E242B" text-anchor="middle">4月</text>
      <text x="342" y="208" font-size="13" fill="#1E242B" text-anchor="middle">5月</text>
      <text x="400" y="208" font-size="13" fill="#1E242B" text-anchor="middle">6月</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸數值顯示相對濕度（%）", "縱軸數值顯示庫房溫度（℃）"], correct: "縱軸數值顯示相對濕度（%）" },
      { dimName: "② 極值／趨勢判讀", options: ["5月濕度最高（60%），6月隨即回降", "6月濕度達到半年最高點（60%）"], correct: "5月濕度最高（60%），6月隨即回降" },
      { dimName: "③ 數據加減／比較", options: ["1月到5月濕度一共上升8個百分點", "1月到5月濕度一共下降5個百分點"], correct: "1月到5月濕度一共上升8個百分點" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "折線圖縱軸監測庫房相對濕度（%），" },
      { dimIndex: 1, text: "梅雨季的 5 月攀升至最高 60% 後於 6 月回降，" },
      { dimIndex: 2, text: "由 1 月的 52% 到 5 月共上升 8 個百分點。" }
    ]
  }
];

/* ==================== 選修加分：⭐ 科普挑戰館 (X01–X10) ==================== */
window.PLATFORM_DATA.noviceTrackItems.science = [
  {
    roundId: "X01",
    trackId: "science",
    scaffoldType: "sequence",
    artifactId: "butterfly",
    category: "生",
    name: "蝴蝶完全變態",
    subtitle: "生活史順序",
    image: "assets/artifacts/butterfly.jpg",
    dimensions: [
      { dimName: "步驟 ①：孵化初期", options: ["雌蝶產卵後孵化出幼蟲", "破蛹立刻展開雙翅飛翔"], correct: "雌蝶產卵後孵化出幼蟲" },
      { dimName: "步驟 ②：靜止蛻變期", options: ["幼蟲吐絲結成蛹並停止進食", "成蟲產卵後繼續照顧幼蟲"], correct: "幼蟲吐絲結成蛹並停止進食" },
      { dimName: "步驟 ③：羽化成熟期", options: ["破蛹羽化為具雙翅的成蟲", "退回卵的階段重新進入休眠"], correct: "破蛹羽化為具雙翅的成蟲" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "蝴蝶屬完全變態昆蟲，先由卵孵化為啃食葉片的幼蟲，" },
      { dimIndex: 1, text: "成長後停止進食並結成不吃不動的蛹，" },
      { dimIndex: 2, text: "最後才破蛹羽化為會飛的成蟲。" }
    ]
  },
  {
    roundId: "X02",
    trackId: "science",
    scaffoldType: "table",
    artifactId: "formosan_bear",
    category: "生",
    name: "台灣黑熊 vs 石虎",
    subtitle: "保育動物比較",
    image: "assets/artifacts/formosan_bear.jpg",
    tableConfig: {
      colHeaders: ["台灣黑熊", "石虎"],
      rows: [
        {
          rowLabel: "外觀特徵",
          cells: [
            { value: "胸前有白色 V 字紋" },
            { dimIndex: 0 }
          ]
        },
        {
          rowLabel: "主要食性",
          cells: [
            { dimIndex: 1 },
            { value: "肉食性（捕食小型鼠鳥）" }
          ]
        },
        {
          rowLabel: "棲地海拔",
          cells: [
            { value: "中高海拔森林（約1000–2500公尺）" },
            { dimIndex: 2 }
          ]
        }
      ]
    },
    dimensions: [
      { dimName: "石虎的外觀特徵", options: ["額頭有兩條白色縱紋", "胸前長有白色 V 字紋"], correct: "額頭有兩條白色縱紋" },
      { dimName: "台灣黑熊的主要食性", options: ["雜食性（果實與昆蟲等）", "純草食性（只啃咬樹皮）"], correct: "雜食性（果實與昆蟲等）" },
      { dimName: "石虎的主要棲地海拔", options: ["低海拔淺山丘陵（約1500公尺以下）", "高寒雪線以上（3500公尺以上）"], correct: "低海拔淺山丘陵（約1500公尺以下）" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "石虎額頭有兩條白色縱紋，不同於黑熊胸前的 V 字紋；" },
      { dimIndex: 1, text: "台灣黑熊屬雜食性，常棲息於中高海拔森林，" },
      { dimIndex: 2, text: "而肉食性的石虎則活躍於低海拔淺山丘陵。" }
    ]
  },
  {
    roundId: "X03",
    trackId: "science",
    scaffoldType: "chart",
    category: "數",
    name: "台灣冬夏雨量統計",
    subtitle: "分組長條圖",
    chartTitle: "台灣北部與南部冬夏季節累積雨量對照",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="165" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">台灣南北冬夏平均雨量（mm）</text>
      <rect x="280" y="12" width="14" height="14" fill="#1D5B79"/><text x="298" y="24" font-size="13" fill="#1E242B">夏季</text>
      <rect x="342" y="12" width="14" height="14" fill="#B45309"/><text x="360" y="24" font-size="13" fill="#1E242B">冬季</text>
      <line x1="76" y1="42" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="114" font-size="13" fill="#1E242B" transform="rotate(-90 20,114)" text-anchor="middle">雨量（mm）</text>
      <line x1="76" y1="149" x2="430" y2="149" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="154" font-size="13" fill="#1E242B" text-anchor="end">300</text>
      <line x1="76" y1="114" x2="430" y2="114" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="119" font-size="13" fill="#1E242B" text-anchor="end">600</text>
      <line x1="76" y1="79" x2="430" y2="79" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="84" font-size="13" fill="#1E242B" text-anchor="end">900</text>
      <line x1="76" y1="44" x2="430" y2="44" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="49" font-size="13" fill="#1E242B" text-anchor="end">1200</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <rect x="132" y="93" width="46" height="91" fill="#1D5B79"/><text x="155" y="85" font-size="14" font-weight="bold" fill="#1D5B79" text-anchor="middle">780</text>
      <rect x="188" y="109" width="46" height="75" fill="#B45309"/><text x="211" y="101" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">640</text>
      <text x="183" y="208" font-size="14" fill="#1E242B" text-anchor="middle">北部（基隆）</text>
      <rect x="292" y="53" width="46" height="131" fill="#1D5B79"/><text x="315" y="45" font-size="14" font-weight="bold" fill="#1D5B79" text-anchor="middle">1120</text>
      <rect x="348" y="176" width="46" height="8" fill="#B45309"/><text x="371" y="168" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">70</text>
      <text x="343" y="208" font-size="14" fill="#1E242B" text-anchor="middle">南部（高雄）</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸數值單位為累積雨量（毫米 mm）", "縱軸數值單位為平均氣溫（攝氏 ℃）"], correct: "縱軸數值單位為累積雨量（毫米 mm）" },
      { dimName: "② 極值／趨勢判讀", options: ["南部呈現夏季極多、冬季極乾的懸殊落差", "北部呈現夏季乾旱、冬季暴雨的極端落差"], correct: "南部呈現夏季極多、冬季極乾的懸殊落差" },
      { dimName: "③ 數據加減／比較", options: ["南部夏季比冬季多出1050毫米雨量", "南部夏季比冬季多出140毫米雨量"], correct: "南部夏季比冬季多出1050毫米雨量" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "縱軸以毫米（mm）統計季節雨量，" },
      { dimIndex: 1, text: "南部高雄夏季 1120 毫米而冬季僅 70 毫米，" },
      { dimIndex: 2, text: "呈現夏雨冬乾的特徵，兩季雨量相差 1050 毫米。" }
    ]
  },
  {
    roundId: "X04",
    trackId: "science",
    scaffoldType: "hierarchy",
    rootLabel: "脊椎動物（依體溫與繁殖）",
    artifactId: "treefrog",
    category: "生",
    name: "台灣樹蛙與動物分類",
    subtitle: "生物階層拆解",
    image: "assets/artifacts/treefrog.jpg",
    dimensions: [
      { dimName: "體溫調節方式", options: ["外溫動物（隨環境變化）", "內溫動物（維持恆定體溫）"], correct: "外溫動物（隨環境變化）" },
      { dimName: "所屬脊椎動物綱別", options: ["兩生類（幼體水生、成體兩棲）", "哺乳類（胎生並分泌乳汁）"], correct: "兩生類（幼體水生、成體兩棲）" },
      { dimName: "皮膚與呼吸特徵", options: ["皮膚濕潤無鱗片，輔助呼吸", "體表覆蓋乾燥角質鱗片"], correct: "皮膚濕潤無鱗片，輔助呼吸" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "台灣樹蛙屬於體溫隨環境變化的外溫動物，" },
      { dimIndex: 1, text: "在分類上歸入幼體水生、成體水陸兩棲的兩生類，" },
      { dimIndex: 2, text: "並靠濕潤無鱗片的皮膚輔助肺部呼吸。" }
    ]
  },
  {
    roundId: "X05",
    trackId: "science",
    scaffoldType: "sequence",
    category: "科",
    name: "大自然水循環",
    subtitle: "三態循環順序",
    chartTitle: "太陽能驅動之水循環三階段示意圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="230" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">大自然水循環三階段流程示意</text>
      <circle cx="62" cy="64" r="22" fill="#F59E0B"/>
      <text x="62" y="69" font-size="13" font-weight="bold" fill="#1E242B" text-anchor="middle">太陽</text>
      <rect x="30" y="138" width="120" height="64" rx="8" fill="#E0F2FE" stroke="#1D5B79" stroke-width="2"/>
      <text x="90" y="165" font-size="14" font-weight="bold" fill="#1D5B79" text-anchor="middle">① 吸熱蒸發</text>
      <text x="90" y="186" font-size="13" fill="#1E242B" text-anchor="middle">海洋水氣上升</text>
      <path d="M154 166 L186 112" stroke="#1D5B79" stroke-width="3" fill="none"/>
      <polygon points="188,108 176,115 186,122" fill="#1D5B79"/>
      <rect x="172" y="44" width="126" height="62" rx="16" fill="#F1F5F9" stroke="#475569" stroke-width="2"/>
      <text x="235" y="70" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">② 遇冷凝結</text>
      <text x="235" y="91" font-size="13" fill="#1E242B" text-anchor="middle">水滴聚集為雲</text>
      <path d="M302 96 L336 132" stroke="#047857" stroke-width="3" fill="none"/>
      <polygon points="340,136 336,123 326,132" fill="#047857"/>
      <rect x="306" y="138" width="126" height="64" rx="8" fill="#ECFDF5" stroke="#047857" stroke-width="2"/>
      <text x="369" y="165" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">③ 降水回流</text>
      <text x="369" y="186" font-size="13" fill="#1E242B" text-anchor="middle">降雨匯流歸海</text>
      <path d="M300 176 L158 176" stroke="#047857" stroke-width="2.5" stroke-dasharray="5,4"/>
      <polygon points="154,176 164,170 164,182" fill="#047857"/>
    </svg>`,
    dimensions: [
      { dimName: "步驟 ①：吸熱升空", options: ["太陽照射水面蒸發為水蒸氣上升", "液態水直接在地面凍結成厚冰層"], correct: "太陽照射水面蒸發為水蒸氣上升" },
      { dimName: "步驟 ②：高空成雲", options: ["高空遇冷凝結成小水滴聚集為雲", "雨水先滲入岩石深處再變成雲朵"], correct: "高空遇冷凝結成小水滴聚集為雲" },
      { dimName: "步驟 ③：降落回流", options: ["水滴過重降下雨水並經河川流回海洋", "雲朵在高空受熱後原地瞬間蒸發消失"], correct: "水滴過重降下雨水並經河川流回海洋" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "水循環先由太陽加熱海洋使水蒸發上升，" },
      { dimIndex: 1, text: "水氣在高空遇冷凝結成小水滴聚成雲朵，" },
      { dimIndex: 2, text: "最後降下雨水經地表河川匯流回到大海。" }
    ]
  },
  {
    roundId: "X06",
    trackId: "science",
    scaffoldType: "table",
    category: "科",
    name: "豆漿 vs 鮮乳營養比較",
    subtitle: "營養標示對照",
    chartTitle: "每份 250 毫升飲品營養標示對照圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="230" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">每份 250 mL 營養標示對照（無糖豆漿 vs 全脂鮮乳）</text>
      <rect x="24" y="42" width="196" height="166" rx="8" fill="#FEFCE8" stroke="#B45309" stroke-width="2"/>
      <text x="122" y="68" font-size="15" font-weight="bold" fill="#92400E" text-anchor="middle">無糖豆漿 (250 mL)</text>
      <line x1="38" y1="78" x2="206" y2="78" stroke="#D97706" stroke-width="1.5"/>
      <text x="38" y="106" font-size="14" fill="#1E242B">蛋白質：8.5 公克</text>
      <text x="38" y="142" font-size="14" fill="#1E242B">鈣質：35 毫克</text>
      <text x="38" y="178" font-size="14" fill="#1E242B">乳糖：0 公克（無乳糖）</text>
      <rect x="240" y="42" width="196" height="166" rx="8" fill="#EFF6FF" stroke="#1D5B79" stroke-width="2"/>
      <text x="338" y="68" font-size="15" font-weight="bold" fill="#1D5B79" text-anchor="middle">全脂鮮乳 (250 mL)</text>
      <line x1="254" y1="78" x2="422" y2="78" stroke="#1D5B79" stroke-width="1.5"/>
      <text x="254" y="106" font-size="14" fill="#1E242B">蛋白質：8.0 公克</text>
      <text x="254" y="142" font-size="14" fill="#1E242B">鈣質：260 毫克</text>
      <text x="254" y="178" font-size="14" fill="#1E242B">乳糖：12.0 公克</text>
    </svg>`,
    tableConfig: {
      colHeaders: ["無糖豆漿（每250mL）", "全脂鮮乳（每250mL）"],
      rows: [
        {
          rowLabel: "蛋白質",
          cells: [
            { dimIndex: 0 },
            { value: "8.0 公克" }
          ]
        },
        {
          rowLabel: "鈣質",
          cells: [
            { value: "35 毫克" },
            { dimIndex: 1 }
          ]
        },
        {
          rowLabel: "乳糖含量",
          cells: [
            { value: "0 公克（不含乳糖）" },
            { dimIndex: 2 }
          ]
        }
      ]
    },
    dimensions: [
      { dimName: "無糖豆漿的蛋白質含量", options: ["8.5 公克", "35 毫克"], correct: "8.5 公克" },
      { dimName: "全脂鮮乳的鈣質含量", options: ["260 毫克", "8.0 公克"], correct: "260 毫克" },
      { dimName: "全脂鮮乳的乳糖含量", options: ["12.0 公克", "0 公克（不含乳糖）"], correct: "12.0 公克" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "每份 250 毫升中，無糖豆漿提供 8.5 公克蛋白質且不含乳糖；" },
      { dimIndex: 1, text: "全脂鮮乳鈣質高達 260 毫克遠勝豆漿，" },
      { dimIndex: 2, text: "但含有 12.0 公克乳糖。" }
    ]
  },
  {
    roundId: "X07",
    trackId: "science",
    scaffoldType: "chart",
    category: "數",
    name: "校園回收重量統計",
    subtitle: "橫條圖判讀",
    chartTitle: "國中校園單月資源回收重量橫條圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="240" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">校園資源回收單月重量統計（公斤）</text>
      <line x1="96" y1="38" x2="96" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="96" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="176" y1="38" x2="176" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="176" y="204" font-size="13" fill="#1E242B" text-anchor="middle">50</text>
      <line x1="256" y1="38" x2="256" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="256" y="204" font-size="13" fill="#1E242B" text-anchor="middle">100</text>
      <line x1="336" y1="38" x2="336" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="336" y="204" font-size="13" fill="#1E242B" text-anchor="middle">150</text>
      <line x1="416" y1="38" x2="416" y2="184" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="416" y="204" font-size="13" fill="#1E242B" text-anchor="middle">200</text>
      <text x="96" y="204" font-size="13" fill="#1E242B" text-anchor="middle">0</text>
      <text x="266" y="223" font-size="13" fill="#1E242B" text-anchor="middle">回收重量（公斤）</text>
      <text x="86" y="64" font-size="14" fill="#1E242B" text-anchor="end">廢紙類</text><rect x="96" y="48" width="288" height="22" fill="#047857"/><text x="392" y="64" font-size="13" font-weight="bold" fill="#047857">180</text>
      <text x="86" y="99" font-size="14" fill="#1E242B" text-anchor="end">寶特瓶</text><rect x="96" y="83" width="104" height="22" fill="#1D5B79"/><text x="208" y="99" font-size="13" font-weight="bold" fill="#1D5B79">65</text>
      <text x="86" y="134" font-size="14" fill="#1E242B" text-anchor="end">鋁罐類</text><rect x="96" y="118" width="64" height="22" fill="#9E2A2B"/><text x="168" y="134" font-size="13" font-weight="bold" fill="#9E2A2B">40</text>
      <text x="86" y="169" font-size="14" fill="#1E242B" text-anchor="end">玻璃瓶</text><rect x="96" y="153" width="152" height="22" fill="#B45309"/><text x="256" y="169" font-size="13" font-weight="bold" fill="#B45309">95</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["橫軸數值代表回收重量（公斤）", "橫軸數值代表回收物品件數（個）"], correct: "橫軸數值代表回收重量（公斤）" },
      { dimName: "② 極值／趨勢判讀", options: ["廢紙類最重（180公斤），鋁罐類最輕（40公斤）", "寶特瓶最重（65公斤），玻璃瓶最輕（95公斤）"], correct: "廢紙類最重（180公斤），鋁罐類最輕（40公斤）" },
      { dimName: "③ 數據加減／比較", options: ["寶特瓶與鋁罐合計重量為105公斤", "寶特瓶與鋁罐合計重量為25公斤"], correct: "寶特瓶與鋁罐合計重量為105公斤" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "橫條圖橫軸以公斤記錄回收重量，" },
      { dimIndex: 1, text: "廢紙類 180 公斤居首、鋁罐類 40 公斤最少，" },
      { dimIndex: 2, text: "寶特瓶 65 公斤加上鋁罐 40 公斤共 105 公斤。" }
    ]
  },
  {
    roundId: "X08",
    trackId: "science",
    scaffoldType: "hierarchy",
    rootLabel: "玉山植被（依海拔高度）",
    artifactId: "yushan",
    category: "生",
    name: "玉山高山植被分層",
    subtitle: "海拔生態階層",
    image: "assets/artifacts/yushan.jpg",
    dimensions: [
      { dimName: "中低海拔（1800–2500公尺）", options: ["闊葉樹與紅檜混交林", "耐寒矮小的高山草原灌叢"], correct: "闊葉樹與紅檜混交林" },
      { dimName: "中高海拔（2500–3500公尺）", options: ["台灣鐵杉與台灣冷杉純林", "熱帶海邊紅樹林與椰子樹"], correct: "台灣鐵杉與台灣冷杉純林" },
      { dimName: "高海拔（3500公尺以上）", options: ["低矮的玉山圓柏灌叢與草原", "高大茂密的常綠闊葉喬木"], correct: "低矮的玉山圓柏灌叢與草原" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "隨玉山海拔上升氣溫下降，中低海拔生長闊葉樹與紅檜混交林，" },
      { dimIndex: 1, text: "往上轉為耐寒的鐵杉與冷杉純林，" },
      { dimIndex: 2, text: "三千五百公尺以上僅存低矮的玉山圓柏灌叢與草原。" }
    ]
  },
  {
    roundId: "X09",
    trackId: "science",
    scaffoldType: "sequence",
    category: "科",
    name: "手工豆腐製作工序",
    subtitle: "科學製程順序",
    chartTitle: "傳統手工板豆腐製作三道關鍵工序圖",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="230" y="26" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">手工豆腐製作核心工序流程（蛋白質凝結原理）</text>
      <rect x="20" y="54" width="124" height="132" rx="8" fill="#FEFCE8" stroke="#B45309" stroke-width="2"/>
      <text x="82" y="84" font-size="14" font-weight="bold" fill="#92400E" text-anchor="middle">① 磨漿濾渣</text>
      <text x="82" y="114" font-size="13" fill="#1E242B" text-anchor="middle">黃豆泡水研磨</text>
      <text x="82" y="138" font-size="13" fill="#1E242B" text-anchor="middle">濾除豆渣成</text>
      <text x="82" y="162" font-size="13" font-weight="bold" fill="#1E242B" text-anchor="middle">生豆漿</text>
      <path d="M148 120 L164 120" stroke="#1E242B" stroke-width="3"/>
      <polygon points="168,120 158,114 158,126" fill="#1E242B"/>
      <rect x="170" y="54" width="124" height="132" rx="8" fill="#FFF1F2" stroke="#9E2A2B" stroke-width="2"/>
      <text x="232" y="84" font-size="14" font-weight="bold" fill="#9E2A2B" text-anchor="middle">② 煮沸點滷</text>
      <text x="232" y="114" font-size="13" fill="#1E242B" text-anchor="middle">豆漿煮熟後</text>
      <text x="232" y="138" font-size="13" fill="#1E242B" text-anchor="middle">加石膏或鹽滷</text>
      <text x="232" y="162" font-size="13" font-weight="bold" fill="#1E242B" text-anchor="middle">凝結成豆花</text>
      <path d="M298 120 L314 120" stroke="#1E242B" stroke-width="3"/>
      <polygon points="318,120 308,114 308,126" fill="#1E242B"/>
      <rect x="320" y="54" width="120" height="132" rx="8" fill="#ECFDF5" stroke="#047857" stroke-width="2"/>
      <text x="380" y="84" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">③ 入模壓水</text>
      <text x="380" y="114" font-size="13" fill="#1E242B" text-anchor="middle">豆花舀入木模</text>
      <text x="380" y="138" font-size="13" fill="#1E242B" text-anchor="middle">重物壓出水分</text>
      <text x="380" y="162" font-size="13" font-weight="bold" fill="#1E242B" text-anchor="middle">定型成豆腐</text>
    </svg>`,
    dimensions: [
      { dimName: "步驟 ①：磨漿濾渣", options: ["黃豆泡水研磨並濾除豆渣成生豆漿", "直接將乾燥黃豆放進木模裡風乾"], correct: "黃豆泡水研磨並濾除豆渣成生豆漿" },
      { dimName: "步驟 ②：煮沸點滷", options: ["豆漿煮沸後加石膏或鹽滷使其凝結", "把冷水倒入豆花裡再高溫油炸定型"], correct: "豆漿煮沸後加石膏或鹽滷使其凝結" },
      { dimName: "步驟 ③：入模壓水", options: ["將豆花舀入布模以重物壓去多餘水分", "將煮熟豆漿重新磨碎還原成乾豆粉"], correct: "將豆花舀入布模以重物壓去多餘水分" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "手工豆腐先將泡軟的黃豆磨漿並濾出豆渣，" },
      { dimIndex: 1, text: "將生豆漿煮沸後拌入石膏或鹽滷凝結成豆花，" },
      { dimIndex: 2, text: "最後舀入布模重壓排水定型。" }
    ]
  },
  {
    roundId: "X10",
    trackId: "science",
    scaffoldType: "chart",
    category: "數",
    name: "國中生作息趨勢統計",
    subtitle: "雙折線趨勢圖",
    chartTitle: "國中五學期每日平均睡眠與運動時數趨勢",
    chartSvg: `<svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="230" fill="#FFFFFF" rx="8"/>
      <text x="150" y="24" font-size="14" font-weight="bold" fill="#1E242B" text-anchor="middle">國中每日平均睡眠與運動時數（小時）</text>
      <line x1="274" y1="18" x2="296" y2="18" stroke="#1D5B79" stroke-width="3"/><text x="301" y="23" font-size="13" fill="#1E242B">睡眠</text>
      <line x1="348" y1="18" x2="370" y2="18" stroke="#047857" stroke-width="3"/><text x="375" y="23" font-size="13" fill="#1E242B">運動</text>
      <line x1="76" y1="40" x2="76" y2="184" stroke="#1E242B" stroke-width="2"/>
      <line x1="76" y1="184" x2="436" y2="184" stroke="#1E242B" stroke-width="2"/>
      <text x="20" y="112" font-size="13" fill="#1E242B" transform="rotate(-90 20,112)" text-anchor="middle">時數（小時）</text>
      <line x1="76" y1="148" x2="430" y2="148" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="153" font-size="13" fill="#1E242B" text-anchor="end">2</text>
      <line x1="76" y1="112" x2="430" y2="112" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="117" font-size="13" fill="#1E242B" text-anchor="end">4</text>
      <line x1="76" y1="76" x2="430" y2="76" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="81" font-size="13" fill="#1E242B" text-anchor="end">6</text>
      <line x1="76" y1="40" x2="430" y2="40" stroke="#CBD5E1" stroke-dasharray="4,4"/><text x="68" y="45" font-size="13" fill="#1E242B" text-anchor="end">8</text>
      <text x="68" y="189" font-size="13" fill="#1E242B" text-anchor="end">0</text>
      <polyline points="114,44 186,49 258,56 330,62 402,72" fill="none" stroke="#1D5B79" stroke-width="3"/>
      <circle cx="114" cy="44" r="5" fill="#1D5B79"/><text x="114" y="65" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">7.8</text>
      <circle cx="186" cy="49" r="5" fill="#1D5B79"/><text x="186" y="70" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">7.5</text>
      <circle cx="258" cy="56" r="5" fill="#1D5B79"/><text x="258" y="77" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">7.1</text>
      <circle cx="330" cy="62" r="5" fill="#1D5B79"/><text x="330" y="83" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">6.8</text>
      <circle cx="402" cy="72" r="5" fill="#1D5B79"/><text x="402" y="93" font-size="13" font-weight="bold" fill="#1D5B79" text-anchor="middle">6.2</text>
      <polyline points="114,164 186,166 258,170 330,171 402,175" fill="none" stroke="#047857" stroke-width="3"/>
      <circle cx="114" cy="164" r="5" fill="#047857"/><text x="114" y="153" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">1.1</text>
      <circle cx="186" cy="166" r="5" fill="#047857"/><text x="186" y="155" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">1.0</text>
      <circle cx="258" cy="170" r="5" fill="#047857"/><text x="258" y="159" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">0.8</text>
      <circle cx="330" cy="171" r="5" fill="#047857"/><text x="330" y="160" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">0.7</text>
      <circle cx="402" cy="175" r="5" fill="#047857"/><text x="402" y="164" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">0.5</text>
      <text x="114" y="208" font-size="13" fill="#1E242B" text-anchor="middle">七上</text>
      <text x="186" y="208" font-size="13" fill="#1E242B" text-anchor="middle">七下</text>
      <text x="258" y="208" font-size="13" fill="#1E242B" text-anchor="middle">八上</text>
      <text x="330" y="208" font-size="13" fill="#1E242B" text-anchor="middle">八下</text>
      <text x="402" y="208" font-size="13" fill="#1E242B" text-anchor="middle">九上</text>
    </svg>`,
    dimensions: [
      { dimName: "① 座標／單位辨識", options: ["縱軸為每日平均時數（小時），橫軸為學期", "縱軸為學科段考分數，橫軸為學生座號"], correct: "縱軸為每日平均時數（小時），橫軸為學期" },
      { dimName: "② 極值／趨勢判讀", options: ["由七上到九上睡眠與運動時數皆逐期下降", "由七上到九上睡眠與運動時數皆逐期上升"], correct: "由七上到九上睡眠與運動時數皆逐期下降" },
      { dimName: "③ 數據加減／比較", options: ["九上每日平均睡眠比七上減少1.6小時", "九上每日平均睡眠比七上減少0.6小時"], correct: "九上每日平均睡眠比七上減少1.6小時" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "折線圖縱軸記錄每日平均睡眠與運動時數（小時），" },
      { dimIndex: 1, text: "從七上到九上兩項時數皆逐期下滑，" },
      { dimIndex: 2, text: "睡眠由 7.8 小時降至 6.2 小時共少了 1.6 小時。" }
    ]
  }
];
