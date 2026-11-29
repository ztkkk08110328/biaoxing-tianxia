window.PLATFORM_DATA = window.PLATFORM_DATA || {};
window.PLATFORM_DATA.noviceTrackItems = window.PLATFORM_DATA.noviceTrackItems || {};
window.PLATFORM_DATA.artifactVisuals = window.PLATFORM_DATA.artifactVisuals || {};

Object.assign(window.PLATFORM_DATA.artifactVisuals, {
  gongyue_tea: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#FDF2F2" rx="8"/>
    <rect x="20" y="34" width="80" height="44" rx="10" fill="#D9B382" stroke="#78350F" stroke-width="2"/>
    <ellipse cx="60" cy="56" rx="11" ry="8" fill="#B45309"/>
    <circle cx="34" cy="50" r="6" fill="#9E2A2B"/>
    <circle cx="86" cy="50" r="6" fill="#1D5B79"/>
    <circle cx="46" cy="30" r="6" fill="#475569"/>
    <circle cx="74" cy="30" r="6" fill="#047857"/>
    <circle cx="60" cy="84" r="6" fill="#B45309"/>
    <text x="60" y="108" font-size="10" text-anchor="middle" fill="#78350F" font-weight="bold">唐代・圍桌品茶</text>
  </svg>`,
  cloisonne: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#F4F1FA" rx="8"/>
    <path d="M44 22 L76 22 L70 36 C86 48, 86 78, 72 90 L48 90 C34 78, 34 48, 50 36 Z" fill="#1D5B79" stroke="#D97706" stroke-width="2.5"/>
    <circle cx="60" cy="60" r="10" fill="#9E2A2B" stroke="#FDE68A" stroke-width="2"/>
    <path d="M44 52 Q52 46 60 50 Q68 46 76 52 M44 72 Q60 80 76 72" stroke="#FDE68A" stroke-width="1.8" fill="none"/>
    <text x="60" y="108" font-size="10" text-anchor="middle" fill="#4C1D95" font-weight="bold">銅胎掐絲・填釉</text>
  </svg>`,
  xishan: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
    <path d="M26 78 L42 22 L60 16 L78 24 L94 78 Z" fill="#64748B" stroke="#1E242B" stroke-width="1.5"/>
    <line x1="72" y1="30" x2="72" y2="76" stroke="#F8FAFC" stroke-width="2"/>
    <path d="M18 82 Q45 72 68 84 T102 80 L102 92 L18 92 Z" fill="#334155"/>
    <circle cx="78" cy="87" r="2.2" fill="#FDE68A"/>
    <circle cx="85" cy="87" r="2.2" fill="#FDE68A"/>
    <text x="60" y="108" font-size="10" text-anchor="middle" fill="#1E242B" font-weight="bold">范寬・中軸巨峰</text>
  </svg>`,
  zaochun: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="#EEF4F2" rx="8"/>
    <path d="M32 88 C28 66, 76 62, 68 42 C62 28, 46 26, 56 18 C72 22, 88 46, 82 70 L90 88 Z" fill="#7C8B84" stroke="#334155" stroke-width="1.5"/>
    <path d="M22 64 Q44 58 64 64 T98 60" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.85"/>
    <path d="M24 44 Q42 38 58 44" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="0.8"/>
    <text x="60" y="108" font-size="10" text-anchor="middle" fill="#1E242B" font-weight="bold">郭熙・S形雲煙</text>
  </svg>`
});

window.PLATFORM_DATA.noviceTrackItems.sequence = [
  {
    roundId: "S01",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "zuding",
    category: "銅",
    name: "祖丁鼎・塊範鑄銅",
    subtitle: "商周青銅製程",
    image: "assets/artifacts/zuding.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：製作陶模",
        options: [
          "先用黏土捏出器形並刻花紋，製成外層陶模",
          "直接將液態銅汁倒進木頭雕刻的模具"
        ],
        correct: "先用黏土捏出器形並刻花紋，製成外層陶模"
      },
      {
        dimName: "步驟 ②：澆注銅液",
        options: [
          "把燒紅的鐵塊用鐵鎚敲打成鼎的形狀",
          "將高溫熔化的青銅汁倒入組裝好的陶模"
        ],
        correct: "將高溫熔化的青銅汁倒入組裝好的陶模"
      },
      {
        dimName: "步驟 ③：拆模打磨",
        options: [
          "等冷卻凝固後敲開外模，再打磨修整表面",
          "放入窯中再次高溫燒出天青色的瓷釉"
        ],
        correct: "等冷卻凝固後敲開外模，再打磨修整表面"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "鑄造祖丁鼎的做法：" },
      { dimIndex: 0, text: "先用黏土捏出器形並刻花紋、製成外層陶模，" },
      { dimIndex: 1, text: "接著將熔化的青銅汁倒入組裝好的陶模，" },
      { dimIndex: 2, text: "最後等冷卻凝固敲開外模，再打磨修整表面。" }
    ]
  },
  {
    roundId: "S02",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "wenwan",
    category: "瓷",
    name: "汝窯溫碗・燒造工序",
    subtitle: "天青開片製程",
    image: "assets/artifacts/wenwan.png",
    dimensions: [
      {
        dimName: "步驟 ①：捏塑碗坯",
        options: [
          "先用瓷土塑出十瓣蓮花碗型並晾乾定型",
          "直接把天青色釉水倒進空心鐵模"
        ],
        correct: "先用瓷土塑出十瓣蓮花碗型並晾乾定型"
      },
      {
        dimName: "步驟 ②：施釉入窯",
        options: [
          "在表面塗上厚實的綠色油漆風乾",
          "通體施滿天青色釉料後進窯高溫燒製"
        ],
        correct: "通體施滿天青色釉料後進窯高溫燒製"
      },
      {
        dimName: "步驟 ③：冷卻開片",
        options: [
          "出窯冷卻時因胎釉收縮不同形成開片紋",
          "用鐵鎚刻意敲裂碗面以製造復古裂痕"
        ],
        correct: "出窯冷卻時因胎釉收縮不同形成開片紋"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "燒造汝窯蓮花溫碗：" },
      { dimIndex: 0, text: "首先用瓷土塑出十瓣蓮花碗型並晾乾定型，" },
      { dimIndex: 1, text: "接著通體施滿天青釉並入窯高溫燒製，" },
      { dimIndex: 2, text: "最後冷卻時胎釉收縮不同便自然開片。" }
    ]
  },
  {
    roundId: "S03",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "cabbage",
    category: "玉",
    name: "翠玉白菜・巧雕工序",
    subtitle: "俏色琢玉技法",
    image: "assets/artifacts/cabbage.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：相玉構思",
        options: [
          "先觀察翡翠原石的天然綠白分色來構圖",
          "先把整塊玉石浸泡綠色顏料染色後再切"
        ],
        correct: "先觀察翡翠原石的天然綠白分色來構圖"
      },
      {
        dimName: "步驟 ②：粗雕成形",
        options: [
          "用高溫火爐將硬玉熔化成液體後再灌模",
          "依綠白交界切割琢磨出菜葉與菜梗輪廓"
        ],
        correct: "依綠白交界切割琢磨出菜葉與菜梗輪廓"
      },
      {
        dimName: "步驟 ③：細刻拋光",
        options: [
          "精雕葉脈與螽斯蝗蟲並以細砂拋光亮澤",
          "在菜葉表面塗上一層透明塑膠保護膜"
        ],
        correct: "精雕葉脈與螽斯蝗蟲並以細砂拋光亮澤"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "清代玉匠巧雕白菜：" },
      { dimIndex: 0, text: "先觀察天然硬玉的綠白分色構思圖樣，" },
      { dimIndex: 1, text: "再依色界雕琢出菜葉與白梗輪廓，" },
      { dimIndex: 2, text: "最後細刻葉脈與雙昆蟲並拋光完成。" }
    ]
  },
  {
    roundId: "S04",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "kuaixue",
    category: "書",
    name: "漢字書體・演變順序",
    subtitle: "從甲骨到行書",
    image: "assets/artifacts/kuaixue.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：早期銘刻與統一",
        options: [
          "先出現魏晉行書，之後才發明商朝甲骨文",
          "先有商周甲骨文金文與秦代小篆統一字形"
        ],
        correct: "先有商周甲骨文金文與秦代小篆統一字形"
      },
      {
        dimName: "步驟 ②：漢代隸書定型",
        options: [
          "漢代隸書將篆書圓轉筆畫化為平直方正",
          "漢代把全部漢字都改成草書連筆簡寫"
        ],
        correct: "漢代隸書將篆書圓轉筆畫化為平直方正"
      },
      {
        dimName: "步驟 ③：魏晉流暢行書",
        options: [
          "清朝才開始用毛筆在紙上寫出第一幅楷書",
          "魏晉王羲之等名家發展出流暢實用的行書"
        ],
        correct: "魏晉王羲之等名家發展出流暢實用的行書"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "漢字書寫演變順序：" },
      { dimIndex: 0, text: "最早歷經商周甲骨文金文與秦代小篆，" },
      { dimIndex: 1, text: "到了漢代由隸書把圓轉筆畫化為平直，" },
      { dimIndex: 2, text: "至魏晉則發展出如快雪帖的流暢行書。" }
    ]
  },
  {
    roundId: "S05",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "gongyue_tea",
    category: "畫",
    name: "宮樂圖・飲茶方式演變",
    subtitle: "從煮茶到泡茶",
    image: "assets/artifacts/gongyue_tea.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：唐代煎茶",
        options: [
          "唐代將茶餅搗碎後放進鍋中加鹽烹煮",
          "唐代直接把乾燥散茶葉放進馬克杯沖泡"
        ],
        correct: "唐代將茶餅搗碎後放進鍋中加鹽烹煮"
      },
      {
        dimName: "步驟 ②：宋代點茶",
        options: [
          "宋代只喝冷泡茶且禁止將茶葉磨成粉末",
          "宋代把茶磨成細粉以茶刷擊拂出白沫"
        ],
        correct: "宋代把茶磨成細粉以茶刷擊拂出白沫"
      },
      {
        dimName: "步驟 ③：明清泡茶",
        options: [
          "明清改以整片散茶放入茶壺用熱水沖泡",
          "明清全面恢復將整塊茶磚放進大鍋熬煮"
        ],
        correct: "明清改以整片散茶放入茶壺用熱水沖泡"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "從唐人宮樂圖看飲茶演變：" },
      { dimIndex: 0, text: "唐代盛行將茶餅搗碎放鍋中煎煮，" },
      { dimIndex: 1, text: "宋代改把茶末在碗中用茶刷點茶出沫，" },
      { dimIndex: 2, text: "明清以後則普及用壺直接沖泡散茶。" }
    ]
  },
  {
    roundId: "S06",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "lanting",
    category: "書",
    name: "蘭亭卷・書畫裝裱工序",
    subtitle: "手工裱褙保護",
    image: "assets/artifacts/lanting.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：托紙加固",
        options: [
          "先把書畫捲進木盒中直接上漆封口",
          "先在書畫背面刷漿糊並貼上宣紙加固"
        ],
        correct: "先在書畫背面刷漿糊並貼上宣紙加固"
      },
      {
        dimName: "步驟 ②：加裝邊框",
        options: [
          "在畫心四周裁切並接上絲綢保護邊框",
          "用剪刀將書法字跡周圍多餘空白剪除"
        ],
        correct: "在畫心四周裁切並接上絲綢保護邊框"
      },
      {
        dimName: "步驟 ③：上牆陰乾",
        options: [
          "完成鑲邊後立刻放入烤箱高溫烘乾",
          "貼上牆面陰乾撫平並裝上木軸桿"
        ],
        correct: "貼上牆面陰乾撫平並裝上木軸桿"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "古書畫裝裱保護步驟：" },
      { dimIndex: 0, text: "首先在脆弱畫心背面刷漿糊貼紙加固，" },
      { dimIndex: 1, text: "接著在畫心四周接上絲綢保護邊框，" },
      { dimIndex: 2, text: "最後貼上牆面陰乾撫平並裝上木軸桿。" }
    ]
  },
  {
    roundId: "S07",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "cloisonne",
    category: "工",
    name: "掐絲琺瑯・製作工序",
    subtitle: "銅胎點藍燒製",
    image: "assets/artifacts/cloisonne.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：製胎掐絲",
        options: [
          "先做好銅胎並把細扁銅絲彎折黏焊出花紋",
          "先燒出彩色玻璃塊再用鐵鎚敲成花瓶"
        ],
        correct: "先做好銅胎並把細扁銅絲彎折黏焊出花紋"
      },
      {
        dimName: "步驟 ②：點藍燒釉",
        options: [
          "用毛筆沾水彩顏料直接塗在銅胎表面",
          "在銅絲框內填入各色釉料後入窯反覆焙燒"
        ],
        correct: "在銅絲框內填入各色釉料後入窯反覆焙燒"
      },
      {
        dimName: "步驟 ③：打磨鍍金",
        options: [
          "將釉面磨平露出金屬線條再鍍金拋光",
          "直接用黏土包覆銅絲讓表面不再發亮"
        ],
        correct: "將釉面磨平露出金屬線條再鍍金拋光"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "清宮掐絲琺瑯工藝：" },
      { dimIndex: 0, text: "先在銅胎表面用細銅絲彎折焊接出花紋框，" },
      { dimIndex: 1, text: "接著填入各色琺瑯釉料並反覆入窯燒融，" },
      { dimIndex: 2, text: "最後細心磨平表面並替銅絲鍍金拋光。" }
    ]
  },
  {
    roundId: "S08",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "maogong",
    category: "銅",
    name: "器物國寶・朝代先後（一）",
    subtitle: "史前➔商周➔北宋",
    image: "assets/artifacts/maogong.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：最早誕生",
        options: [
          "北宋時期・汝窯蓮花溫碗",
          "史前紅山文化・玉豬龍"
        ],
        correct: "史前紅山文化・玉豬龍"
      },
      {
        dimName: "步驟 ②：居中時期",
        options: [
          "商周時期・祖丁鼎與毛公鼎",
          "清朝晚期・翠玉白菜"
        ],
        correct: "商周時期・祖丁鼎與毛公鼎"
      },
      {
        dimName: "步驟 ③：較晚出現",
        options: [
          "史前紅山文化・玉豬龍",
          "北宋時期・汝窯蓮花溫碗"
        ],
        correct: "北宋時期・汝窯蓮花溫碗"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "依朝代由早到晚排列：" },
      { dimIndex: 0, text: "最早為史前紅山文化玉豬龍，" },
      { dimIndex: 1, text: "其次進入商周時期的祖丁鼎與毛公鼎，" },
      { dimIndex: 2, text: "較晚出現的則是北宋汝窯蓮花式溫碗。" }
    ]
  },
  {
    roundId: "S09",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "xishan",
    category: "畫",
    name: "書畫名品・朝代先後（二）",
    subtitle: "東晉➔晚唐➔北宋",
    image: "assets/artifacts/xishan.jpg",
    dimensions: [
      {
        dimName: "步驟 ①：最早創作",
        options: [
          "東晉・王羲之〈快雪時晴帖〉",
          "北宋・范寬〈溪山行旅圖〉"
        ],
        correct: "東晉・王羲之〈快雪時晴帖〉"
      },
      {
        dimName: "步驟 ②：居中時期",
        options: [
          "清朝・翠玉白菜",
          "晚唐・〈唐人宮樂圖〉"
        ],
        correct: "晚唐・〈唐人宮樂圖〉"
      },
      {
        dimName: "步驟 ③：較晚完成",
        options: [
          "北宋・范寬〈溪山行旅圖〉",
          "東晉・王羲之〈蘭亭序〉"
        ],
        correct: "北宋・范寬〈溪山行旅圖〉"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "依名作時代先後排序：" },
      { dimIndex: 0, text: "東晉王羲之創作快雪時晴帖年代最早，" },
      { dimIndex: 1, text: "隨後是描繪唐代品茶聚會的唐人宮樂圖，" },
      { dimIndex: 2, text: "最後是北宋范寬繪製的溪山行旅圖。" }
    ]
  },
  {
    roundId: "S10",
    trackId: "sequence",
    scaffoldType: "sequence",
    artifactId: "sanpan",
    category: "銅",
    name: "散氏盤・銘文拓印工序",
    subtitle: "墨拓立體文字",
    image: "assets/artifacts/sanpan.png",
    dimensions: [
      {
        dimName: "步驟 ①：清理上紙",
        options: [
          "先將黑色濃墨直接倒滿整個散氏盤盤底",
          "先清潔盤底銘文並將濕潤宣紙緊貼表面"
        ],
        correct: "先清潔盤底銘文並將濕潤宣紙緊貼表面"
      },
      {
        dimName: "步驟 ②：捶打壓實",
        options: [
          "用毛刷與棕刷輕輕捶打使紙張嵌入銘文凹槽",
          "立刻用吹風機高溫吹乾後將紙撕離青銅盤"
        ],
        correct: "用毛刷與棕刷輕輕捶打使紙張嵌入銘文凹槽"
      },
      {
        dimName: "步驟 ③：上墨揭紙",
        options: [
          "拿原子筆在乾紙上憑記憶重新抄寫銘文",
          "待紙微乾以墨撲均勻輕撲墨汁再揭下成拓本"
        ],
        correct: "待紙微乾以墨撲均勻輕撲墨汁再揭下成拓本"
      }
    ],
    clueSegments: [
      { dimIndex: null, text: "青銅銘文拓印流程：" },
      { dimIndex: 0, text: "先清潔盤面並將微濕宣紙緊貼銘文，" },
      { dimIndex: 1, text: "接著用刷子輕捶使紙張深入字跡凹槽，" },
      { dimIndex: 2, text: "待微乾後用墨撲均勻輕撲上墨再揭紙。" }
    ]
  }
];

window.PLATFORM_DATA.noviceTrackItems.table = [
  {
    roundId: "T01",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "wenwan",
    category: "瓷",
    name: "北宋雙瓷・汝窯 vs 定窯",
    subtitle: "青瓷白瓷對照",
    image: "assets/artifacts/wenwan.png",
    dualImages: [
      { artifactId: "wenwan", name: "汝窯溫碗", image: "assets/artifacts/wenwan.png" },
      { artifactId: "ding_pillow", name: "定窯嬰兒枕", image: "assets/artifacts/ding_pillow.png" }
    ],
    tableConfig: {
      colHeaders: ["汝窯溫碗", "定窯嬰兒枕"],
      rows: [
        { rowLabel: "釉色特徵", cells: [{ value: "天青色釉" }, { dimIndex: 0 }] },
        { rowLabel: "表面紋理", cells: [{ dimIndex: 1 }, { value: "無開片・刻花" }] },
        { rowLabel: "原本用途", cells: [{ value: "盛熱水溫酒" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "定窯嬰兒枕・釉色特徵", options: ["牙白色釉", "紫紅色釉"], correct: "牙白色釉" },
      { dimName: "汝窯溫碗・表面紋理", options: ["彩繪山水畫", "自然開片細紋"], correct: "自然開片細紋" },
      { dimName: "定窯嬰兒枕・原本用途", options: ["供人枕臥納涼", "祭祀敲擊奏樂"], correct: "供人枕臥納涼" }
    ],
    clueSegments: [
      { dimIndex: null, text: "同屬北宋名瓷：" },
      { dimIndex: 1, text: "汝窯溫碗施天青釉並帶自然開片細紋，" },
      { dimIndex: null, text: "用來盛熱水溫酒；" },
      { dimIndex: 0, text: "定窯嬰兒枕則施溫潤牙白色釉，" },
      { dimIndex: 2, text: "釉面無開片且塑成臥姿供人枕臥納涼。" }
    ]
  },
  {
    roundId: "T02",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "cabbage",
    category: "玉",
    name: "古玉對比・翠玉白菜 vs 玉豬龍",
    subtitle: "硬玉與軟玉",
    image: "assets/artifacts/cabbage.jpg",
    dualImages: [
      { artifactId: "cabbage", name: "翠玉白菜", image: "assets/artifacts/cabbage.jpg" },
      { artifactId: "pigdragon", name: "玉豬龍", image: "assets/artifacts/pigdragon.jpg" }
    ],
    tableConfig: {
      colHeaders: ["翠玉白菜", "玉豬龍"],
      rows: [
        { rowLabel: "所屬時代", cells: [{ dimIndex: 0 }, { value: "史前紅山文化" }] },
        { rowLabel: "玉石材質", cells: [{ value: "硬玉（翡翠）" }, { dimIndex: 1 }] },
        { rowLabel: "摩氏硬度", cells: [{ value: "6.5 至 7" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "翠玉白菜・所屬時代", options: ["清朝", "西周"], correct: "清朝" },
      { dimName: "玉豬龍・玉石材質", options: ["塑膠樹脂", "天然軟玉"], correct: "天然軟玉" },
      { dimName: "玉豬龍・摩氏硬度", options: ["6 至 6.5", "2 至 3"], correct: "6 至 6.5" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "翠玉白菜是清朝巧雕的硬玉（翡翠），" },
      { dimIndex: null, text: "硬度達 6.5 至 7；" },
      { dimIndex: 1, text: "史前紅山文化玉豬龍則屬於天然軟玉，" },
      { dimIndex: 2, text: "摩氏硬度約 6 至 6.5，兩者材質不同。" }
    ]
  },
  {
    roundId: "T03",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "cabbage",
    category: "玉",
    name: "巧雕雙寶・翠玉白菜 vs 肉形石",
    subtitle: "礦物成分對照",
    image: "assets/artifacts/cabbage.jpg",
    dualImages: [
      { artifactId: "cabbage", name: "翠玉白菜", image: "assets/artifacts/cabbage.jpg" },
      { artifactId: "meatstone", name: "肉形石", image: "assets/artifacts/meatstone.jpg" }
    ],
    tableConfig: {
      colHeaders: ["翠玉白菜", "肉形石"],
      rows: [
        { rowLabel: "材質分類", cells: [{ value: "硬玉（翡翠）" }, { dimIndex: 0 }] },
        { rowLabel: "色彩技法", cells: [{ dimIndex: 1 }, { value: "天然紋理染色" }] },
        { rowLabel: "造型題材", cells: [{ value: "白菜與雙昆蟲" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "肉形石・材質分類", options: ["天然瑪瑙類碧石", "傳統軟玉"], correct: "天然瑪瑙類碧石" },
      { dimName: "翠玉白菜・色彩技法", options: ["人工噴塗綠色油漆", "順應天然綠白分色"], correct: "順應天然綠白分色" },
      { dimName: "肉形石・造型題材", options: ["層次分明東坡肉", "十瓣蓮花碗"], correct: "層次分明東坡肉" }
    ],
    clueSegments: [
      { dimIndex: null, text: "同為清朝巧雕名品：" },
      { dimIndex: 1, text: "翠玉白菜順應翡翠天然綠白分色雕成菜蟲；" },
      { dimIndex: 0, text: "肉形石則為天然瑪瑙類碧石，" },
      { dimIndex: 2, text: "經染色打孔呈現層次分明的東坡肉造型。" }
    ]
  },
  {
    roundId: "T04",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "maogong",
    category: "銅",
    name: "西周雙器・毛公鼎 vs 散氏盤",
    subtitle: "食器與水器",
    image: "assets/artifacts/maogong.jpg",
    dualImages: [
      { artifactId: "maogong", name: "毛公鼎", image: "assets/artifacts/maogong.jpg" },
      { artifactId: "sanpan", name: "散氏盤", image: "assets/artifacts/sanpan.png" }
    ],
    tableConfig: {
      colHeaders: ["毛公鼎", "散氏盤"],
      rows: [
        { rowLabel: "禮器用途", cells: [{ value: "烹煮食物（食器）" }, { dimIndex: 0 }] },
        { rowLabel: "器身外型", cells: [{ dimIndex: 1 }, { value: "雙耳寬淺圓盤" }] },
        { rowLabel: "銘文內容", cells: [{ value: "周王委任大臣治國" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "散氏盤・禮器用途", options: ["敲擊奏樂（樂器）", "承接盥洗水流（水器）"], correct: "承接盥洗水流（水器）" },
      { dimName: "毛公鼎・器身外型", options: ["雙耳三足的深腹圓鼎", "扁平無足的方形玉版"], correct: "雙耳三足的深腹圓鼎" },
      { dimName: "散氏盤・銘文內容", options: ["兩國戰爭割地契約", "紀念先祖功德"], correct: "兩國戰爭割地契約" }
    ],
    clueSegments: [
      { dimIndex: null, text: "同為西周晚期青銅器：" },
      { dimIndex: 1, text: "毛公鼎是雙耳三足的深腹圓鼎，用來烹煮食物並記載周王委任大臣治國；" },
      { dimIndex: 0, text: "散氏盤是雙耳寬淺圓盤，用來承接盥洗水流，" },
      { dimIndex: 2, text: "盤底記載兩國戰爭割地契約。" }
    ]
  },
  {
    roundId: "T05",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "zuyi",
    category: "銅",
    name: "酒器演變・祖乙尊 vs 犧尊",
    subtitle: "商周至戰國風格",
    image: "assets/artifacts/zuyi.jpg",
    dualImages: [
      { artifactId: "zuyi", name: "祖乙尊", image: "assets/artifacts/zuyi.jpg" },
      { artifactId: "xizun", name: "犧尊", image: "assets/artifacts/xizun.jpg" }
    ],
    tableConfig: {
      colHeaders: ["祖乙尊", "犧尊"],
      rows: [
        { rowLabel: "所屬朝代", cells: [{ value: "西周早期" }, { dimIndex: 0 }] },
        { rowLabel: "外觀造型", cells: [{ dimIndex: 1 }, { value: "四腳站立牛形" }] },
        { rowLabel: "表面裝飾", cells: [{ value: "立體獸面紋" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "犧尊・所屬朝代", options: ["戰國中期", "新石器時代"], correct: "戰國中期" },
      { dimName: "祖乙尊・外觀造型", options: ["展翅飛鳥造型", "大口筒狀禮器"], correct: "大口筒狀禮器" },
      { dimName: "犧尊・表面裝飾", options: ["鑲嵌銀絲與綠松石", "素面無任何紋飾"], correct: "鑲嵌銀絲與綠松石" }
    ],
    clueSegments: [
      { dimIndex: null, text: "兩者皆為青銅盛酒器：" },
      { dimIndex: 1, text: "西周早期的祖乙尊為大口筒狀，飾有立體獸面紋；" },
      { dimIndex: 0, text: "戰國中期的犧尊採四腳牛形，" },
      { dimIndex: 2, text: "表面鑲嵌銀絲雲紋與綠松石。" }
    ]
  },
  {
    roundId: "T06",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "kuaixue",
    category: "書",
    name: "王羲之雙帖・快雪時晴帖 vs 蘭亭序",
    subtitle: "行書短簡與雅集名作",
    image: "assets/artifacts/kuaixue.jpg",
    dualImages: [
      { artifactId: "kuaixue", name: "快雪時晴帖", image: "assets/artifacts/kuaixue.jpg" },
      { artifactId: "lanting", name: "蘭亭序", image: "assets/artifacts/lanting.jpg" }
    ],
    tableConfig: {
      colHeaders: ["快雪時晴帖", "蘭亭序"],
      rows: [
        { rowLabel: "作品性質", cells: [{ dimIndex: 0 }, { value: "聚會詩集序文" }] },
        { rowLabel: "書寫內容", cells: [{ value: "雪後放晴問候友人" }, { dimIndex: 1 }] },
        { rowLabel: "著名特色", cells: [{ dimIndex: 2 }, { value: "二十個「之」字寫法各異" }] }
      ]
    },
    dimensions: [
      { dimName: "快雪時晴帖・作品性質", options: ["朝廷頒布的法規", "寫給朋友的問候信件"], correct: "寫給朋友的問候信件" },
      { dimName: "蘭亭序・書寫內容", options: ["友人郊外聚會寫詩感懷", "朝廷軍隊征戰捷報"], correct: "友人郊外聚會寫詩感懷" },
      { dimName: "快雪時晴帖・著名特色", options: ["乾隆喜愛並列為三希之首", "用篆書刻在青銅器表面"], correct: "乾隆喜愛並列為三希之首" }
    ],
    clueSegments: [
      { dimIndex: null, text: "皆為東晉王羲之行書名作：" },
      { dimIndex: 0, text: "快雪時晴帖是寫給朋友的問候信件，" },
      { dimIndex: 2, text: "因用筆圓勁被乾隆列為三希之首；" },
      { dimIndex: 1, text: "蘭亭序則是聚會詩集序文，記述友人郊外聚會寫詩感懷，二十個「之」字寫法各異。" }
    ]
  },
  {
    roundId: "T07",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "zuding",
    category: "銅",
    name: "祭祀重器・祖丁鼎 vs 宗周鐘",
    subtitle: "烹煮與奏樂",
    image: "assets/artifacts/zuding.jpg",
    dualImages: [
      { artifactId: "zuding", name: "祖丁鼎", image: "assets/artifacts/zuding.jpg" },
      { artifactId: "zongzhou", name: "宗周鐘", image: "assets/artifacts/zongzhou.jpg" }
    ],
    tableConfig: {
      colHeaders: ["祖丁鼎", "宗周鐘"],
      rows: [
        { rowLabel: "所屬朝代", cells: [{ value: "商朝晚期" }, { dimIndex: 0 }] },
        { rowLabel: "主要用途", cells: [{ dimIndex: 1 }, { value: "敲擊奏樂（樂器）" }] },
        { rowLabel: "銘文內容", cells: [{ value: "紀念先人祖父" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "宗周鐘・所屬朝代", options: ["西周晚期", "明朝"], correct: "西周晚期" },
      { dimName: "祖丁鼎・主要用途", options: ["盛裝冰水納涼（水器）", "烹煮祭祀食物（食器）"], correct: "烹煮祭祀食物（食器）" },
      { dimName: "宗周鐘・銘文內容", options: ["記錄周王南征戰功", "記載買賣農田契約"], correct: "記錄周王南征戰功" }
    ],
    clueSegments: [
      { dimIndex: 1, text: "商朝晚期的祖丁鼎用來烹煮祭祀食物，" },
      { dimIndex: null, text: "銘文用來紀念先人祖父；" },
      { dimIndex: 0, text: "西周晚期的宗周鐘則用於宗廟奏樂，" },
      { dimIndex: 2, text: "鐘身銘文記錄周王南征戰功。" }
    ]
  },
  {
    roundId: "T08",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "xishan",
    category: "畫",
    name: "北宋山水・溪山行旅圖 vs 早春圖",
    subtitle: "范寬與郭熙畫風",
    image: "assets/artifacts/xishan.jpg",
    dualImages: [
      { artifactId: "xishan", name: "溪山行旅圖", image: "assets/artifacts/xishan.jpg" },
      { artifactId: "zaochun", name: "早春圖", image: "assets/artifacts/zaochun.jpg" }
    ],
    tableConfig: {
      colHeaders: ["溪山行旅圖", "早春圖"],
      rows: [
        { rowLabel: "畫家作者", cells: [{ value: "北宋・范寬" }, { dimIndex: 0 }] },
        { rowLabel: "主體構圖", cells: [{ dimIndex: 1 }, { value: "S 形曲線與雲煙" }] },
        { rowLabel: "山石筆法", cells: [{ value: "細密如雨點的短筆觸" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "早春圖・畫家作者", options: ["東晉・王羲之", "北宋・郭熙"], correct: "北宋・郭熙" },
      { dimName: "溪山行旅圖・主體構圖", options: ["頂天立地中軸巨峰", "水平海景一字排開"], correct: "頂天立地中軸巨峰" },
      { dimName: "早春圖・山石筆法", options: ["呆板幾何直線", "彎曲如捲雲的流動筆觸"], correct: "彎曲如捲雲的流動筆觸" }
    ],
    clueSegments: [
      { dimIndex: null, text: "北宋山水雙傑：" },
      { dimIndex: 1, text: "范寬溪山行旅圖以頂天立地中軸巨峰與細密如雨點的短筆觸見長；" },
      { dimIndex: 0, text: "郭熙早春圖則以 S 形構圖與雲煙營造春意，" },
      { dimIndex: 2, text: "山石採用彎曲如捲雲的流動筆觸。" }
    ]
  },
  {
    roundId: "T09",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "cloisonne",
    category: "工",
    name: "宮廷琺瑯・掐絲 vs 畫琺瑯",
    subtitle: "金屬線條與彩繪",
    image: "assets/artifacts/cloisonne.jpg",
    tableConfig: {
      colHeaders: ["掐絲琺瑯（景泰藍）", "畫琺瑯"],
      rows: [
        { rowLabel: "輪廓分隔", cells: [{ dimIndex: 0 }, { value: "無金屬線，直接彩繪" }] },
        { rowLabel: "觸感質感", cells: [{ value: "可見銅絲起伏線條" }, { dimIndex: 1 }] },
        { rowLabel: "清代發展", cells: [{ value: "明景泰盛行・清續製" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "掐絲琺瑯・輪廓分隔", options: ["以扁銅絲彎折圍出圖案", "用鉛筆打底不加銅絲"], correct: "以扁銅絲彎折圍出圖案" },
      { dimName: "畫琺瑯・觸感質感", options: ["表面平滑具繪畫漸層", "佈滿凹凸不平的銅絲"], correct: "表面平滑具繪畫漸層" },
      { dimName: "畫琺瑯・清代發展", options: ["史前新石器時代即已普及", "清康熙引進西洋技法推動"], correct: "清康熙引進西洋技法推動" }
    ],
    clueSegments: [
      { dimIndex: 0, text: "掐絲琺瑯先以扁銅絲彎折圍出圖案再填釉，" },
      { dimIndex: null, text: "俗稱景泰藍；" },
      { dimIndex: 2, text: "畫琺瑯則由清康熙引進西洋技法推動，" },
      { dimIndex: 1, text: "不用金屬絲而直接彩繪，表面平滑具漸層。" }
    ]
  },
  {
    roundId: "T10",
    trackId: "table",
    scaffoldType: "table",
    artifactId: "maogong",
    category: "帳",
    name: "文資分級・國寶 vs 重要古物",
    subtitle: "法規分級大揭密",
    image: "assets/artifacts/maogong.jpg",
    dualImages: [
      { artifactId: "maogong", name: "國寶・毛公鼎", image: "assets/artifacts/maogong.jpg" },
      { artifactId: "cabbage", name: "重要古物・翠玉白菜", image: "assets/artifacts/cabbage.jpg" }
    ],
    tableConfig: {
      colHeaders: ["國寶", "重要古物"],
      rows: [
        { rowLabel: "文資位階", cells: [{ value: "最高等級（第一級）" }, { dimIndex: 0 }] },
        { rowLabel: "指定條件", cells: [{ dimIndex: 1 }, { value: "具重要時代或藝術特色" }] },
        { rowLabel: "故宮代表", cells: [{ value: "毛公鼎、汝窯溫碗" }, { dimIndex: 2 }] }
      ]
    },
    dimensions: [
      { dimName: "重要古物・文資位階", options: ["次於國寶（第二級）", "完全沒有保護價值"], correct: "次於國寶（第二級）" },
      { dimName: "國寶・指定條件", options: ["只要遊客票選第一名即可", "價值極高且極其罕見珍貴"], correct: "價值極高且極其罕見珍貴" },
      { dimName: "重要古物・故宮代表", options: ["翠玉白菜、肉形石", "所有商周青銅器"], correct: "翠玉白菜、肉形石" }
    ],
    clueSegments: [
      { dimIndex: null, text: "依文化資產保存法：" },
      { dimIndex: 1, text: "最高等級「國寶」須價值極高且極罕見，如毛公鼎；" },
      { dimIndex: 0, text: "「重要古物」位階次於國寶，" },
      { dimIndex: 2, text: "高人氣的翠玉白菜與肉形石皆屬此級。" }
    ]
  }
];
