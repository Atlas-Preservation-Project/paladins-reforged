export interface NewsPost {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  content: string[];
}

export const newsPosts: NewsPost[] = [
  {
    slug: "a-newer-frontier-update-notes",
    title: "1.0 Update Notes: A Newer Frontier",
    date: "2018-05-09",
    dateLabel: "May 9, 2018",
    category: "Update Notes",
    excerpt:
      "Paladins leaves Early Access with A Newer Frontier. Explore a refreshed presentation, new cosmetics, and major quality-of-life improvements across the Realm.",
    image: "/assets/news/header.jpg",
    imageAlt: "Paladins champions ready for battle",
    featured: true,
    content: [
      "Paladins officially launched with the A Newer Frontier update, marking the game's transition out of Early Access. The patch delivered a polished new front-end experience, updated visuals, and a cleaner way for players to jump into the action.",
      "Beyond presentation, the update focused on making the Realm feel more welcoming for new players while giving veterans clearer progression and rewards. Quality-of-life improvements touched menus, match flow, and the overall pace of play.",
      "A Newer Frontier set the tone for Paladins' live seasons to come: a free-to-play fantasy team shooter where every Champion can be customized through loadouts, and every match is a chance to master a new playstyle.",
    ],
  },
  {
    slug: "rise-of-furia-update-notes",
    title: "1.1 Update Notes: Rise of Furia",
    date: "2018-06-06",
    dateLabel: "June 6, 2018",
    category: "Update Notes",
    excerpt:
      "Furia, the Angel of Vengeance, joins the Realm. This update brings a new Support champion, balance changes, and fresh ways to protect your team.",
    image: "/assets/paladins_ua_background.jpg",
    imageAlt: "Paladins champion artwork",
    content: [
      "Rise of Furia introduced Furia, the Angel of Vengeance, to the Paladins roster. As a Support champion, Furia brings righteous fire to the battlefield, healing allies while punishing enemies who overstep.",
      "The update also included balance tuning across multiple champions and cards, helping teams find new compositions in Siege and other modes. Players were encouraged to experiment with loadouts to get the most out of the new patch.",
      "With Furia's arrival, the Realm gained a guardian who rewards smart positioning and teamwork—core pillars of Paladins' objective-driven combat.",
    ],
  },
  {
    slug: "kogas-revenge-update-notes",
    title: "1.3 Update Notes: Koga's Revenge",
    date: "2018-07-18",
    dateLabel: "July 18, 2018",
    category: "Update Notes",
    excerpt:
      "Koga leaps into Paladins as a deadly Flanker. Master his mobility, claws, and energy to hunt down targets and escape before the enemy can respond.",
    image: "/assets/game-modes/team-deathmatch.jpg",
    imageAlt: "Paladins team deathmatch action",
    content: [
      "Koga's Revenge added Koga, the Lost Hand, to the champion lineup. This agile Flanker excels at closing gaps, isolating key targets, and slipping away using his unique movement tools.",
      "Alongside the new champion, the patch delivered bug fixes, card adjustments, and refinements to keep matches feeling fair and responsive. Flanker players found new opportunities to pressure backlines and control space.",
      "Koga's release reinforced Paladins' roster diversity—each champion offers a distinct fantasy and mechanical identity, from stalwart Front Lines to swift assassins.",
    ],
  },
  {
    slug: "dragons-call-update-notes",
    title: "1.4 Update Notes: Dragon's Call",
    date: "2018-08-08",
    dateLabel: "August 8, 2018",
    category: "Update Notes",
    excerpt:
      "Dredge arrives to claim the Realm with explosive firepower. Dragon's Call also features new cosmetics, map updates, and seasonal content.",
    image: "/assets/game-modes/siege.jpg",
    imageAlt: "Paladins Siege mode battlefield",
    content: [
      "Dragon's Call brought Dredge, Admiral of the Abyss, into Paladins. Wielding his cursed launcher, Dredge controls areas with bouncing explosives and denies enemy pushes with relentless pressure.",
      "The update expanded the game's seasonal offerings with new skins and themed content, giving players more ways to personalize their favorite champions. Map and mode polish helped keep the core Siege experience sharp.",
      "Whether holding a payload choke or defending a capture point, Dredge embodies Paladins' blend of hero-shooter action and tactical objective play.",
    ],
  },
  {
    slug: "xenosynthesis-update-notes",
    title: "1.5 Update Notes: Xenosynthesis",
    date: "2018-10-10",
    dateLabel: "October 10, 2018",
    category: "Update Notes",
    excerpt:
      "The Xenosynthesis update introduces cosmic threats and new rewards. Suit up, coordinate with your team, and face the unknown in the Realm.",
    image: "/assets/game-modes/onslaught.jpg",
    imageAlt: "Paladins Onslaught mode",
    content: [
      "Xenosynthesis pushed Paladins into stranger territory with a sci-fi themed update packed with new cosmetics and gameplay refinements. The patch continued the game's tradition of bold seasonal identities.",
      "Players could earn limited-time rewards while testing balance changes that shaped the competitive meta. As always, loadout choices and team composition remained key to victory.",
      "Updates like Xenosynthesis kept the Realm evolving, giving the community fresh goals and reasons to squad up for one more match.",
    ],
  },
  {
    slug: "paladins-community-update",
    title: "Paladins Community Update",
    date: "2018-11-01",
    dateLabel: "November 1, 2018",
    category: "Community",
    excerpt:
      "A look at what's happening around the Realm: community highlights, esports moments, and tips for getting the most out of Paladins with your squad.",
    image: "/assets/news/footer-banner.jpg",
    imageAlt: "Paladins champions gathered together",
    content: [
      "The Paladins community has always been the heart of the Realm. From fan art and montages to competitive plays, players continue to find creative ways to celebrate their favorite champions.",
      "Whether you're queueing for casual Siege or grinding ranked matches, teaming up with friends makes every victory sweeter. Communication, smart loadout picks, and map awareness are the foundations of great play.",
      "Keep an eye on official channels for the latest patch notes, events, and community spotlights. The Realm is always changing—and there's always a new Champion to master.",
    ],
  },
];

export function getNewsPost(slug: string): NewsPost | undefined {
  return newsPosts.find((post) => post.slug === slug);
}
