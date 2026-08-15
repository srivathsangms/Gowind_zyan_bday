export interface PhotoItem {
  id: string;
  src: string;
  caption: string;
}

export const JANANI = {
  name: "Zayn",
  tamilName: "முசம்மில்",
  birthDate: "2026-08-15",
  age: 0, // fan tribute, age not specified
};

export const CONTENT = {
  // ── Gate Screen ──
  gate: {
    line1: "Oru Special Day...",
    line2: "Oru Special Person-ukkaaga...",
    line3: "Fans manasaara seitha oru siru anbu parisu.",
    cta: "Open the Surprise ✨",
  },

  // ── Countdown ──
  countdown: {
    waiting: "Zayn's Birthday Countdown",
    subtitle: "Birthday varaikkum porumaiyaa kaathiru...",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    preview: "Preview Now",
  },

  // ── Birthday Reveal (after midnight) ──
  reveal: {
    badge: "Happy Birthday Zayn! 🎂",
    title: "Happy Birthday, Zayn! 🥹🤍",
    kavithai: [
      "Enna solla nu therila honestly… 🥹",
      "MDTP start pannapo just oru series ah dhaan paaka start pannom,",
      "but konjam konjama Zayn character romba close aayiduchu.",
      "Ungala screen la paakumbodhu varra happiness vera level. 🫶🏻",
    ],
  },

  // ── Who Is Zayn ──
  whoIsJanani: {
    tag: "Zayn & Tara oda Journey",
    title: "Zayn.",
    lines: [
      "Sometimes oru scene, oru smile, oru look kooda ivlo impact pannuma nu yosikka vechutiga 😂🤍",
      "Ungaloda character ah paathu sirichirukom, emotional aayirukom, sometimes semma tension aayirukom…",
      "but every moment um memorable ah iruku.",
      "Zayn & Tara oda journey namakku evlo special nu sollave mudiyadhu.",
    ],
  },

  // ── His Smile ──
  herSmile: {
    kavithai: [
      "Ippo Season 1 mudinjiruchu,",
      "but story innum iruku…",
      "and honestly, next chapters ku",
      "romba excited ah wait pannitu irukom. 🥹",
    ],
    tanglish: "Ungaluku indha birthday la romba happiness, success, love and nalla nalla moments kedaikanum. Neega ippo irukra maariye always happy ah smile pannitu irukanum. 🤍",
  },

  // ── His Strength ──
  herStrength: {
    kavithai: [
      "And unga live lam pakum pothu",
      "sema positive vibe varum,",
      "i don't know why and recent ah",
      "unga interviews lam obsession mari ayiruchu 🧿",
    ],
    tanglish: "Once again, Happy Birthday Zayn! 🎂🫶🏻 Ungala support panna oru chinna corner inga iruku… always rooting for you! 🥹🤍 — lots of love, zara_.lovezz 🕊️",
  },

  // ── Fan Letter ──
  letter: {
    date: "Happy Birthday 2026",
    salutation: "Dear Muzammil @zayn 🤍",
    paragraphs: [
      "I hope you will love this ❤️😭, I started falling for you 🫶🏻. I love the way you treated Tara, you carried a real character and emotions 🥹",
      "Apart from Zayn, I started loving Muzammil ❤️🩹 because the way you treated the fans, you have listened what we said and you give us positive energy ❤️",
      "Always be very humble and you will reach more heights and we are here to support you always 🫂❤️🩹🥹",
      "We are from Madurai, there are so many fans here waiting to see you, we also want to see you 🥹. Please visit atleast onetime. More love from Madurai 🤍🫂",
    ],
    closing: "Love you as always Muzammil ❤️🩹 🧿",
    sign: "Visali and Nithya (@zara_.lovezz) ❤️",
    kavithai: [
      "From a fan's heart to yours,",
      "this small tribute carries so much love.",
      "You brought Zayn to life,",
      "and in return, you stole our hearts. 🤍",
    ],
  },

  // ── Photo Memories ──
  gallery: {
    title: "Zayn Moments...",
    subtitle: "Every frame tells a story.",
    photos: [
      { id: "p1", src: "/images/zayn1.png", caption: "The charm that captured every heart 🤍" },
      { id: "p2", src: "/images/zayn2.jpg", caption: "That look, that vibe — simply Zayn 🧿" },
      { id: "p3", src: "/images/zayn3_cinematic.png", caption: "Cinematic vibes, real emotions 🎬" },
      { id: "p4", src: "/images/zayn4_golden.png", caption: "Golden moments, golden heart ✨" },
      { id: "p5", src: "/images/zayn5_neon.png", caption: "Always shining, always stunning 💜" },
      { id: "p6", src: "/images/zayn6_vintage.png", caption: "Timeless — just like our love for you 🤍" },
    ] as PhotoItem[],
  },

  // ── Gift Surprise ──
  surprise: {
    title: "A Small Gift From Your Fans... 🎁",
    prompt: "Open the Gift ✨",
    revealed: "Happy Birthday, Zayn! 🎂",
    wish: "Ungaluku indha birthday la romba happiness, success, love and nalla nalla moments kedaikanum. We love you! 🤍🫶🏻",
  },

  // ── Final Blessing ──
  blessing: {
    title: "Happy Birthday, Zayn. 🤍",
    kavithai: [
      "May every dream of yours come true,",
      "May happiness and success always follow you.",
      "May you keep shining bright like you always do,",
      "From Madurai with love — we are always rooting for you. 🥹🤍",
    ],
    sign: "With love, Visali & Nithya ❤️",
  },

  // ── End Credits ──
  credits: {
    line1: "This small tribute...",
    line2: "Is not just for a single day.",
    line3: "It's a celebration of the joy, the smiles, and the magic you bring into our lives through your art. Always rooting for you, Zayn. 🤍",
    title: "Happy Birthday, Zayn. 🥹🤍",
    sign: "Made with ❤️ by zara_.lovezz (Visali & Nithya) · Madurai 🕊️",
  },
};
