export interface PhotoItem {
  id: string;
  src: string;
  caption: string;
}

export const JANANI = {
  name: "Janani",
  tamilName: "ஜனனி",
  birthDate: "2006-07-29",
  age: 20,
};

export const CONTENT = {
  // ── Gate Screen ──
  gate: {
    line1: "Oru Special Naalu...",
    line2: "Oru Special Person-ukkaaga...",
    line3: "Oru Annan Manasaara Seitha Siru Parisu.",
    cta: "Open My Surprise ✨",
  },

  // ── Countdown ──
  countdown: {
    waiting: "Janani-oda Birthday Countdown",
    subtitle: "29th July, Midnight 12:00 AM varaikkum porumaiyaa kaathiru...",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    preview: "Preview Now",
  },

  // ── Birthday Reveal (after midnight) ──
  reveal: {
    badge: "29 July · 20th Birthday",
    title: "Happy Birthday, Janani ✨",
    kavithai: [
      "உதிரத்தில் உதிக்காத உறவொன்று வந்ததே,",
      "இதயத்தின் ஓரத்தில் தங்கை எனும் சொல் தந்ததே.",
      "நீ வந்த பின் வாழ்வில் ஒரு அழகு சேர்ந்ததே,",
      "உன் புன்னகையில் இந்த உலகமே பூத்ததே.",
    ],
  },

  // ── Who Is Janani ──
  whoIsJanani: {
    tag: "Nee Yaaru-nna Kekkuraanga?",
    title: "Janani.",
    lines: [
      "En life-la God kudutha unexpected-aana beautiful gift.",
      "Rathathula porakala... aanaa anpula porandha en thangachi.",
      "Oru smile-la surroundings-aye bright-ah maathiduvaa.",
      "Oru paarvai-la \"ella problemum solvable thaan\" nu confidence varum.",
    ],
  },

  // ── Her Smile ──
  herSmile: {
    kavithai: [
      "கவலைகள் மறக்கும் உன் அழகிய சிரிப்பு,",
      "கடவுள் தந்த உன்னதப் பாசத்தின் வெளிப்பு.",
      "நீ சிரிக்கும் போது உலகமே நின்று பார்க்கும்,",
      "அந்த புன்னகை ஆயிரம் வார்த்தைகளைப் பேசும்.",
    ],
    tanglish: "Un smile verum expression illa Janani... adhu oru healing power. Nee happy-ah irukkura varaikkum, un Annan-um happy thaan.",
  },

  // ── Her Strength ──
  herStrength: {
    kavithai: [
      "கனவுகள் யாவும் நிஜமாய் மாறட்டும்,",
      "தன்னம்பிக்கை தீபம் உன்னுள் எரியட்டும்.",
      "எத்தனை தடைகள் வந்து நின்றாலும்,",
      "உன் வலிமை முன்னால் அவை தூள் ஆகட்டும்.",
    ],
    tanglish: "Life-la endha path vandhalum, un confidence-a mattum eppovum lose pannaadhe. Un dreams evvalavu big-ah irundhaalum, adha achieve panra power unakku iruku. Naan nambuven.",
  },

  // ── Brother's Letter ──
  letter: {
    date: "29 July 2026",
    salutation: "En Anbu Thangachi Janani-ku,",
    paragraphs: [
      "Mudhalil unakku en manamaarndha Happy Birthday wishes. Indha 20th birthday un life-la oru new chapter. Idha romba special-ah celebrate pannu.",
      "Namala rathathula serndhu porakala... aanaa un mela irukkura paasam-um care-um endhavitha conditions-um illaadha genuine anbu. God enakku oru thangachi vendumnu kekkala... aanaa en life-la unnai anuppi \"idhu unakku en parisu\" nu sonna maadhiri feel aagudhu.",
      "Nee edukka pora ovvoru nalla decision-larium, un Annan proud-ah feel panra first person-ah iruppaen. Endha tough time vandhalum, \"enakku oru Annan irukkaan\" nu nee confident-ah feel pannanum. Adhu thaan en aasai.",
      "Un future bright-ah, peaceful-ah, healthy-ah, successful-ah irukka naan eppovum pray panren. Indha birthday unakku romba romba special-ah irukkanum.",
    ],
    closing: "Endrume Anbudan,",
    sign: "Un Annan ❤️",
    kavithai: [
      "சில உறவுகள் இரத்தத்தில் பிறக்காது,",
      "அன்பில் பிறக்கும், இதயத்தில் வாழும்.",
      "அத்தகைய உறவு தான் நமதென்று சொல்ல,",
      "இந்த அண்ணனின் நெஞ்சம் பெருமிதம் கொள்ளும்.",
    ],
  },

  // ── Photo Memories ──
  gallery: {
    title: "Namma Memories...",
    subtitle: "Ovvoru photo-vum oru story solludhu.",
    photos: [
      { id: "p1", src: "/images/photo1.jpg", caption: "Iyarkaiyana azhagu... oru amaidhiyana tharunam." },
      { id: "p2", src: "/images/photo2.jpg", caption: "Indha innocent smile endrumey maaraadhu." },
      { id: "p3", src: "/images/photo3.jpg", caption: "Thangachi-oda paasam... priceless." },
      { id: "p4", src: "/images/photo4.jpg", caption: "Confidence-um clarity-um nirandhiram." },
      { id: "p5", src: "/images/photo5.jpg", caption: "Kaalam maarinaaalum, anbu maaraadhu." },
      { id: "p6", src: "/images/photo6.jpg", caption: "Nee sirikkira pothu ulakamey azhagu." },
      { id: "p7", src: "/images/photo7.jpg", caption: "Future achiever. Naan nambuven." },
      { id: "p8", src: "/images/photo8.jpg", caption: "En thangachi. En perumai." },
    ] as PhotoItem[],
  },

  // ── Gift Surprise ──
  surprise: {
    title: "Unakku Oru Siru Parisu... 🎁",
    prompt: "Gift-a open pannu ✨",
    revealed: "Happy 20th Birthday, Janani! 🎂",
    wish: "Nee kettu aasaipadra ella nalla vishayangalum unakku kidaikkanum. Adhu thaan en birthday wish.",
  },

  // ── Final Blessing ──
  blessing: {
    title: "Happy Birthday, Janani.",
    kavithai: [
      "வாழ்வின் ஒவ்வொரு நாளும் வசந்தமாய் அமையட்டும்,",
      "நோயற்ற வாழ்வும் குறையாத செல்வமும் சேரட்டும்.",
      "உன் கனவுகள் யாவும் நிஜமாய் மலரட்டும்,",
      "இறைவனின் அருளால் உன் வாழ்வு ஒளிரட்டும்.",
    ],
    sign: "Anbudan, Un Annan ❤️",
  },

  // ── End Credits ──
  credits: {
    line1: "Indha siru parisu...",
    line2: "Verum oru naalukaaga mattum illa.",
    line3: "Nee sirikkira ovvoru naalaiyum nenaivu-la vechchikka... oru siru muyarchi.",
    title: "Happy Birthday, Janani.",
    sign: "Made with ❤️ by your Annan.",
  },
};
