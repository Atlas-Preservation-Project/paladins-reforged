// Archived source snapshots used for the Hi-Rez informational pages.
export const ARCHIVE_BASE = "https://web.archive.org/web/20201101003938";

export const sourceLinks = {
  privacy: `${ARCHIVE_BASE}/https://www.hirezstudios.com/privacypolicy`,
  support: `${ARCHIVE_BASE}/http://www.hirezstudios.com/submit-support-ticket/`,
  careers: `${ARCHIVE_BASE}/https://www.hirezstudios.com/careers`,
  contact: `${ARCHIVE_BASE}/https://www.hirezstudios.com/contact`,
  press: `${ARCHIVE_BASE}/https://www.hirezstudios.com/press`,
  about: `${ARCHIVE_BASE}/https://www.hirezstudios.com/about-us/`,
  eula: `${ARCHIVE_BASE}/https://web2.hirez.com/hirez-studios/legal/Paladins-End-User-License-Agreement-2016-10-21.pdf`,
  home: `${ARCHIVE_BASE}/https://www.hirezstudios.com/`,
} as const;

export const exploreGames = [
  {
    name: "SMITE",
    logo: "/assets/info/ExploreGamesSMITELogo_158x91.png",
    alt: "SMITE",
    description: "An award-winning, class-based MOBA with more than 30 million players worldwide, developed by Titan Forge Games.",
    href: "https://www.smitegame.com/",
    meta: "Titan Forge Games",
  },
  {
    name: "Paladins",
    logo: "/assets/paladins-logo.png",
    alt: "Paladins",
    description: "A living, free-to-play, class-based fantasy shooter with deckbuilding and cross-platform play, developed by Evil Mojo Games.",
    href: "/",
    meta: "Evil Mojo Games",
  },
  {
    name: "Rogue Company",
    logo: "/assets/info/roco-logo.png",
    alt: "Rogue Company",
    description: "A team-based multiplayer shooter from veteran developers at First Watch Games.",
    href: "https://www.roguecompany.com/",
    meta: "First Watch Games",
  },
  {
    name: "Realm Royale",
    logo: "/assets/info/realm-royale-logo.png",
    alt: "Realm Royale",
    description: "A class-based fantasy battle royale where mages, warriors and assassins forge their own builds, developed by Heroic Leap Games.",
    href: "https://www.realmroyale.com/",
    meta: "Heroic Leap Games",
  },
] as const;

export const studios = [
  {
    name: "Titan Forge Games",
    description: "The largest studio at Hi-Rez, developing SMITE, an award-winning MOBA with more than 30 million players worldwide.",
  },
  {
    name: "Evil Mojo Games",
    description: "Creates living, free-to-play worlds including Paladins, a class-based first-person shooter.",
  },
  {
    name: "First Watch Games",
    description: "A group of veteran developers building team-based multiplayer shooters such as Rogue Company.",
  },
  {
    name: "Red Beard Games",
    description: "Delivers amazing experiences tailored to the interests of large gaming communities.",
  },
  {
    name: "Heroic Leap Games",
    description: "Developer of Realm Royale, a class-based battle royale set in a fantasy world.",
  },
  {
    name: "Alacrity Arthouse",
    description: "Focuses talent on art, marketing, tech art, pipeline development and production.",
  },
] as const;

export const benefits = [
  { title: "Health & Wellness", text: "Medical, dental and vision coverage designed to keep employees and families healthy." },
  { title: "Time to Recharge", text: "Paid time off and holidays so teams can rest, travel and pursue interests outside the studio." },
  { title: "401(k) & Savings", text: "Retirement planning and savings resources to help build long-term security." },
  { title: "Learning & Growth", text: "Opportunities to sharpen craft, share knowledge and grow alongside talented teammates." },
  { title: "Community & Charity", text: "Paid volunteer time and employee-led giving through programs such as @HiRezHelps." },
  { title: "Life at the Studio", text: "A culture built by gamers, with team events, game jams and a passion for player communities." },
] as const;

export const coreValues = [
  { title: "Humble", text: "No egos. Recognize the importance of others and know there is always room to learn and improve." },
  { title: "Relentless", text: "Games and communities need constant feeding and improvement; work every day to improve player experiences." },
  { title: "Scientific", text: "Be experimental, data-driven and iterative. Seek the best result independent of initial biases." },
  { title: "Player-Focused", text: "Build and nurture long-lasting, inclusive communities around multiplayer experiences." },
] as const;

export const faqs = [
  {
    question: "How do I reset my password?",
    answer: "Use the password reset option on the Hi-Rez account site. If you no longer have access to your email, open a support ticket with your account details.",
  },
  {
    question: "Where can I find patch notes?",
    answer: "Paladins patch notes are published on the official Paladins news page and community channels.",
  },
  {
    question: "How do I report a player?",
    answer: "Use the in-game report tool after a match. Include the player name and match details so the team can review it.",
  },
  {
    question: "How do I link a console account?",
    answer: "Sign in to your Hi-Rez account and use the account linking page to connect your PlayStation or Xbox account.",
  },
] as const;
