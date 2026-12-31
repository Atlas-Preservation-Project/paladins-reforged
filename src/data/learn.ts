export interface LearnArticle {
  slug: string;
  title: string;
  topic: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readingTime: string;
  content: string[];
}

export const learnArticles: LearnArticle[] = [
  {
    slug: "choosing-your-role",
    title: "Choosing Your Role",
    topic: "Champions & Roles",
    excerpt:
      "Learn the four roles—Damage, Front Line, Flanker, and Support—and find the playstyle that fits how you like to win.",
    image: "/assets/learn/customizeyourchamps.png",
    imageAlt: "Customizing Paladins champions",
    readingTime: "4 min read",
    content: [
      "Paladins is built around four complementary roles. Damage champions output consistent pressure, Front Lines create space, Flankers punish exposed targets, and Supports keep the team alive through healing and utility.",
      "A balanced team usually wants at least one Front Line and one Support, with the remaining slots filled by Damage or Flanker champions depending on the map and the enemy composition.",
      "Every champion can be tailored with a Loadout of cards. Even within one role, two players can approach a match very differently by investing in mobility, sustain, or raw firepower.",
      "The best role is the one you enjoy playing and can learn deeply. Try several champions in casual matches, practice against AI, and pay attention to where you naturally succeed.",
    ],
  },
  {
    slug: "deckbuilding-basics",
    title: "Deckbuilding Basics",
    topic: "Loadouts & Cards",
    excerpt:
      "Understand the card system, build around your playstyle, and turn a good champion into a great one with smart loadout choices.",
    image: "/assets/learn/buildyourdeck.png",
    imageAlt: "Building a Paladins deck",
    readingTime: "5 min read",
    content: [
      "In Paladins, your Loadout is made of five cards that customize your champion's stats and abilities. Cards turn universal mechanics into a personal playstyle, from faster cooldowns to extra survivability.",
      "Start by identifying what your champion wants to do. A Front Line might invest in shields and self-healing, while a Flanker may prioritize movement speed and damage after using an ability.",
      "Avoid spreading points too thin. Maxing one or two key cards often produces a stronger, more focused build than placing one point in every available card.",
      "As you learn matchups, refine your deck. Swap cards that rarely matter for ones that support your positioning, timing, and team composition.",
    ],
  },
  {
    slug: "siege-fundamentals",
    title: "Siege Fundamentals",
    topic: "Game Modes",
    excerpt:
      "Master the core mode of Paladins: capture the point, push the payload, and coordinate with your team to secure the victory.",
    image: "/assets/learn/siege.jpg",
    imageAlt: "Paladins Siege battlefield",
    readingTime: "6 min read",
    content: [
      "Siege is Paladins' signature mode. Teams battle to capture the central point, then escort a payload toward the enemy base while defending against counterattacks.",
      "Winning the point fight is important, but pushing the payload together is what closes out matches. Stick near your team, use cover, and time your ultimates around decisive pushes.",
      "Front Lines should contest the objective and absorb pressure, Supports should keep the team healthy, and Damage or Flanker champions should create openings by eliminating key threats.",
      "Map awareness matters. Watch Flanker routes, track enemy cooldowns, and rotate quickly when the fight shifts from the point to the payload lane.",
    ],
  },
  {
    slug: "climbing-the-ladder",
    title: "Climbing the Ladder",
    topic: "Competitive Play",
    excerpt:
      "Tips for ranked matches: focus on objectives, communicate clearly, and improve one decision at a time as you climb.",
    image: "/assets/learn/climb-the-ladder.jpg",
    imageAlt: "Paladins ranked climb artwork",
    readingTime: "5 min read",
    content: [
      "Ranked play rewards consistency. Rather than chasing highlight kills, focus on the decisions that win rounds: contesting objectives, protecting your Support, and avoiding unnecessary deaths.",
      "Build a small champion pool you know well. Depth of mastery usually matters more than a large roster, because strong positioning and cooldown awareness come from repetition.",
      "Communicate useful information: enemy rotations, low-health targets, and ultimate timings. Clear, calm callouts help your team make better decisions under pressure.",
      "Review your matches honestly. Identify one thing to improve each game—tracking the capture timer, saving an escape, or choosing cards for the enemy composition—and progress follows.",
    ],
  },
];

export function getLearnArticle(slug: string): LearnArticle | undefined {
  return learnArticles.find((article) => article.slug === slug);
}
