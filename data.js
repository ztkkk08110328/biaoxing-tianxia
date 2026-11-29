window.PLATFORM_DATA = {
  schemas: [
    {
      id: "sequence",
      code: "#1 順序結構",
      hero: "武松",
      title: "順序結構（時間先後 / 工序流程）",
      signalWords: "首先、接著、隨後、朝代演變、製程步驟",
      description: "依時間軸先後或操作步驟順序組織資訊，重點在於「前後不可任意顛倒」與「階段條件連結」。"
    },
    {
      id: "hierarchy",
      code: "#2 階層結構",
      hero: "秦瓊",
      title: "階層結構（上下位概念 / 單一分類標準）",
      signalWords: "可分為、依照……分類、包含、隸屬於",
      description: "由上位母概念依「同一分類標準」向下拆分出平行子類別，重點在於「分類標準必須一致且互斥」。"
    },
    {
      id: "table",
      code: "#3 表格結構",
      hero: "尉遲恭",
      title: "表格結構（雙維度屬性交叉比較）",
      signalWords: "相較於、異同、材質與造型、橫縱軸交叉",
      description: "將兩個以上事物置於共同的比較維度（橫列與縱欄）中對照，能快速精準判讀異同與條件交集。"
    },
    {
      id: "chart",
      code: "#4 統計結構",
      hero: "孫武",
      title: "統計結構（座標軸判讀 / 數量與比例消長）",
      signalWords: "總數、比例、最多／最少、縱軸與橫軸、成長趨勢",
      description: "判讀統計圖時必須同時確認「橫軸類別、縱軸單位與數值加總」，切忌僅憑柱體數量或視覺面積猜測。"
    }
  ],

  categoryDimensions: {
    "銅": ["朝代", "用途", "銘文"],
    "玉": ["朝代", "材質與硬度", "造型"],
    "瓷": ["朝代", "窯口釉色", "紋理特徵"],
    "書": ["朝代", "書體", "書寫內容"]
  },

  artifactVisuals: {
    zuyi: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
      <path d="M32 28 L88 28 L76 48 L76 74 L84 94 L36 94 L44 74 L44 48 Z" fill="#78350F"/>
      <ellipse cx="60" cy="28" rx="28" ry="5" fill="#92400E"/>
      <line x1="42" y1="38" x2="42" y2="86" stroke="#D97706" stroke-width="2.5"/>
      <line x1="78" y1="38" x2="78" y2="86" stroke="#D97706" stroke-width="2.5"/>
      <path d="M46 56 Q60 66 74 56 M46 66 Q60 76 74 66" stroke="#D97706" stroke-width="2" fill="none"/>
      <circle cx="53" cy="54" r="2.2" fill="#FDE68A"/>
      <circle cx="67" cy="54" r="2.2" fill="#FDE68A"/>
      <text x="60" y="110" font-size="10" text-anchor="middle" fill="#451A03" font-weight="bold">西周・銘文6字</text>
    </svg>`,
    zuding: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
      <path d="M36 42 L36 30 M84 42 L84 30" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="44" rx="30" ry="7" fill="#92400E"/>
      <path d="M30 44 C30 76, 90 76, 90 44 Z" fill="#78350F"/>
      <path d="M40 54 Q60 64 80 54" stroke="#D97706" stroke-width="2" fill="none"/>
      <line x1="40" y1="68" x2="36" y2="96" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <line x1="60" y1="72" x2="60" y2="98" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <line x1="80" y1="68" x2="84" y2="96" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <text x="60" y="112" font-size="10" text-anchor="middle" fill="#451A03" font-weight="bold">銘文：祖丁 (3字)</text>
    </svg>`,
    wenwan: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#EBF5FA" rx="8"/>
      <path d="M22 48 Q34 38 44 48 Q54 38 60 48 Q66 38 76 48 Q86 38 98 48 L88 82 Q60 92 32 82 Z" fill="#93C5C3" stroke="#1D5B79" stroke-width="2"/>
      <ellipse cx="60" cy="86" rx="22" ry="5" fill="#74ACA9" stroke="#1D5B79" stroke-width="1.5"/>
      <path d="M42 56 L50 66 L44 74 M65 52 L58 64 L68 72 M78 58 L72 70" stroke="#1E242B" stroke-width="1.1" opacity="0.55" fill="none"/>
      <text x="60" y="108" font-size="10" text-anchor="middle" fill="#1D5B79" font-weight="bold">汝窯天青・開片紋</text>
    </svg>`,
    cabbage: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#EDF7F2" rx="8"/>
      <path d="M44 92 C40 68, 44 48, 56 36 C68 48, 76 68, 72 92 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M46 62 C36 42, 46 24, 60 22 C74 24, 84 42, 74 62 C66 52, 54 52, 46 62 Z" fill="#15803D"/>
      <path d="M52 44 C56 32, 66 32, 68 44" stroke="#BBF7D0" stroke-width="2" fill="none"/>
      <circle cx="66" cy="34" r="3" fill="#78350F"/>
      <circle cx="56" cy="40" r="2.2" fill="#78350F"/>
      <text x="60" y="108" font-size="10" text-anchor="middle" fill="#047857" font-weight="bold">硬玉(翡翠)・雙昆蟲</text>
    </svg>`,
    maogong: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
      <path d="M35 38 L35 26 M85 38 L85 26" stroke="#573B1A" stroke-width="5" stroke-linecap="round"/>
      <path d="M28 40 C28 78, 92 78, 92 40 Z" fill="#6D4C26"/>
      <line x1="38" y1="68" x2="34" y2="94" stroke="#573B1A" stroke-width="6" stroke-linecap="round"/>
      <line x1="60" y1="73" x2="60" y2="96" stroke="#573B1A" stroke-width="6" stroke-linecap="round"/>
      <line x1="82" y1="68" x2="86" y2="94" stroke="#573B1A" stroke-width="6" stroke-linecap="round"/>
      <text x="60" y="111" font-size="10" text-anchor="middle" fill="#451A03" font-weight="bold">西周・銘文500字</text>
    </svg>`,
    sanpan: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
      <ellipse cx="60" cy="48" rx="42" ry="10" fill="#52525B"/>
      <path d="M22 50 C26 70, 94 70, 98 50" fill="#3F3F46"/>
      <path d="M18 46 C12 46, 12 56, 22 56 M102 46 C108 46, 108 56, 98 56" stroke="#3F3F46" stroke-width="4" fill="none"/>
      <rect x="40" y="68" width="40" height="14" rx="2" fill="#27272A"/>
      <text x="60" y="104" font-size="10" text-anchor="middle" fill="#27272A" font-weight="bold">盤底銘文350字・接水</text>
    </svg>`,
    xizun: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
      <ellipse cx="62" cy="58" rx="28" ry="18" fill="#57534E"/>
      <circle cx="34" cy="48" r="11" fill="#57534E"/>
      <path d="M26 40 Q20 32 28 36 M40 40 Q46 32 38 36" stroke="#44403C" stroke-width="3" fill="none"/>
      <ellipse cx="62" cy="40" rx="7" ry="3" fill="#D97706"/>
      <rect x="42" y="72" width="7" height="16" fill="#44403C"/>
      <rect x="74" y="72" width="7" height="16" fill="#44403C"/>
      <text x="60" y="106" font-size="10" text-anchor="middle" fill="#44403C" font-weight="bold">背有小蓋注入酒水</text>
    </svg>`,
    zongzhou: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#F3EFE6" rx="8"/>
      <rect x="54" y="20" width="12" height="18" fill="#78350F"/>
      <path d="M38 38 L82 38 L88 86 Q60 78 32 86 Z" fill="#92400E"/>
      <circle cx="46" cy="52" r="3" fill="#D97706"/>
      <circle cx="56" cy="52" r="3" fill="#D97706"/>
      <circle cx="66" cy="52" r="3" fill="#D97706"/>
      <circle cx="76" cy="52" r="3" fill="#D97706"/>
      <text x="60" y="106" font-size="10" text-anchor="middle" fill="#451A03" font-weight="bold">西周樂器・123字</text>
    </svg>`,
    pigdragon: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#EDF7F2" rx="8"/>
      <path d="M60 28 C82 28, 92 48, 86 68 C80 86, 56 92, 40 80 C28 70, 32 48, 46 44 C54 42, 60 50, 56 58 C50 66, 62 72, 68 64 C74 56, 66 44, 56 44" fill="none" stroke="#CA8A04" stroke-width="16" stroke-linecap="round"/>
      <circle cx="54" cy="40" r="2.5" fill="#451A03"/>
      <text x="60" y="108" font-size="10" text-anchor="middle" fill="#854D0E" font-weight="bold">史前軟玉・豬首龍身</text>
    </svg>`,
    meatstone: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#EDF7F2" rx="8"/>
      <rect x="34" y="34" width="52" height="12" rx="3" fill="#92400E"/>
      <rect x="34" y="46" width="52" height="14" fill="#FDE68A"/>
      <rect x="34" y="60" width="52" height="16" fill="#B45309"/>
      <rect x="34" y="76" width="52" height="10" rx="2" fill="#E7E5E4"/>
      <text x="60" y="106" font-size="10" text-anchor="middle" fill="#78350F" font-weight="bold">瑪瑙(二氧化矽)</text>
    </svg>`,
    lanting: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#FDF2F2" rx="8"/>
      <rect x="26" y="20" width="68" height="72" fill="#F5E6C8" stroke="#9E2A2B" stroke-width="1.5"/>
      <text x="78" y="42" font-size="11" fill="#1E242B" font-family="serif">永和九</text>
      <text x="60" y="44" font-size="11" fill="#1E242B" font-family="serif">歲在癸</text>
      <text x="42" y="46" font-size="11" fill="#1E242B" font-family="serif">之蘭亭</text>
      <rect x="32" y="68" width="10" height="14" fill="#9E2A2B"/>
      <text x="60" y="108" font-size="10" text-anchor="middle" fill="#9E2A2B" font-weight="bold">晉・王羲之・行書</text>
    </svg>`,
    kuaixue: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#FDF2F2" rx="8"/>
      <rect x="24" y="22" width="72" height="68" fill="#EFE0BE" stroke="#B45309" stroke-width="1.5"/>
      <text x="60" y="54" font-size="15" text-anchor="middle" fill="#1E242B" font-family="serif">快雪時晴</text>
      <text x="60" y="74" font-size="11" text-anchor="middle" fill="#9E2A2B">全文28字・三希之首</text>
      <text x="60" y="108" font-size="10" text-anchor="middle" fill="#9E2A2B" font-weight="bold">晉・王羲之・行書</text>
    </svg>`,
    ding_pillow: `<svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#EBF5FA" rx="8"/>
      <path d="M24 72 L96 72 L90 90 L30 90 Z" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
      <path d="M36 72 C38 56, 56 54, 72 58 C82 60, 88 52, 92 50 C92 60, 86 72, 76 72 Z" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
      <circle cx="38" cy="54" r="10" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
      <path d="M33 52 Q36 49 39 52 M36 58 Q39 60 42 58" stroke="#475569" stroke-width="1.2" fill="none"/>
      <path d="M40 80 Q60 85 80 80" stroke="#94A3B8" stroke-width="1.4" fill="none"/>
      <text x="60" y="108" font-size="10" text-anchor="middle" fill="#1D5B79" font-weight="bold">北宋定窯・白瓷</text>
    </svg>`
  },

  artifactsCatalog: {
    zuyi: {
      id: "zuyi",
      name: "祖乙尊",
      subtitle: "獸紋酒器",
      category: "銅",
      categoryLabel: "青銅器",
      catClass: "cat-copper",
      dynasty: "西周早期",
      image: "assets/artifacts/zuyi.jpg",
      sourceUrl: "https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/304?dep=U&mode=full",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，西周早期青銅酒器。器身四面有對稱裝飾並飾有獸面紋，底內鑄有銘文，用來紀念並祭祀先祖「祖乙」。"
    },
    zuding: {
      id: "zuding",
      name: "祖丁鼎",
      subtitle: "最大鼎器",
      category: "銅",
      categoryLabel: "青銅器",
      catClass: "cat-copper",
      dynasty: "商朝晚期",
      image: "assets/artifacts/zuding.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%AC%B0%E7%A5%96%E4%B8%81%E9%BC%8E(Ding_cauldron_with_inscription_%22Ying_zuding%22).jpg",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，商朝晚期大型青銅鼎。器身深腹、雙耳、三足並飾有獸面紋，腹內鑄有簡短銘文，用於烹煮祭祀食物以紀念先人祖父（丁）。"
    },
    maogong: {
      id: "maogong",
      name: "毛公鼎",
      subtitle: "鎮宮國寶",
      category: "銅",
      categoryLabel: "青銅器",
      catClass: "cat-copper",
      dynasty: "西周晚期",
      image: "assets/artifacts/maogong.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ding_cauldron_of_Duke_Mao.jpg",
      license: "CC BY 4.0",
      historicalFacts: "國立故宮博物院鎮宮國寶，西周晚期青銅食器，雙耳三足用來烹煮食物。腹內鑄有長篇銘文，記載周王委任大臣毛公輔佐治國的史實。"
    },
    sanpan: {
      id: "sanpan",
      name: "散氏盤（散盤）",
      subtitle: "戰爭契約",
      category: "銅",
      categoryLabel: "青銅器",
      catClass: "cat-copper",
      dynasty: "西周晚期",
      image: "assets/artifacts/sanpan.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E6%95%A3%E7%9B%A4.png",
      license: "CC BY 4.0",
      historicalFacts: "國立故宮博物院藏，西周晚期青銅水器，用來承接盥洗時流下的水。盤身雙耳，盤底鑄有長篇銘文，記載兩國之間以土地賠償化解紛爭的戰爭割地契約。"
    },
    xizun: {
      id: "xizun",
      name: "犧尊",
      subtitle: "活潑酒器",
      category: "銅",
      categoryLabel: "青銅器",
      catClass: "cat-copper",
      dynasty: "戰國中期",
      image: "assets/artifacts/xizun.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Animal-shaped_zun_wine_vessel_inlaid_with_malachite_and_turquoise.tif",
      license: "CC BY 4.0",
      historicalFacts: "國立故宮博物院藏，戰國中期盛酒禮器。整件器物做成四腳牛的造型，牛背上有小圓蓋可以打開注入酒水、牛嘴為倒酒出口，表面鑲嵌銀絲雲紋與綠松石。"
    },
    zongzhou: {
      id: "zongzhou",
      name: "宗周鐘",
      subtitle: "輝煌戰功",
      category: "銅",
      categoryLabel: "青銅器",
      catClass: "cat-copper",
      dynasty: "西周晚期",
      image: "assets/artifacts/zongzhou.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%AE%97%E5%91%A8%E9%90%98%EF%BC%88%E3%9D%AC%E9%90%98%EF%BC%89.jpg",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，西周晚期宗廟祭祀時敲擊奏樂的青銅編鐘。鐘面排列整齊的鐘乳突點，鐘身鑄有銘文，記載周王出兵征戰平定南方並祭祖祈福的功績。"
    },
    cabbage: {
      id: "cabbage",
      name: "翠玉白菜",
      subtitle: "超高人氣",
      category: "玉",
      categoryLabel: "玉器",
      catClass: "cat-jade",
      dynasty: "清朝",
      image: "assets/artifacts/cabbage.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jadeite_Cabbage.jpg",
      license: "CC0",
      historicalFacts: "國立故宮博物院人氣國寶，材質為天然硬玉（翡翠，摩氏硬度 6.5–7，高於玻璃的 6）。清朝玉匠順應玉石原本的綠白分色雕成白菜，葉間雕有螽斯與蝗蟲，象徵多子多孫。"
    },
    pigdragon: {
      id: "pigdragon",
      name: "玉豬龍",
      subtitle: "圓胖豬龍",
      category: "玉",
      categoryLabel: "玉器",
      catClass: "cat-jade",
      dynasty: "史前新石器時代紅山文化",
      image: "assets/artifacts/pigdragon.jpg",
      sourceUrl: "https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/52252?dep=U&mode=full",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，史前新石器時代紅山文化軟玉（摩氏硬度 6–6.5）。造型蜷曲如圓環，豎起雙耳、皺起鼻子，樣貌像豬首龍身，背後有小孔供佩掛使用。"
    },
    meatstone: {
      id: "meatstone",
      name: "肉形石",
      subtitle: "層次分明",
      category: "玉",
      categoryLabel: "玉器",
      catClass: "cat-jade",
      dynasty: "清朝",
      image: "assets/artifacts/meatstone.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Meat-Shaped_Stone_Gathering_of_Treasures_1.jpg",
      license: "OGDL-Taiwan-1.0",
      historicalFacts: "國立故宮博物院藏，清朝玉石巧雕名品，材質為天然瑪瑙類碧石（摩氏硬度 6.5–7），並非傳統軟玉或硬玉。工匠利用石頭天然紋理染色與打孔，呈現宛如東坡肉塊的逼真層次。"
    },
    wenwan: {
      id: "wenwan",
      name: "北宋汝窯青瓷蓮花式溫碗",
      subtitle: "獨特汝窯",
      category: "瓷",
      categoryLabel: "瓷器",
      catClass: "cat-porcelain",
      dynasty: "北宋",
      image: "assets/artifacts/wenwan.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E6%B1%9D%E7%AA%AF_%E9%9D%92%E7%93%B7%E8%93%AE%E8%8A%B1%E5%BC%8F%E6%BA%AB%E7%A2%97.png",
      license: "CC BY 4.0",
      historicalFacts: "國立故宮博物院藏，北宋汝窯十瓣蓮花造型青瓷碗，原本用來盛裝熱水溫酒。通體施滿天青色釉面，因燒製冷卻時胎體與釉層收縮不同而自然形成細密「開片紋」，並非破損裂痕。"
    },
    ding_pillow: {
      id: "ding_pillow",
      name: "北宋定窯白瓷嬰兒枕",
      subtitle: "定窯白瓷",
      category: "瓷",
      categoryLabel: "瓷器",
      catClass: "cat-porcelain",
      dynasty: "北宋",
      image: "assets/artifacts/ding_pillow.png",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%AE%9A%E7%AA%AF_%E7%99%BD%E7%93%B7%E5%AC%B0%E5%85%92%E6%9E%95.png",
      license: "CC BY 4.0",
      historicalFacts: "國立故宮博物院藏，北宋定窯白瓷名品，塑成俯臥榻上的男童造型，雙臂交叉枕頭、雙腳微翹，背部微凹當作枕面。通體施牙白色釉，釉面溫潤無開片，榻座刻有蓮花與雲紋。"
    },
    kuaixue: {
      id: "kuaixue",
      name: "王羲之快雪時晴帖",
      subtitle: "乾隆最愛",
      category: "書",
      categoryLabel: "書法",
      catClass: "cat-calligraphy",
      dynasty: "東晉",
      image: "assets/artifacts/kuaixue.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E6%99%89%E7%8E%8B%E7%BE%B2%E4%B9%8B%E5%BF%AB%E9%9B%AA%E6%99%82%E6%99%B4%E5%B8%96_%E5%86%8A.jpg",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，東晉書聖王羲之行書作品，內容是下雪放晴後寫信向朋友問候的短簡。用筆圓勁從容，乾隆皇帝親題「神」字，並譽為「三希」之首。"
    },
    lanting: {
      id: "lanting",
      name: "宋拓定武蘭亭真本（蘭亭序）",
      subtitle: "第一行書",
      category: "書",
      categoryLabel: "書法",
      catClass: "cat-calligraphy",
      dynasty: "東晉王羲之作・宋代拓本",
      image: "assets/artifacts/lanting.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%AE%9A%E6%AD%A6%E8%98%AD%E4%BA%AD%E7%9C%9F%E6%9C%AC_%E5%8D%B7.jpg",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，東晉王羲之「天下第一行書」〈蘭亭集序〉的宋代精拓本。內容記述與友人在蘭亭郊外聚會寫詩的感懷，全篇共有二十個寫法各異的「之」字。"
    },
    gongyue_tea: {
      id: "gongyue_tea",
      name: "唐人宮樂圖",
      subtitle: "煮茶雅集",
      category: "畫",
      categoryLabel: "繪畫",
      catClass: "cat-painting",
      dynasty: "晚唐",
      image: "assets/artifacts/gongyue_tea.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%94%90%E4%BA%BA%E5%AE%AB%E4%B9%90%E5%9B%BE%E8%BD%B4.%E6%99%9A%E5%94%90%E7%BB%98.%E5%8F%B0%E5%8C%97%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2%E8%97%8F.jpg",
      license: "Public domain (PD-old)",
      historicalFacts: "國立故宮博物院藏，晚唐設色畫作，描繪宮廷女眷圍坐長桌品茶聽樂的景象。桌上放著煮茶的大鍋與長柄茶杓，展現唐代把茶餅搗碎煎煮再分裝入碗的飲茶方式，一旁還有琵琶、古箏與笙等宮廷樂器。"
    },
    cloisonne: {
      id: "cloisonne",
      name: "清宮掐絲琺瑯器",
      subtitle: "銅胎掐絲",
      category: "工",
      categoryLabel: "工藝器物",
      catClass: "cat-craft",
      dynasty: "清朝",
      image: "assets/artifacts/cloisonne.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Gold_Cloisonne_Vessel_with_Phoenix_Handles_-_Qing_Dynasty_(18th_Cent.)_-_National_Palace_Museum_-_Taipei_-_Taiwan_(46951828895).jpg",
      license: "CC BY-SA 2.0",
      historicalFacts: "國立故宮博物院藏，清代宮廷掐絲琺瑯（又稱景泰藍）器皿。製作時先用銅做內胎，再用細扁銅絲彎折黏貼成花紋框，填入各色釉料後反覆入窯燒融，最後磨平表面並鍍金拋光，形成色彩鮮明又帶金屬線條的立體質感。"
    },
    xishan: {
      id: "xishan",
      name: "范寬〈溪山行旅圖〉",
      subtitle: "北宋巨碑山水",
      category: "畫",
      categoryLabel: "繪畫",
      catClass: "cat-painting",
      dynasty: "北宋",
      image: "assets/artifacts/xishan.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fan_Kuan_-_Travelers_Among_Mountains_and_Streams_-_Google_Art_Project.jpg",
      license: "Public domain (PD-old)",
      historicalFacts: "國立故宮博物院鎮館名畫，北宋畫家范寬作品。畫面中央繪出頂天立地的雄偉主峰，山石用細密如雨點的短筆觸表現厚實質感，右側一道細白瀑布直瀉而下，山腳小路上還有小小的旅人與馬隊，襯托出大山的壯闊。"
    },
    zaochun: {
      id: "zaochun",
      name: "郭熙〈早春圖〉",
      subtitle: "雲煙動勢",
      category: "畫",
      categoryLabel: "繪畫",
      catClass: "cat-painting",
      dynasty: "北宋",
      image: "assets/artifacts/zaochun.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%AE%8B%E9%83%AD%E7%86%99%E6%97%A9%E6%98%A5%E5%9C%96_%E8%BB%B8.jpg",
      license: "CC0",
      historicalFacts: "國立故宮博物院藏，北宋畫家郭熙代表作。畫中描繪冬末春初山間冰雪融化、雲霧流動的景色，山石採用彎曲如捲雲的流動筆觸，整座山脈呈現 S 形曲線延伸，讓靜止的山水畫看起來像在呼吸流動一樣生動。"
    },
    butterfly: {
      id: "butterfly",
      name: "樺斑蝶",
      subtitle: "完全變態昆蟲",
      category: "生",
      categoryLabel: "自然生態",
      catClass: "cat-science",
      dynasty: "台灣常見蝶類",
      image: "assets/artifacts/butterfly.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:272%E6%A8%BA%E6%96%91%E8%9D%B63(%E5%8A%89%E5%BB%BA%E6%B9%98%E6%94%9D)_(30945911153).jpg",
      license: "CC BY 2.0",
      historicalFacts: "台灣平地與低海拔常見的完全變態昆蟲，一生依序經歷「卵 ➔ 幼蟲 ➔ 蛹 ➔ 成蟲」四個階段。幼蟲啃食特定植物後會在體內留下讓天敵討厭的味道，因此成蟲長出鮮豔的橙黑色翅膀來警告鳥類不要靠近。"
    },
    formosan_bear: {
      id: "formosan_bear",
      name: "台灣黑熊",
      subtitle: "V字白紋保育類",
      category: "生",
      categoryLabel: "自然生態",
      catClass: "cat-science",
      dynasty: "台灣特有亞種",
      image: "assets/artifacts/formosan_bear.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Formosan_Black_Bear.JPG",
      license: "CC BY-SA 3.0",
      historicalFacts: "台灣體型最大的原生陸棲哺乳動物，胸前有明顯的白色 V 字形斑紋。牠屬於雜食性動物，會採食果實、嫩葉與昆蟲，也善於爬樹，主要棲息在台灣海拔約 1000 到 2500 公尺的中高海拔山區森林。"
    },
    treefrog: {
      id: "treefrog",
      name: "莫氏樹蛙",
      subtitle: "台灣特有兩棲類",
      category: "生",
      categoryLabel: "自然生態",
      catClass: "cat-science",
      dynasty: "台灣特有種",
      image: "assets/artifacts/treefrog.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Rhacophorus_moltrechti.jpg",
      license: "CC BY-SA 4.0",
      historicalFacts: "台灣特有的兩生類動物，背部呈鮮明翠綠色，眼睛與後腿內側帶著醒目的橘紅色，指頭前端有吸盤方便抓牢樹枝。牠屬於體溫會隨環境改變的外溫動物，平時靠肺部和濕潤無鱗片的皮膚一起呼吸。"
    },
    yushan: {
      id: "yushan",
      name: "玉山主峰與高山植群",
      subtitle: "海拔垂直分層",
      category: "生",
      categoryLabel: "自然生態",
      catClass: "cat-science",
      dynasty: "玉山國家公園",
      image: "assets/artifacts/yushan.jpg",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%E7%8E%89%E5%B1%B1%E4%B8%BB%E5%B3%B0.jpg",
      license: "CC BY-SA 4.0",
      historicalFacts: "玉山主峰海拔 3952 公尺，是台灣最高峰。因為海拔越高氣溫越低、風勢也越強，山上的植物會隨高度呈現清楚分層：中低海拔是闊葉樹與紅檜混交林，再往上變成耐寒的鐵杉與冷杉純林，到 3500 公尺以上則多為低矮的玉山圓柏灌叢與高山草原。"
    }
  },

  noviceTracks: [
    {
      id: "sequence",
      label: "順序館",
      badgePrefix: "必修一",
      subtitle: "故宮工藝與歷史演變",
      mandatory: true,
      isBonus: false,
      count: 10
    },
    {
      id: "hierarchy",
      label: "階層館",
      badgePrefix: "必修二",
      subtitle: "故宮文物屬性拆解",
      mandatory: true,
      isBonus: false,
      count: 10
    },
    {
      id: "table",
      label: "表格館",
      badgePrefix: "必修三",
      subtitle: "故宮雙寶交叉比較",
      mandatory: true,
      isBonus: false,
      count: 10
    },
    {
      id: "chart",
      label: "統計館",
      badgePrefix: "必修四",
      subtitle: "故宮典藏數據判讀",
      mandatory: true,
      isBonus: false,
      count: 10
    },
    {
      id: "science",
      label: "⭐ 科普挑戰館",
      badgePrefix: "選修加分",
      subtitle: "現代自然與生活科普混合題",
      mandatory: false,
      isBonus: true,
      count: 10
    }
  ],

  noviceTrackItems: {
    sequence: [],
    hierarchy: [
      {
        roundId: "H01",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "zuyi",
        category: "銅",
        name: "祖乙尊",
        subtitle: "獸紋酒器",
        image: "assets/artifacts/zuyi.jpg",
        dimensions: [
          { dimName: "朝代", options: ["春秋", "西周"], correct: "西周" },
          { dimName: "用途", options: ["盛酒", "接水"], correct: "盛酒" },
          { dimName: "銘文", options: ["紀念祖父", "戰爭契約"], correct: "紀念祖父" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "西周早期青銅器，" },
          { dimIndex: null, text: "器身飾有獸面紋，" },
          { dimIndex: 1, text: "屬於祭祀時用來盛酒的禮器，" },
          { dimIndex: 2, text: "底內鑄有銘文，用來紀念先祖「祖乙」。" }
        ]
      },
      {
        roundId: "H02",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "zuding",
        category: "銅",
        name: "祖丁鼎",
        subtitle: "最大鼎器",
        image: "assets/artifacts/zuding.jpg",
        dimensions: [
          { dimName: "朝代", options: ["商朝", "戰國"], correct: "商朝" },
          { dimName: "用途", options: ["烹煮食物", "敲擊奏樂"], correct: "烹煮食物" },
          { dimName: "銘文", options: ["紀念先人祖父", "記載戰爭契約"], correct: "紀念先人祖父" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "商朝晚期大型青銅鼎，" },
          { dimIndex: null, text: "器身深腹雙耳，" },
          { dimIndex: 1, text: "用來烹煮祭祀食物，" },
          { dimIndex: 2, text: "腹內鑄有銘文，用來紀念先人祖父（丁）。" }
        ]
      },
      {
        roundId: "H03",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "maogong",
        category: "銅",
        name: "毛公鼎",
        subtitle: "鎮宮國寶",
        image: "assets/artifacts/maogong.jpg",
        dimensions: [
          { dimName: "朝代", options: ["西周", "商朝"], correct: "西周" },
          { dimName: "用途", options: ["盛酒禮器", "烹煮食物"], correct: "烹煮食物" },
          { dimName: "銘文", options: ["周王委任大臣治國", "紀念先人祖父"], correct: "周王委任大臣治國" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "西周晚期鎮宮國寶，" },
          { dimIndex: 1, text: "雙耳三足用來烹煮食物，" },
          { dimIndex: 2, text: "腹內鑄有長篇銘文，記載周王委任毛公輔佐治國的史實。" }
        ]
      },
      {
        roundId: "H04",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "sanpan",
        category: "銅",
        name: "散氏盤（散盤）",
        subtitle: "戰爭契約",
        image: "assets/artifacts/sanpan.png",
        dimensions: [
          { dimName: "朝代", options: ["西周", "漢朝"], correct: "西周" },
          { dimName: "用途", options: ["盥洗接水", "敲擊奏樂"], correct: "盥洗接水" },
          { dimName: "銘文", options: ["戰爭割地契約", "出兵征戰功績"], correct: "戰爭割地契約" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "西周晚期青銅禮器，" },
          { dimIndex: 1, text: "用來承接盥洗流下的水，" },
          { dimIndex: 2, text: "盤底鑄有長篇銘文，記載兩國戰爭後的割地賠償契約。" }
        ]
      },
      {
        roundId: "H05",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "cabbage",
        category: "玉",
        name: "翠玉白菜",
        subtitle: "超高人氣",
        image: "assets/artifacts/cabbage.jpg",
        dimensions: [
          { dimName: "朝代", options: ["清朝", "史前時代"], correct: "清朝" },
          { dimName: "材質與硬度", options: ["硬玉翡翠（6.5–7）", "軟玉（6–6.5）"], correct: "硬玉翡翠（6.5–7）" },
          { dimName: "造型", options: ["白菜與雙昆蟲", "豬首龍身"], correct: "白菜與雙昆蟲" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "清朝玉匠巧雕名品，" },
          { dimIndex: 1, text: "以天然硬玉（翡翠）製成，摩氏硬度達 6.5 至 7，" },
          { dimIndex: 2, text: "順應綠白分色雕成白菜，葉間綴有螽斯與蝗蟲。" }
        ]
      },
      {
        roundId: "H06",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "pigdragon",
        category: "玉",
        name: "玉豬龍",
        subtitle: "圓胖豬龍",
        image: "assets/artifacts/pigdragon.jpg",
        dimensions: [
          { dimName: "朝代", options: ["史前紅山文化", "清朝"], correct: "史前紅山文化" },
          { dimName: "材質與硬度", options: ["軟玉（6–6.5）", "瑪瑙（6.5–7）"], correct: "軟玉（6–6.5）" },
          { dimName: "造型", options: ["豬首龍身", "東坡肉塊"], correct: "豬首龍身" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "史前新石器時代紅山文化禮器，" },
          { dimIndex: 1, text: "材質為天然軟玉，摩氏硬度約 6 至 6.5，" },
          { dimIndex: 2, text: "造型蜷曲如圓環，豎耳皺鼻呈豬首龍身模樣。" }
        ]
      },
      {
        roundId: "H07",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "meatstone",
        category: "玉",
        name: "肉形石",
        subtitle: "層次分明",
        image: "assets/artifacts/meatstone.jpg",
        dimensions: [
          { dimName: "朝代", options: ["清朝", "商朝"], correct: "清朝" },
          { dimName: "材質與硬度", options: ["瑪瑙（6.5–7）", "軟玉（6–6.5）"], correct: "瑪瑙（6.5–7）" },
          { dimName: "造型", options: ["東坡肉塊", "白菜與昆蟲"], correct: "東坡肉塊" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "清朝巧雕玉石名品，" },
          { dimIndex: 1, text: "材質為天然瑪瑙類碧石，摩氏硬度 6.5 至 7，" },
          { dimIndex: 2, text: "利用石頭紋理染色打孔，呈現宛如東坡肉塊的層次。" }
        ]
      },
      {
        roundId: "H08",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "wenwan",
        category: "瓷",
        name: "北宋汝窯青瓷蓮花式溫碗",
        subtitle: "獨特汝窯",
        image: "assets/artifacts/wenwan.png",
        dimensions: [
          { dimName: "朝代", options: ["北宋", "清朝"], correct: "北宋" },
          { dimName: "窯口釉色", options: ["汝窯天青釉", "定窯牙白釉"], correct: "汝窯天青釉" },
          { dimName: "紋理特徵", options: ["自然開片細紋", "無開片・刻劃花紋"], correct: "自然開片細紋" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "北宋時期蓮花式溫碗，" },
          { dimIndex: 1, text: "屬汝窯滿釉天青色青瓷，" },
          { dimIndex: 2, text: "因燒製冷卻時胎釉收縮不同，表面佈滿自然開片細紋。" }
        ]
      },
      {
        roundId: "H09",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "ding_pillow",
        category: "瓷",
        name: "北宋定窯白瓷嬰兒枕",
        subtitle: "定窯白瓷",
        image: "assets/artifacts/ding_pillow.png",
        dimensions: [
          { dimName: "朝代", options: ["北宋", "晉朝"], correct: "北宋" },
          { dimName: "窯口釉色", options: ["定窯牙白釉", "汝窯天青釉"], correct: "定窯牙白釉" },
          { dimName: "紋理特徵", options: ["無開片・刻劃花紋", "自然開片細紋"], correct: "無開片・刻劃花紋" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "北宋時期生活雅器，" },
          { dimIndex: 1, text: "為定窯牙白釉瓷雕塑而成，" },
          { dimIndex: 2, text: "釉面溫潤無開片，塑成俯臥男童且榻座刻劃蓮花雲紋。" }
        ]
      },
      {
        roundId: "H10",
        trackId: "hierarchy",
        scaffoldType: "hierarchy",
        rootLabel: "文物",
        artifactId: "kuaixue",
        category: "書",
        name: "王羲之快雪時晴帖",
        subtitle: "乾隆最愛",
        image: "assets/artifacts/kuaixue.jpg",
        dimensions: [
          { dimName: "朝代", options: ["東晉", "宋朝"], correct: "東晉" },
          { dimName: "書體", options: ["行書", "楷書"], correct: "行書" },
          { dimName: "書寫內容", options: ["雪後放晴問候朋友", "郊外聚會寫詩記事"], correct: "雪後放晴問候朋友" }
        ],
        clueSegments: [
          { dimIndex: 0, text: "東晉書聖王羲之作品，" },
          { dimIndex: 1, text: "以圓勁從容的行書寫就，" },
          { dimIndex: 2, text: "內容是下雪放晴後寫信向朋友問候的短簡，列為三希之首。" }
        ]
      }
    ],
    table: [],
    chart: [],
    science: []
  },

  noviceTrainingRounds: [],

  palaceMissions: [
    {
      id: "P1",
      title: "任務一：武松走鏢（朝代順序）",
      hero: "武松",
      威望: 4,
      targetSchema: "sequence",
      brief: "依圖表結構，按照朝代「先後順序」排列，運送不同朝代的故宮文物共 3 件。",
      artifacts: [
        {
          id: "wenwan",
          name: "蓮花式溫碗",
          subtitle: "獨特汝窯",
          category: "瓷",
          categoryLabel: "瓷器",
          catClass: "cat-porcelain",
          image: "assets/artifacts/wenwan.png",
          text: "宋朝，汝窯青瓷。燒窯冷卻過程中因胎體與釉層收縮不同常出現「開片紋」，此碗佈滿細密裂紋，將製程特點變成舉世知名的獨特紋理。"
        },
        {
          id: "cabbage",
          name: "翠玉白菜",
          subtitle: "超高人氣",
          category: "玉",
          categoryLabel: "玉器",
          catClass: "cat-jade",
          image: "assets/artifacts/cabbage.jpg",
          text: "清朝，翠玉是綠色的翡翠（硬玉），巧匠順應玉石天然綠白分色雕成菜葉，上雕兩隻昆蟲（螽斯、蝗蟲），相傳為清朝瑾妃嫁妝。"
        },
        {
          id: "zuding",
          name: "祖丁鼎",
          subtitle: "最大鼎器",
          category: "銅",
          categoryLabel: "青銅器",
          catClass: "cat-copper",
          image: "assets/artifacts/zuding.jpg",
          text: "商朝，鼎用來烹煮祭祀食物，是現存青銅器中體積與重量極大者，腹內鑄有簡短銘文，係為紀念先人祖父（丁）所鑄。"
        }
      ],
      construction: {
        type: "sequence",
        prompt: "請依朝代時間軸由早到晚排列 3 件文物，並配對正確朝代標籤：",
        slots: [
          { slotLabel: "第一站（最早）", expectedArtifact: "zuding", expectedTag: "商朝" },
          { slotLabel: "第二站（居中）", expectedArtifact: "wenwan", expectedTag: "宋朝" },
          { slotLabel: "第三站（最晚）", expectedArtifact: "cabbage", expectedTag: "清朝" }
        ],
        artifactOptions: [
          { value: "zuding", label: "祖丁鼎" },
          { value: "wenwan", label: "蓮花式溫碗" },
          { value: "cabbage", label: "翠玉白菜" }
        ],
        tagOptions: ["商朝", "宋朝", "清朝"]
      },
      teachableAgent: {
        misconception: "總鏢頭！我剛放大看文物卡，發現「蓮花式溫碗」表面佈滿了密密麻麻的裂紋，而「祖丁鼎」表面還完好無缺！所以溫碗一定是放得最久、年代最老的文物，我這樣排「蓮花式溫碗 ➔ 祖丁鼎 ➔ 翠玉白菜」對不對？",
        followUpNeedEvidence: "可是沒有「裂紋」不就代表比較新嗎？總鏢頭可以根據文物卡裡的「具體朝代先後」和「開片紋真正的原因」，用客觀的語氣教我為什麼嗎？",
        followUpSubjective: "總鏢頭，你好像用到了比較主觀、像形容詞的感嘆字眼耶！說明文要客觀理性，可以改用朝代與製程事實再告訴我一次嗎？",
        successReply: "原來如此！我把「釉面自然開裂（開片紋）」誤當成年代老舊摔破了！依客觀朝代順序確實是「商朝祖丁鼎 ➔ 宋朝蓮花式溫碗 ➔ 清朝翠玉白菜」。謝謝總鏢頭指正！",
        rubric: {
          structureWords: ["順序", "先後", "朝代", "早於", "最早", "其次", "最後"],
          evidenceWords: ["商朝", "宋朝", "清朝", "開片紋", "汝窯", "冷卻", "收縮", "裂紋", "製程"],
          forbiddenSubjective: ["好美", "漂亮", "可愛", "好棒", "感動", "喜歡", "超讚", "厲害"]
        }
      },
      staticExplanation: "【規則解析】本題屬「#1 順序結構」。判斷朝代先後應依據史前➔商➔周➔漢➔唐➔宋➔明➔清的歷史時間軸：祖丁鼎為「商朝」、蓮花式溫碗為「宋朝」、翠玉白菜為「清朝」。溫碗表面的「開片紋」乃汝窯燒製冷卻時的釉面自然開裂現象，不可作為判斷年代比商朝更久的依據。"
    },
    {
      id: "P2",
      title: "任務二：秦瓊走鏢（青銅器階層分類）",
      hero: "秦瓊",
      威望: 5,
      targetSchema: "hierarchy",
      brief: "依階層結構，按青銅器「實際用途」進行單一標準分類，並將 4 件代表文物歸入正確分支。",
      artifacts: [
        {
          id: "maogong",
          name: "毛公鼎",
          subtitle: "鎮宮國寶",
          category: "銅",
          categoryLabel: "青銅器",
          catClass: "cat-copper",
          image: "assets/artifacts/maogong.jpg",
          text: "西周青銅食器，鼎有雙耳三足用來烹煮食物。腹內鑄有 500 字長篇銘文，是目前現存銘文字數最多的青銅器。"
        },
        {
          id: "sanpan",
          name: "散盤（散氏盤）",
          subtitle: "戰爭契約",
          category: "銅",
          categoryLabel: "青銅器",
          catClass: "cat-copper",
          image: "assets/artifacts/sanpan.png",
          text: "西周青銅水器，古代用來承接盥洗時流下的水。盤身兩耳，盤底鑄有 350 字銘文，記載兩國戰爭割地賠償的契約。"
        },
        {
          id: "xizun",
          name: "犧尊",
          subtitle: "活潑酒器",
          category: "銅",
          categoryLabel: "青銅器",
          catClass: "cat-copper",
          image: "assets/artifacts/xizun.jpg",
          text: "戰國青銅酒器。尊為古代盛酒禮器，製成犧牛造型的尊稱為犧尊，牛背上設有小圓蓋可打開注入酒水。"
        },
        {
          id: "zongzhou",
          name: "宗周鐘",
          subtitle: "輝煌戰功",
          category: "銅",
          categoryLabel: "青銅器",
          catClass: "cat-copper",
          image: "assets/artifacts/zongzhou.jpg",
          text: "西周青銅樂器，外觀形似大喇叭般的宗廟編鐘，係周王祭祀典禮時敲擊奏樂所用，鐘身鑄有 123 字銘文。"
        }
      ],
      construction: {
        type: "hierarchy",
        rootLabel: "青銅器（依「實際用途」分類）",
        branches: [
          { branchLabel: "食器（烹煮）", expectedArtifact: "maogong" },
          { branchLabel: "水器（接水）", expectedArtifact: "sanpan" },
          { branchLabel: "酒器（盛酒）", expectedArtifact: "xizun" },
          { branchLabel: "樂器（奏樂）", expectedArtifact: "zongzhou" }
        ],
        artifactOptions: [
          { value: "maogong", label: "毛公鼎" },
          { value: "sanpan", label: "散盤" },
          { value: "xizun", label: "犧尊" },
          { value: "zongzhou", label: "宗周鐘" }
        ]
      },
      teachableAgent: {
        misconception: "總鏢頭！我整理秦瓊這張階層圖時，發現毛公鼎和散盤都有好幾百字銘文！所以我決定把青銅器分成「烹煮類、盛酒類、有銘文類」三個平行分支，這樣把有刻字的放一起是不是很聰明？",
        followUpNeedEvidence: "咦？為什麼不能把「有銘文類」跟「烹煮類」擺在同一層？它們哪裡衝突了呢？請總鏢頭用階層分類的原則教我！",
        followUpSubjective: "總鏢頭別用情緒化的字眼批評我啦，請用「分類標準」跟「器物用途」的客觀邏輯說明給我聽！",
        successReply: "懂了！同一個階層必須遵守「單一分類標準」且彼此互斥！「烹煮、接水、盛酒、奏樂」都是依【用途】分類；「有銘文」則是依【表面刻字特徵】，擺在一起會導致毛公鼎和散盤同時跨兩個類別！",
        rubric: {
          structureWords: ["分類標準", "階層", "標準", "用途", "互斥", "平行", "重疊", "混淆"],
          evidenceWords: ["銘文", "刻字", "烹煮", "接水", "毛公鼎", "散盤", "食器", "水器"],
          forbiddenSubjective: ["笨", "蠢", "好笑", "漂亮", "超酷", "喜歡"]
        }
      },
      staticExplanation: "【規則解析】本題屬「#2 階層結構」。階層分類的首要邏輯為「同一層級必須使用單一且互斥的分類標準」。青銅器按「用途」可分為烹煮（毛公鼎）、接水（散盤）、盛酒（犧尊）、奏樂（宗周鐘）四類；若混入「有無銘文」會造成分類標準雙重混雜與歸類重疊。"
    },
    {
      id: "P3",
      title: "任務三：尉遲恭走鏢（玉器雙維度表格）",
      hero: "尉遲恭",
      威望: 6,
      targetSchema: "table",
      brief: "依雙維度表格，交叉比較玉器的「材質成分、造型與摩氏硬度」，判別客棧流傳的硬度傳聞是否矛盾。",
      artifacts: [
        {
          id: "cabbage",
          name: "翠玉白菜",
          subtitle: "超高人氣",
          category: "玉",
          categoryLabel: "玉器",
          catClass: "cat-jade",
          image: "assets/artifacts/cabbage.jpg",
          text: "清朝硬玉（翡翠），摩氏硬度高達 6.5～7，高於一般玻璃（硬度 6）。雕成白菜菜葉並附有螽斯、蝗蟲造型。"
        },
        {
          id: "pigdragon",
          name: "玉豬龍",
          subtitle: "圓胖豬龍",
          category: "玉",
          categoryLabel: "玉器",
          catClass: "cat-jade",
          image: "assets/artifacts/pigdragon.jpg",
          text: "史前時代軟玉，摩氏硬度約 6～6.5，不易被玻璃刮傷。造型為蜷著身體的嬰兒龍，皺皺鼻子像圓滾滾的小豬。"
        },
        {
          id: "meatstone",
          name: "肉形石",
          subtitle: "層次分明",
          category: "玉",
          categoryLabel: "玉器",
          catClass: "cat-jade",
          image: "assets/artifacts/meatstone.jpg",
          text: "清朝瑪瑙類（碧石），摩氏硬度約 6.5～7，呈現東坡肉般的層次造型，並非傳統定義之軟玉或硬玉。"
        }
      ],
      construction: {
        type: "table",
        columns: ["翠玉白菜", "玉豬龍", "肉形石"],
        rows: [
          {
            dim: "材質分類",
            cells: [
              { expected: "硬玉(翡翠)", options: ["硬玉(翡翠)", "軟玉", "瑪瑙"] },
              { expected: "軟玉", options: ["硬玉(翡翠)", "軟玉", "瑪瑙"] },
              { expected: "瑪瑙", options: ["硬玉(翡翠)", "軟玉", "瑪瑙"] }
            ]
          },
          {
            dim: "摩氏硬度",
            cells: [
              { expected: "6.5～7", options: ["6.5～7", "6～6.5", "4～5"] },
              { expected: "6～6.5", options: ["6.5～7", "6～6.5", "4～5"] },
              { expected: "6.5～7", options: ["6.5～7", "6～6.5", "4～5"] }
            ]
          },
          {
            dim: "造型類別",
            cells: [
              { expected: "菜", options: ["菜", "龍", "肉"] },
              { expected: "龍", options: ["菜", "龍", "肉"] },
              { expected: "肉", options: ["菜", "龍", "肉"] }
            ]
          }
        ]
      },
      teachableAgent: {
        misconception: "總鏢頭！我在客棧聽到一個說法：「玻璃的摩氏硬度是 6，既然翠玉白菜跟玉豬龍都是玉器，那材質一定都一樣，而且用硬度 6 的玻璃就能把翠玉白菜刮出痕跡！」這個情報應該是真的吧？",
        followUpNeedEvidence: "可是玻璃不是很硬嗎？總鏢頭可以對照表格裡的「材質」和「摩氏硬度數值」，告訴我這兩件玉器跟玻璃比起來到底誰比較硬、材質又有什麼不同嗎？",
        followUpSubjective: "總鏢頭，請盡量避免使用個人喜好或感嘆詞，用表格中的材質名稱與摩氏硬度數字來說明比較有說服力喔！",
        successReply: "太清楚了！查表交叉對照後發現兩處錯誤：第一，翠玉白菜是「硬玉（6.5–7）」而玉豬龍是「軟玉（6–6.5）」，材質並不相同；第二，兩者硬度都大於或等於玻璃（6），所以玻璃無法刮傷翠玉白菜！",
        rubric: {
          structureWords: ["表格", "比較", "維度", "相較於", "不同", "差異", "交叉"],
          evidenceWords: ["硬玉", "軟玉", "6.5", "7", "6", "摩氏硬度", "玻璃", "翠玉白菜", "玉豬龍"],
          forbiddenSubjective: ["超像", "好好吃", "好想吃", "漂亮", "很美", "喜歡"]
        }
      },
      staticExplanation: "【規則解析】本題屬「#3 表格結構」。透過多維度表格交叉比對可知：(1) 翠玉白菜材質為硬玉（翡翠），玉豬龍為軟玉，兩者成分與硬度不同；(2) 玻璃摩氏硬度為 6，翠玉白菜硬度高達 6.5–7，大於玻璃硬度，故玻璃無法刮傷翠玉白菜。"
    },
    {
      id: "P4",
      title: "任務四：孫武走鏢（統計圖數量判讀）",
      hero: "孫武",
      威望: 4,
      targetSchema: "chart",
      brief: "依統計長條圖判讀甲、乙兩位藏家的瓷器與書法件數，找出「擁有文物總數最少」那一人的所有文物。",
      artifacts: [
        {
          id: "wenwan",
          name: "蓮花式溫碗（乙之瓷器）",
          subtitle: "獨特汝窯",
          category: "瓷",
          categoryLabel: "瓷器",
          catClass: "cat-porcelain",
          image: "assets/artifacts/wenwan.png",
          text: "宋朝汝窯青瓷，為藏家「乙」所擁有的唯一一件瓷器文物（對應統計圖乙組的瓷器柱高度：1 件）。"
        },
        {
          id: "lanting",
          name: "蘭亭序・宋拓定武蘭亭真本（乙之書法1）",
          subtitle: "第一行書",
          category: "書",
          categoryLabel: "書法",
          catClass: "cat-calligraphy",
          image: "assets/artifacts/lanting.jpg",
          text: "東晉王羲之〈蘭亭序〉行書作品，記述與友人在蘭亭聚會寫詩的感懷。此件與《快雪時晴帖》同屬藏家「乙」的書法收藏。"
        },
        {
          id: "kuaixue",
          name: "快雪時晴帖（乙之書法2）",
          subtitle: "乾隆最愛",
          category: "書",
          categoryLabel: "書法",
          catClass: "cat-calligraphy",
          image: "assets/artifacts/kuaixue.jpg",
          text: "東晉王羲之行書短簡，內容為雪後放晴問候朋友的信件，被乾隆譽為「三希」之首。為藏家「乙」擁有的第二件書法作品。"
        }
      ],
      construction: {
        type: "chart",
        chartSvg: `<svg viewBox="0 0 360 190" width="100%" height="175" xmlns="http://www.w3.org/2000/svg">
          <rect width="360" height="190" fill="#FFFFFF" rx="6"/>
          <line x1="50" y1="20" x2="50" y2="145" stroke="#1E242B" stroke-width="2"/>
          <line x1="50" y1="145" x2="330" y2="145" stroke="#1E242B" stroke-width="2"/>
          <text x="16" y="88" font-size="11" fill="#4A5568" transform="rotate(-90 16,88)" text-anchor="middle">文物數量(件)</text>
          <line x1="50" y1="120" x2="325" y2="120" stroke="#E2E8F0" stroke-dasharray="3,3"/><text x="38" y="124" font-size="11" text-anchor="end">1</text>
          <line x1="50" y1="95" x2="325" y2="95" stroke="#E2E8F0" stroke-dasharray="3,3"/><text x="38" y="99" font-size="11" text-anchor="end">2</text>
          <line x1="50" y1="70" x2="325" y2="70" stroke="#E2E8F0" stroke-dasharray="3,3"/><text x="38" y="74" font-size="11" text-anchor="end">3</text>
          <line x1="50" y1="45" x2="325" y2="45" stroke="#E2E8F0" stroke-dasharray="3,3"/><text x="38" y="49" font-size="11" text-anchor="end">4</text>
          <line x1="50" y1="20" x2="325" y2="20" stroke="#E2E8F0" stroke-dasharray="3,3"/><text x="38" y="24" font-size="11" text-anchor="end">5</text>
          <rect x="85" y="95" width="34" height="50" fill="#1D5B79"/><text x="102" y="89" font-size="11" text-anchor="middle" fill="#1D5B79" font-weight="bold">2</text>
          <text x="102" y="160" font-size="11" text-anchor="middle">瓷器</text>
          <rect x="128" y="20" width="34" height="125" fill="#9E2A2B"/><text x="145" y="15" font-size="11" text-anchor="middle" fill="#9E2A2B" font-weight="bold">5</text>
          <text x="145" y="160" font-size="11" text-anchor="middle">書法</text>
          <text x="123" y="178" font-size="12" text-anchor="middle" font-weight="bold">藏家 甲</text>
          <rect x="215" y="120" width="34" height="25" fill="#1D5B79"/><text x="232" y="114" font-size="11" text-anchor="middle" fill="#1D5B79" font-weight="bold">1</text>
          <text x="232" y="160" font-size="11" text-anchor="middle">瓷器</text>
          <rect x="258" y="95" width="34" height="50" fill="#9E2A2B"/><text x="275" y="89" font-size="11" text-anchor="middle" fill="#9E2A2B" font-weight="bold">2</text>
          <text x="275" y="160" font-size="11" text-anchor="middle">書法</text>
          <text x="253" y="178" font-size="12" text-anchor="middle" font-weight="bold">藏家 乙</text>
        </svg>`,
        fields: [
          { label: "甲之文物總數", expected: "7件", options: ["2件", "5件", "7件"] },
          { label: "乙之文物總數", expected: "3件", options: ["2件", "3件", "4件"] },
          { label: "應運送哪一人", expected: "乙（瓷器1+書法2）", options: ["甲（瓷器2+書法5）", "乙（瓷器1+書法2）", "兩人一樣多"] }
        ]
      },
      teachableAgent: {
        misconception: "總鏢頭！任務說要運送「擁有文物總數最少那一人」，我數了一下長條圖：甲有瓷器和書法共 2 根柱子，乙也有瓷器和書法共 2 根柱子，兩人明明都有 2 類文物一樣多，怎麼分出誰最少？",
        followUpNeedEvidence: "咦，柱子的種類數量不是重點嗎？總鏢頭可以教我怎麼看「縱軸高度」並算出甲和乙的「總件數」差別嗎？",
        followUpSubjective: "總鏢頭，這樣說太籠統了，請用縱軸的明確數字計算給我看好嗎？",
        successReply: "啊！我忘記看「縱軸的數值高度」，只去數橫軸有幾根柱子了！甲是 2+5=7 件，乙是 1+2=3 件，所以總數最少的是乙（3件）！我立刻把乙的 1 件瓷器跟 2 件書法裝車！",
        rubric: {
          structureWords: ["縱軸", "高度", "總數", "合計", "相加", "統計", "比較", "最少"],
          evidenceWords: ["7", "3", "1", "2", "5", "甲", "乙", "瓷器", "書法"],
          forbiddenSubjective: ["好笨", "隨便", "好煩", "漂亮", "棒"]
        }
      },
      staticExplanation: "【規則解析】本題屬「#4 統計結構」。判讀分組長條圖時，橫軸僅代表「類別（瓷器、書法）」，實際數量須讀取縱軸數值並加總：甲共 2+5=7 件，乙共 1+2=3 件，因此數量最少者為藏家乙。"
    }
  ],

  capExamItems: [
    {
      id: "E1",
      title: "【仿會考科普閱讀】臺灣四大茶類發酵程度與製程對照",
      domainTag: "會考跨領域・生活科普（對應 #3 表格結構）",
      targetSchema: "table",
      passageSentences: [
        { id: "e1_s1", text: "茶葉的風味與湯色，主要取決於製茶過程中「發酵程度」的差異與「殺菁」時機的早晚。" },
        { id: "e1_s2", text: "不發酵茶（發酵度 0%）如綠茶，採摘後不經萎凋即直接高溫殺菁，以阻止酵素氧化，因此保留最多的兒茶素與翠綠茶湯。" },
        { id: "e1_s3", text: "部分發酵茶（發酵度約 15%～70%）涵蓋包種茶、烏龍茶與東方美人茶，製程需先萎凋、搖菁促進葉緣發酵，再進行殺菁與揉捻。" },
        { id: "e1_s4", text: "全發酵茶（發酵度 80%～100%）如紅茶，在採摘萎凋揉捻後直接進入足時發酵，完全不經高溫殺菁步驟，使茶多酚充分轉化為茶紅素與茶黃素。" },
        { id: "e1_s5", text: "至於後發酵茶如普洱茶，則先殺菁抑制初期酵素，再透過微生物進行長期濕熱發酵。" }
      ],
      diagramHtml: `
        <div style="font-size:12.5px; font-weight:700; margin-bottom:6px; color:#1D5B79;">【表一】茶葉分類與製程特性摘要表</div>
        <table class="construct-table">
          <thead>
            <tr><th>茶類分類</th><th>發酵程度</th><th>是否經高溫殺菁</th><th>代表茶品</th></tr>
          </thead>
          <tbody>
            <tr><td>不發酵茶</td><td>0%</td><td>是（採後立即殺菁）</td><td>碧螺春、龍井（綠茶）</td></tr>
            <tr><td>部分發酵茶</td><td>15%～70%</td><td>是（發酵後殺菁定型）</td><td>文山包種、凍頂烏龍、東方美人</td></tr>
            <tr><td>全發酵茶</td><td>80%～100%</td><td>否（不經殺菁）</td><td>日月潭紅玉、阿薩姆（紅茶）</td></tr>
            <tr><td>後發酵茶</td><td>微生物發酵</td><td>是（先殺菁後發酵）</td><td>普洱茶</td></tr>
          </tbody>
        </table>
      `,
      question: "根據上文與【表一】，阿明想從未經「高溫殺菁」的茶葉中挑選一款來研究茶紅素生成，下列何者推論最為正確？",
      options: [
        { key: "A", text: "應挑選文山包種茶，因為它屬於部分發酵茶且不需殺菁。" },
        { key: "B", text: "應挑選日月潭紅玉（紅茶），因為全發酵茶不經殺菁即可轉化茶紅素。" },
        { key: "C", text: "應挑選普洱茶，因為它透過微生物長期發酵且完全不經殺菁。" },
        { key: "D", text: "應挑選碧螺春，因為發酵度 0% 代表不需要任何高溫加工步驟。" }
      ],
      correctOption: "B",
      evidenceSentenceId: "e1_s4",
      rookieMisconception: "總鏢頭！我覺得這題應該選 (D) 或 (C) 耶！因為「碧螺春」是不發酵茶（0%），感覺最天然不用加熱；而且「普洱茶」是靠微生物發酵的，應該也不用殺菁吧？我這樣對照表格對嗎？",
      followUpNeedEvidence: "咦，所以發酵度 0% 不代表沒殺菁嗎？總鏢頭可以幫我點出左邊文章的「證據句子」，再對照表格【是否經高溫殺菁】那一欄教我分辨嗎？",
      followUpSubjective: "總鏢頭，請改用表格中各茶類的「發酵度」和「是否殺菁」事實來告訴我，不要用感覺猜測喔！",
      successReply: "抓到關鍵了！原來「不發酵（0%）」反而要「立即高溫殺菁」才能阻止發酵，普洱茶也是「先殺菁後發酵」；只有全發酵的紅茶（日月潭紅玉）完全「否（不經殺菁）」，所以答案是 (B)！",
      rubric: {
        structureWords: ["表格", "交叉", "欄位", "是否", "高溫殺菁", "對照"],
        evidenceWords: ["紅茶", "全發酵", "不經殺菁", "否", "0%", "綠茶", "普洱", "先殺菁", "茶紅素"],
        forbiddenSubjective: ["好喝", "我愛喝", "感覺", "隨便"]
      },
      staticExplanation: "【會考遷移解析】本題對應《鏢行天下》「#3 表格結構（尉遲恭）」的多維度交集判讀：須同時比對「發酵程度」與「是否經高溫殺菁」兩欄。綠茶（立即殺菁）、部分發酵茶（發酵後殺菁）、普洱茶（先殺菁後發酵）皆經高溫殺菁；唯有全發酵茶（紅茶）不經殺菁，故選 (B)。"
    },
    {
      id: "E2",
      title: "【仿會考文轉圖】古籍中的傳統樂器「八音」分類體系",
      domainTag: "會考國語文・文轉圖階層題（對應 #2 階層結構）",
      targetSchema: "hierarchy",
      passageSentences: [
        { id: "e2_s1", text: "中國古代依樂器的「製作材料」而非演奏方式，將樂器統稱為「八音」，分別為金、石、土、革、絲、木、匏、竹八類。" },
        { id: "e2_s2", text: "其中，「金」指青銅鑄造之鐘鎛（如宗周鐘）；「石」指玉石琢磨而成的磬；「土」為陶土燒製的塤。" },
        { id: "e2_s3", text: "「革」以動物皮革蒙面，如鼓；「絲」以蠶絲為弦，如琴、瑟；「木」以木料雕刻，如敔、柷。" },
        { id: "e2_s4", text: "而「匏」指葫蘆製成氣室的笙、竽；「竹」則指竹管鑽孔吹奏的簫、笛。" }
      ],
      diagramHtml: `
        <div style="font-size:12.5px; font-weight:700; margin-bottom:8px; color:#1D5B79;">請判斷哪一張階層樹狀圖符合「八音」分類邏輯：</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:12px;">
          <div style="border:1px solid #CBD5E1; padding:8px; border-radius:6px; background:#F8FAFC;">
            <strong>【圖甲】八音（依材料）</strong><br/>
            ├─ 植物類：木、竹、匏<br/>
            ├─ 礦石金屬：金、石、土<br/>
            └─ 動物來源：革（皮）、絲（蠶絲）
          </div>
          <div style="border:1px solid #CBD5E1; padding:8px; border-radius:6px; background:#F8FAFC;">
            <strong>【圖乙】八音（依材料）</strong><br/>
            ├─ 吹奏類：笙（匏）、笛（竹）<br/>
            ├─ 彈撥類：琴（絲）<br/>
            └─ 敲擊類：鐘（金）、鼓（革）
          </div>
          <div style="border:1px solid #CBD5E1; padding:8px; border-radius:6px; background:#F8FAFC;">
            <strong>【圖丙】八音（材料→代表樂器）</strong><br/>
            ├─ 絲：古琴、瑟<br/>
            ├─ 竹：簫、古箏<br/>
            └─ 匏：陶塤、竽
          </div>
          <div style="border:1px solid #CBD5E1; padding:8px; border-radius:6px; background:#F8FAFC;">
            <strong>【圖丁】八音（依音色）</strong><br/>
            ├─ 清脆：金、石<br/>
            └─ 低沉：革、土
          </div>
        </div>
      `,
      question: "若依據上文對「八音」的定義與歸類進行上位整理，【圖甲】至【圖丁】中哪一張階層圖的「分類邏輯與實例歸屬」完全正確？",
      options: [
        { key: "A", text: "【圖甲】，因為所有子類都緊扣「製作材料來源」且歸屬無誤。" },
        { key: "B", text: "【圖乙】，因為吹奏、彈撥、敲擊最能清楚區分八音的演奏方式。" },
        { key: "C", text: "【圖丙】，因為古箏與陶塤都準確放進對應的竹類與匏類中。" },
        { key: "D", text: "【圖丁】，因為清脆與低沉是古代八音最主要的分群標準。" }
      ],
      correctOption: "A",
      evidenceSentenceId: "e2_s1",
      rookieMisconception: "總鏢頭！我覺得【圖乙】把吹奏、彈撥、敲擊分出來超清楚的，應該選 (B) 才對吧？為什麼不照演奏方式分類呢？",
      followUpNeedEvidence: "嗯？可是【圖乙】也有寫出匏、竹、絲、金、革呀！請問這跟內文第一句規定的「分類標準」有什麼衝突嗎？",
      followUpSubjective: "總鏢頭，請依內文提到的「分類標準」客觀說明【圖乙】哪裡不符合喔！",
      successReply: "明白了！內文第一句明講是「依製作材料而非演奏方式」，【圖乙】偷偷把標準換成吹奏/彈撥/敲擊就犯了標準衝突；【圖丙】把陶塤（土）放進匏類也是錯的；唯有【圖甲】完全遵守材料上位標準！",
      rubric: {
        structureWords: ["分類標準", "階層", "材料", "標準", "一致", "定義"],
        evidenceWords: ["製作材料", "非演奏方式", "圖甲", "圖乙", "演奏", "植物", "動物", "礦石"],
        forbiddenSubjective: ["好聽", "漂亮", "超讚", "感覺"]
      },
      staticExplanation: "【會考遷移解析】本題對應《鏢行天下》「#2 階層結構（秦瓊）」的單一分類標準原則：首句明定「依製作材料而非演奏方式」，故圖乙（演奏方式）與圖丁（音色）均違反標準；圖丙則將「陶塤（土）」錯置於匏類與「古箏（絲）」錯置於竹類；唯圖甲符合材料屬性上位分類，選 (A)。"
    },
    {
      id: "E3",
      title: "【仿會考程序說明】傳統藍染「打靛與建藍」五道工序",
      domainTag: "會考跨領域・工藝程序（對應 #1 順序結構）",
      targetSchema: "sequence",
      passageSentences: [
        { id: "e3_s1", text: "客家與臺灣傳統大菁藍染須先完成「打靛（製成泥狀藍靛）」與「建藍（發酵還原成染液）」兩大階段。" },
        { id: "e3_s2", text: "首先將大菁葉片浸入水池中「浸泡發酵」約 24 小時，使葉中靛苷溶出；接著撈除腐葉，在藍水中加入熟石灰（鹼劑），進行長時間劇烈攪拌「打藍」，讓空氣與水充分接觸氧化。" },
        { id: "e3_s3", text: "待泡沫消退並「沉澱濾水」後，即獲得深藍色的泥狀藍靛；然而藍靛不溶於水，尚無法直接染色。" },
        { id: "e3_s4", text: "必須進入「建藍」步驟：在藍靛中加入米酒、麥芽糖與草木灰水，使厭氧菌將靛藍還原成黃綠色的「隱色體」，方能浸染布料。" },
        { id: "e3_s5", text: "最後將染布取出「接觸空氣氧化」，布面才會由黃綠色轉變為深邃穩定的藍色。" }
      ],
      diagramHtml: `
        <div style="font-size:12.5px; font-weight:700; margin-bottom:8px; color:#1D5B79;">【藍染核心工序流程圖】</div>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; font-size:11.5px; flex-wrap:wrap;">
          <span style="background:#EBF5FA; border:1px solid #1D5B79; padding:5px 8px; border-radius:4px;">① 大菁浸泡</span>➔
          <span style="background:#EBF5FA; border:1px solid #1D5B79; padding:5px 8px; border-radius:4px;">② 加石灰打藍</span>➔
          <span style="background:#EBF5FA; border:1px solid #1D5B79; padding:5px 8px; border-radius:4px;">③ 沉澱得藍靛</span>➔
          <span style="background:#FEF3C7; border:1px solid #D97706; padding:5px 8px; border-radius:4px; font-weight:700;">④ 建藍(還原為黃綠液)</span>➔
          <span style="background:#EBF5FA; border:1px solid #1D5B79; padding:5px 8px; border-radius:4px;">⑤ 取出氧化成藍色</span>
        </div>
      `,
      question: "某體驗工坊學員把洗淨的白布「直接」放進剛從第 ③ 步驟沉澱撈出的泥狀藍靛水盆中浸泡，取出後卻發現水一沖就全部掉色。依據文本與流程圖，其失敗最主要的原因為何？",
      options: [
        { key: "A", text: "第 ① 步驟大菁浸泡時間超過 24 小時，導致藍色色素流失。" },
        { key: "B", text: "跳過了第 ④ 步驟的「建藍還原」，藍靛不溶於水無法深入布料纖維。" },
        { key: "C", text: "第 ② 步驟加入了過多熟石灰，使布料表面無法接觸空氣氧化。" },
        { key: "D", text: "染色完成後未馬上重新加入草木灰水進行浸泡。" }
      ],
      correctOption: "B",
      evidenceSentenceId: "e3_s3",
      rookieMisconception: "總鏢頭！藍靛都已經是深藍色的泥狀了，拿來泡白布應該就能直接染上藍色才對啊！之所以掉色，是不是因為第 ① 步大菁浸泡太久選 (A) 呀？",
      followUpNeedEvidence: "不對嗎？那藍靛明明就是藍色的，為什麼不能直接把布放進去染？總鏢頭可以指出文本第 ③ 句跟第 ④ 句裡的關鍵限制教我嗎？",
      followUpSubjective: "總鏢頭請不要用感嘆詞，用順序流程裡「藍靛溶解度」與「建藍步驟」的因果說明給我看！",
      successReply: "喔！！原來藍靛「不溶於水」，一定要先經過第 ④ 步驟「建藍還原成黃綠色隱色體」溶進水裡並滲入纖維，第 ⑤ 步接觸空氣氧化後才不會掉色！跳過步驟 ④ 就會失敗，答案是 (B)！",
      rubric: {
        structureWords: ["步驟", "順序", "先", "才能", "跳過", "流程"],
        evidenceWords: ["建藍", "還原", "不溶於水", "隱色體", "黃綠", "滲入", "第④", "步驟4"],
        forbiddenSubjective: ["好美", "真可惜", "好笨", "超美"]
      },
      staticExplanation: "【會考遷移解析】本題對應《鏢行天下》「#1 順序結構（武松）」的因果不可逆條件：第 ③ 步得到的藍靛不溶於水，必須經過第 ④ 步「建藍」還原成可溶的隱色體才能染著纖維，跳過步驟 ④ 將導致無法上色，故選 (B)。"
    },
    {
      id: "E4",
      title: "【仿會考統計判讀】國中生課外閱讀文體偏好與雙週閱讀時數",
      domainTag: "會考社會統計・圖表判讀（對應 #4 統計結構）",
      targetSchema: "chart",
      passageSentences: [
        { id: "e4_s1", text: "某國中圖書館針對七年級（共 200 人）與八年級（共 200 人）學生進行「最常閱讀的課外讀物文體」與「近兩週累積平均閱讀時數」調查。" },
        { id: "e4_s2", text: "調查將文本分為記敘故事（小說／散文）、科普說明（百科／自然雜誌）與圖像漫畫三類，並繪製人數分佈與雙週平均閱讀時數統計圖（見圖二）。" },
        { id: "e4_s3", text: "圖書館主任提醒閱讀報告時須留意：「各類閱讀人數（柱高）」與「每位讀者的平均投入時數（折線數值）」屬於不同縱軸單位，不可混為一談。" }
      ],
      diagramHtml: `
        <div style="font-size:12.5px; font-weight:700; margin-bottom:6px; color:#1D5B79;">【圖二】七、八年級各文體偏好人數統計圖（每校級樣本各 200 人）</div>
        <svg viewBox="0 0 380 175" width="100%" height="165" xmlns="http://www.w3.org/2000/svg">
          <rect width="380" height="175" fill="#F8FAFC" rx="6"/>
          <line x1="48" y1="18" x2="48" y2="135" stroke="#1E242B" stroke-width="1.8"/>
          <line x1="48" y1="135" x2="360" y2="135" stroke="#1E242B" stroke-width="1.8"/>
          <text x="40" y="138" font-size="10" text-anchor="end">0</text>
          <text x="40" y="99" font-size="10" text-anchor="end">40</text>
          <text x="40" y="60" font-size="10" text-anchor="end">80</text>
          <text x="40" y="21" font-size="10" text-anchor="end">120</text>
          <line x1="48" y1="96" x2="355" y2="96" stroke="#CBD5E1" stroke-dasharray="3,3"/>
          <line x1="48" y1="57" x2="355" y2="57" stroke="#CBD5E1" stroke-dasharray="3,3"/>
          <line x1="48" y1="18" x2="355" y2="18" stroke="#CBD5E1" stroke-dasharray="3,3"/>
          <!-- 七年級(藍) / 八年級(紅) -->
          <rect x="68" y="67" width="26" height="68" fill="#1D5B79"/><text x="81" y="62" font-size="10" text-anchor="middle" font-weight="bold">70</text>
          <rect x="98" y="47" width="26" height="88" fill="#9E2A2B"/><text x="111" y="42" font-size="10" text-anchor="middle" font-weight="bold">90</text>
          <text x="96" y="152" font-size="11" text-anchor="middle">記敘故事</text>
          <rect x="168" y="106" width="26" height="29" fill="#1D5B79"/><text x="181" y="101" font-size="10" text-anchor="middle" font-weight="bold">30</text>
          <rect x="198" y="77" width="26" height="58" fill="#9E2A2B"/><text x="211" y="72" font-size="10" text-anchor="middle" font-weight="bold">60</text>
          <text x="196" y="152" font-size="11" text-anchor="middle">科普說明</text>
          <rect x="268" y="38" width="26" height="97" fill="#1D5B79"/><text x="281" y="33" font-size="10" text-anchor="middle" font-weight="bold">100</text>
          <rect x="298" y="86" width="26" height="49" fill="#9E2A2B"/><text x="311" y="81" font-size="10" text-anchor="middle" font-weight="bold">50</text>
          <text x="296" y="152" font-size="11" text-anchor="middle">圖像漫畫</text>
          <rect x="240" y="6" width="10" height="10" fill="#1D5B79"/><text x="254" y="15" font-size="10">七年級(200人)</text>
          <rect x="318" y="6" width="10" height="10" fill="#9E2A2B"/><text x="332" y="15" font-size="10">八年級(200人)</text>
        </svg>
        <div style="font-size:12px; color:#4A5568; margin-top:4px;">註：補充統計顯示「科普說明類」讀者的雙週平均閱讀時數（12 小時）高於「圖像漫畫類」（5 小時）。</div>
      `,
      question: "根據【圖二】與附註資訊，下列哪一項解讀完全符合統計數據事實？",
      options: [
        { key: "A", text: "從七年級到八年級，偏好「科普說明」的人數成長幅度（倍數）高於「記敘故事」。" },
        { key: "B", text: "七年級喜歡閱讀「圖像漫畫」的總閱讀時數必定比八年級讀「科普說明」的總時數更多。" },
        { key: "C", text: "八年級閱讀「科普說明」的人數（60人）比閱讀「圖像漫畫」的人數（50人）更少。" },
        { key: "D", text: "全校七、八年級合計起來，閱讀「科普說明」的總人數比「圖像漫畫」多。" }
      ],
      correctOption: "A",
      evidenceSentenceId: "e4_s3",
      rookieMisconception: "總鏢頭！我看【圖二】七年級看「圖像漫畫」有 100 人，人數最多！所以七年級讀漫畫的總時數一定比八年級讀科普的總時數高很多，答案選 (B) 沒錯吧？",
      followUpNeedEvidence: "咦？(B) 為什麼錯？100 人不是比 60 人多很多嗎？總鏢頭可以幫我算一下「人數 × 雙週平均時數」，再比對 (A) 的成長倍數教我看嗎？",
      followUpSubjective: "總鏢頭，統計判讀要靠實際乘積與倍數運算喔，請把關鍵數字寫出來教我！",
      successReply: "天啊差點掉入陷阱！(B) 錯在把人數當總時數：七年級漫畫 100人×5小時=500小時，八年級科普 60人×12小時=720小時，其實是科普總時數更高！而 (A) 科普人數從 30 人增至 60 人成長 100%（翻倍），確實高於記敘故事的 70→90 人，答案是 (A)！",
      rubric: {
        structureWords: ["縱軸", "單位", "平均時數", "人數", "倍數", "總時數", "比較", "成長"],
        evidenceWords: ["500", "720", "100", "60", "30", "12", "5", "倍", "翻倍", "70", "90"],
        forbiddenSubjective: ["漫畫不好", "好棒", "太厲害", "無聊"]
      },
      staticExplanation: "【會考遷移解析】本題對應《鏢行天下》「#4 統計結構（孫武）」的複合單位運算：(A) 科普說明由 30 人增至 60 人（成長 100%），高於記敘故事（70→90人，約 28.6%），正確；(B) 漫畫總時數 100×5=500 小時低於八年級科普 60×12=720 小時；(C) 60>50；(D) 科普共 90 人少於漫畫共 150 人。"
    }
  ]
};

// 過渡相容：noviceTrainingRounds 直接指向階層館陣列
window.PLATFORM_DATA.noviceTrainingRounds = window.PLATFORM_DATA.noviceTrackItems.hierarchy;
