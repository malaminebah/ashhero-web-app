export type Lang = "fr" | "en";
export type Word = { t: string; accent?: boolean };

const fr = {
  bossBar: {
    label: "L'ENVIE",
    toasts: [
      "L'Envie apparaît. Le combat commence.",
      "Chaque geste que tu découvres lui inflige des dégâts.",
      "Elle vacille.",
      "Plus que quelques dégâts avant la victoire.",
      "Coup final. Victoire.",
    ] as string[],
  },
  hero: {
    line1: [
      { t: "Chaque" },
      { t: "envie" },
      { t: "est" },
      { t: "un" },
      { t: "boss.", accent: true },
    ] as Word[],
    line2: [
      { t: "Toi," },
      { t: "t'as" },
      { t: "un" },
      { t: "plan" },
      { t: "d'attaque." },
    ] as Word[],
    body: "Wisp transforme chaque envie en combat que tu peux gagner, avec de vraies armes : respirer, boire, tenir bon.",
    cta: "Commence ton run",
    soon: "Bientôt sur iOS & Android",
  },
  manifesto: {
    title: "Une envie, ce n'est pas une faiblesse. C'est un boss.",
    bossLabel: "L'Envie, le boss violet",
    bodyPre: "Elle a un nom : ",
    bossName: "L'Envie",
    bodyPost:
      ". Elle attaque par vagues, elle mise sur ta fatigue. Et comme tout boss, elle a une barre de vie qui descend à chaque fois que tu résistes.",
  },
  howItWorks: {
    title: "Trois étapes entre toi et ta prochaine victoire",
    subtitle:
      "Pas de méditation forcée. Pas de discours culpabilisant. Un système de combat qui rend chaque moment difficile concret — et gagnable.",
    steps: [
      {
        num: "01",
        title: "L'envie frappe",
        body: "Une notification détecte le moment critique. L'Envie apparaît, avec ses points de vie affichés — le combat commence.",
      },
      {
        num: "02",
        title: "Tu contre-attaques",
        body: "Respiration, verre d'eau, marche de deux minutes : chaque action réelle est une attaque qui inflige de vrais dégâts au boss.",
      },
      {
        num: "03",
        title: "Tu montes de niveau",
        body: "Victoire, série de jours, nouveaux badges. Ash évolue avec toi, combat après combat.",
      },
    ],
  },
  appShowcase: {
    title: "De l'accueil au combat",
    subtitle: "Les vrais écrans de l'app — suivi, arène et victoire.",
    captions: [
      "Accueil : jours sans vape, paliers et humeur",
      "Combat : Souffle, Hydrate, Diversion, Cardio",
      "Victoire : XP, or et message de motivation",
    ] as string[],
    daysLabel: "Jours sans vape",
    xpBadge: "+42 XP · Nv 7",
  },
  combatDemo: {
    scrollHint: "L'arène t'attend — scrolle pour combattre",
    messages: [
      "Affronte l'Envie : 3 questions rapides, le boss s'adapte à ton moment.",
      "Tu choisis Hydrate — +22 PV, l'Envie encaisse.",
      "L'Envie charge Coup de pression… tiens bon.",
      "Inspire… expire. Le Souffle te stabilise.",
      "Gagné. L'Envie recule — +42 XP, tu montes de niveau.",
    ] as string[],
    screenAlts: [
      "Écran arène — Affronte l'Envie",
      "Combat tour 1 contre Fumée",
      "Combat — attaque Hydrate",
      "Combat — Souffle actif",
      "Écran victoire Gagné",
    ] as string[],
  },
  featuresBento: {
    title: "Tout un RPG au service de ton sevrage",
    subtitle:
      "Stats, humeur, défenses, jalons : chaque mécanique de jeu suit un vrai levier de sevrage.",
    stats: {
      label: "Ton run en chiffres",
      unit: "jours sans vape",
      level: "Niveau 7",
      xp: "4433 / 5100 XP",
      savedLabel: "économisés",
      puffsLabel: "bouffées évitées",
    },
    mood: {
      label: "Mood tracker",
      title: "Ton humeur cette semaine",
      desc: "Les envies baissent quand ton humeur remonte.",
      days: ["L", "M", "M", "J", "V", "S", "D"] as string[],
    },
    defenses: {
      label: "Tes défenses",
      title: "Tes habitudes deviennent ton armure",
      items: [
        { name: "Hydratation", detail: "3 verres aujourd'hui", stat: "+5 DÉF" },
        { name: "Respiration", detail: "2 séances cette semaine", stat: "+8 DÉF" },
        { name: "Sommeil", detail: "Se débloque au niveau 7", stat: "?" },
      ],
    },
    arenas: {
      arenaLabel: "Arène de nuit",
      title: "Des arènes qui évoluent avec toi",
      desc: "Plus ton run avance, plus les boss changent de forme — et plus tes victoires rapportent.",
    },
    milestones: {
      label: "Jalons",
      title: "Chaque cap est une victoire",
      desc: "24 h, 3 jours, 7 jours… ton prochain jalon brille déjà.",
      items: ["24 h ✓", "3 j ✓", "7 j ✓"] as string[],
      next: "14 j",
    },
  },
  pricing: {
    title: "Gratuit pour combattre, Premium pour dominer",
    subtitle:
      "Gratuit : le combat de base. Premium : boss, persos, humeur et défis en plus.",
    free: {
      name: "Gratuit",
      price: "0 €",
      period: "/ toujours",
      desc: "L'essentiel pour affronter L'Envie.",
      perks: [
        "Combats contre L'Envie",
        "Badges et séries de victoires",
        "Arène de départ",
      ] as string[],
    },
    premium: {
      name: "Wisp Premium",
      price: "6,99 €",
      priceWas: "9,99 €",
      period: "/ mois",
      annualPrice: "49,99 €",
      annualPriceWas: "71,99 €",
      desc: "ou 49,99 € / an",
      descDetail: "soit 4,17 € par mois",
      perks: [
        "Tout ce qu'il y a dans Gratuit",
        "Boss différents et arènes exclusives",
        "Personnages / joueurs différents",
        "Suivi d'humeur (mood tracker)",
        "Défis et objectifs avancés",
      ] as string[],
    },
  },
  finalCta: {
    title: "Ton premier boss t'attend",
    body: "Wisp arrive sur iOS et Android. Inscris-toi : les premiers de la guilde auront un accès anticipé à l'arène — et un badge fondateur.",
    heroLabel: "Ash en pose de victoire, les bras levés",
  },
  waitlist: {
    label: "Ton email",
    placeholder: "ton@email.com",
    button: "Rejoins la guilde",
    sending: "Envoi…",
    success: "Bienvenue dans la guilde, héros. On t'écrit dès que l'arène ouvre.",
    emailError: "Entre un email valide pour rejoindre la guilde.",
    sendError: "L'envoi a échoué — réessaie dans un instant.",
    rateLimit: "Trop de tentatives. Attends une minute avant de réessayer.",
    notReady: "La waitlist n'est pas encore branchée (NEXT_PUBLIC_FORMSPREE_ID manquant).",
  },
  footer: {
    copyright: "Chaque envie est un combat que tu peux gagner.",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "/cgu", label: "CGU" },
      { href: "/mentions-legales", label: "Mentions légales" },
    ],
    navLabel: "Liens légaux",
  },
};

const en: typeof fr = {
  bossBar: {
    label: "THE CRAVING",
    toasts: [
      "The Craving appears. The fight begins.",
      "Every move you discover deals damage to it.",
      "It's weakening.",
      "Just a few more hits until victory.",
      "Final blow. Victory.",
    ],
  },
  hero: {
    line1: [
      { t: "Every" },
      { t: "craving" },
      { t: "is" },
      { t: "a" },
      { t: "boss.", accent: true },
    ],
    line2: [
      { t: "You've" },
      { t: "got" },
      { t: "a" },
      { t: "battle" },
      { t: "plan." },
    ],
    body: "Wisp turns every craving into a fight you can win — with real weapons: breathe, drink water, hold on.",
    cta: "Start your run",
    soon: "Coming soon on iOS & Android",
  },
  manifesto: {
    title: "A craving isn't a weakness. It's a boss.",
    bossLabel: "The Craving, the purple boss",
    bodyPre: "It has a name: ",
    bossName: "The Craving",
    bodyPost:
      ". It strikes in waves, feeding on your exhaustion. And like every boss, it has a health bar that drops every time you resist.",
  },
  howItWorks: {
    title: "Three steps between you and your next victory",
    subtitle:
      "No forced meditation. No guilt trips. A combat system that turns every tough moment into something concrete — and winnable.",
    steps: [
      {
        num: "01",
        title: "The craving hits",
        body: "A notification detects the critical moment. The Craving appears with its health bar — the fight begins.",
      },
      {
        num: "02",
        title: "You counter-attack",
        body: "Breathing, a glass of water, a two-minute walk: each real action is an attack that deals real damage to the boss.",
      },
      {
        num: "03",
        title: "You level up",
        body: "Victory, day streaks, new badges. Ash evolves with you, fight after fight.",
      },
    ],
  },
  appShowcase: {
    title: "From home to battle",
    subtitle: "Real app screens — tracking, arena and victory.",
    captions: [
      "Home: days without vaping, milestones and mood",
      "Battle: Breath, Hydrate, Distraction, Cardio",
      "Victory: XP, gold and motivation",
    ],
    daysLabel: "Days without vaping",
    xpBadge: "+42 XP · Lv 7",
  },
  combatDemo: {
    scrollHint: "The arena awaits — scroll to fight",
    messages: [
      "Face The Craving: 3 quick questions, the boss adapts to your moment.",
      "You pick Hydrate — +22 HP, The Craving takes the hit.",
      "The Craving charges Pressure Strike… hold on.",
      "Breathe in… breathe out. Breath keeps you steady.",
      "You win. The Craving retreats — +42 XP, level up.",
    ] as string[],
    screenAlts: [
      "Arena screen — Face The Craving",
      "Turn 1 battle against Smoke",
      "Battle — Hydrate attack",
      "Battle — Breath active",
      "Victory screen",
    ] as string[],
  },
  featuresBento: {
    title: "A full RPG for your quit journey",
    subtitle:
      "Stats, mood, defenses, milestones: every game mechanic follows a real quitting lever.",
    stats: {
      label: "Your run by the numbers",
      unit: "days without vaping",
      level: "Level 7",
      xp: "4433 / 5100 XP",
      savedLabel: "saved",
      puffsLabel: "puffs avoided",
    },
    mood: {
      label: "Mood tracker",
      title: "Your mood this week",
      desc: "Cravings drop when your mood goes up.",
      days: ["M", "T", "W", "T", "F", "S", "S"],
    },
    defenses: {
      label: "Your defenses",
      title: "Your habits become your armor",
      items: [
        { name: "Hydration", detail: "3 glasses today", stat: "+5 DEF" },
        { name: "Breathing", detail: "2 sessions this week", stat: "+8 DEF" },
        { name: "Sleep", detail: "Unlocks at level 7", stat: "?" },
      ],
    },
    arenas: {
      arenaLabel: "Night arena",
      title: "Arenas that evolve with you",
      desc: "The further your run goes, the more bosses change form — and the more your victories pay off.",
    },
    milestones: {
      label: "Milestones",
      title: "Every milestone is a victory",
      desc: "24 h, 3 days, 7 days… your next milestone is already glowing.",
      items: ["24 h ✓", "3 d ✓", "7 d ✓"],
      next: "14 d",
    },
  },
  pricing: {
    title: "Free to fight, Premium to dominate",
    subtitle:
      "Free: core combat. Premium: exclusive bosses, characters, mood tracking and challenges.",
    free: {
      name: "Free",
      price: "€0",
      period: "/ forever",
      desc: "The essentials to fight The Craving.",
      perks: [
        "Fights against The Craving",
        "Badges and victory streaks",
        "Starting arena",
      ],
    },
    premium: {
      name: "Wisp Premium",
      price: "€6.99",
      priceWas: "€9.99",
      period: "/ month",
      annualPrice: "€49.99",
      annualPriceWas: "€71.99",
      desc: "or €49.99 / year",
      descDetail: "just €4.17 per month",
      perks: [
        "Everything in Free",
        "Different bosses and exclusive arenas",
        "Different characters / players",
        "Mood tracking",
        "Challenges and advanced goals",
      ],
    },
  },
  finalCta: {
    title: "Your first boss is waiting",
    body: "Wisp is coming to iOS and Android. Sign up: the first guild members get early arena access — and a founder badge.",
    heroLabel: "Ash in victory pose, arms raised",
  },
  waitlist: {
    label: "Your email",
    placeholder: "your@email.com",
    button: "Join the guild",
    sending: "Sending…",
    success: "Welcome to the guild, hero. We'll write as soon as the arena opens.",
    emailError: "Enter a valid email to join the guild.",
    sendError: "Send failed — please try again.",
    rateLimit: "Too many attempts. Wait a minute before trying again.",
    notReady: "Waitlist not connected yet (NEXT_PUBLIC_FORMSPREE_ID missing).",
  },
  footer: {
    copyright: "Every craving is a fight you can win.",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/confidentialite", label: "Privacy" },
      { href: "/cgu", label: "Terms" },
      { href: "/mentions-legales", label: "Legal" },
    ],
    navLabel: "Legal links",
  },
};

export type Translations = typeof fr;
export const translations: Record<Lang, Translations> = { fr, en };
