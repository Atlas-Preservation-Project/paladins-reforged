export interface HubLink {
  label: string;
  href: string;
  description: string;
  icon: "esports" | "wiki" | "merch" | "forum" | "external";
  cta: string;
}

export interface ExternalHubData {
  slug: string;
  label: string;
  title: string;
  description: string;
  destination: string;
  destinationLabel: string;
  intro: string;
  links: HubLink[];
  highlights: { title: string; text: string }[];
}

export const externalHubs: Record<string, ExternalHubData> = {
  esports: {
    slug: "esports",
    label: "Competitive",
    title: "Paladins Esports",
    description: "Follow competitive Paladins, from pro matches and tournament announcements to team stories and the road to championship glory.",
    destination: "https://www.paladins.com/esports",
    destinationLabel: "Visit Esports",
    intro:
      "The Realm's greatest Champions clash on the biggest stage. Catch live matches, follow your favorite teams, and keep up with the competitive Paladins scene.",
    links: [
      {
        label: "Watch Live",
        href: "https://www.twitch.tv/paladinsgame",
        description: "Tune in to official Paladins broadcasts and live tournament coverage on Twitch.",
        icon: "esports",
        cta: "Open Twitch",
      },
      {
        label: "Esports News",
        href: "https://www.paladins.com/news",
        description: "Get announcements, schedule updates, and competitive news from the Paladins team.",
        icon: "external",
        cta: "Read News",
      },
      {
        label: "Community",
        href: "/community/",
        description: "Connect with other fans, creators, and competitors in the Paladins community.",
        icon: "forum",
        cta: "Join Community",
      },
    ],
    highlights: [
      { title: "Pro Play", text: "Watch top teams battle for pride, prize pools, and a place in Paladins history." },
      { title: "Live Broadcasts", text: "Follow every big moment with live streams, commentary, and community drops." },
      { title: "Be Part of It", text: "Support your favorites, learn new strategies, and bring that energy into your own matches." },
    ],
  },
  wiki: {
    slug: "wiki",
    label: "Knowledge Base",
    title: "Paladins Wiki",
    description: "Explore the Paladins knowledge base for Champion details, lore, abilities, cards, and game information maintained by the community.",
    destination: "https://paladins.fandom.com/wiki/Paladins_Wiki",
    destinationLabel: "Open the Wiki",
    intro:
      "Looking for Champion lore, ability details, cards, or patch history? The community wiki is the place to dive deep into the Realm.",
    links: [
      {
        label: "Champions",
        href: "/champions/",
        description: "Browse Champions on this site and jump into their roles, titles, and playstyles.",
        icon: "wiki",
        cta: "Browse Champions",
      },
      {
        label: "Paladins Wiki",
        href: "https://paladins.fandom.com/wiki/Paladins_Wiki",
        description: "Read community-maintained guides, lore, and detailed game information.",
        icon: "external",
        cta: "Visit Wiki",
      },
      {
        label: "Game Modes",
        href: "/#game-modes",
        description: "Get a quick overview of Siege, Onslaught, Team Deathmatch, and Ranked.",
        icon: "esports",
        cta: "See Modes",
      },
    ],
    highlights: [
      { title: "Champion Details", text: "Find abilities, cards, talents, and lore for every Champion of the Realm." },
      { title: "Game Knowledge", text: "Learn mechanics, maps, items, and history curated by dedicated players." },
      { title: "Community Built", text: "The wiki grows with the community — discover knowledge and share what you know." },
    ],
  },
  merchandise: {
    slug: "merchandise",
    label: "Official Gear",
    title: "Paladins Merchandise",
    description: "Show your Paladins pride with official merchandise, apparel, and collectibles inspired by the Champions of the Realm.",
    destination: "https://www.hirezstudios.com/merch/",
    destinationLabel: "Shop Merchandise",
    intro:
      "Bring the Realm into the real world. Official Paladins gear lets you represent your favorite Champions wherever you go.",
    links: [
      {
        label: "Official Store",
        href: "https://www.hirezstudios.com/merch/",
        description: "Browse official Hi-Rez merchandise and Paladins-inspired gear.",
        icon: "merch",
        cta: "Shop Now",
      },
      {
        label: "Champions",
        href: "/champions/",
        description: "Find your main and represent the Champion that matches your playstyle.",
        icon: "wiki",
        cta: "Meet Champions",
      },
      {
        label: "Community",
        href: "/community/",
        description: "Join the community and share your favorite Paladins moments and style.",
        icon: "forum",
        cta: "Get Connected",
      },
    ],
    highlights: [
      { title: "Rep Your Main", text: "From classic logos to Champion-inspired designs, wear the Realm with pride." },
      { title: "Official Gear", text: "Find merchandise backed by the creators of Paladins." },
      { title: "Gifts for Fans", text: "Perfect for the teammate who always locks in your favorite Champion." },
    ],
  },
  forum: {
    slug: "forum",
    label: "Community Discussion",
    title: "Paladins Forums",
    description: "Join the Paladins community discussion, share feedback, find teammates, and talk strategy with players around the world.",
    destination: "https://www.paladins.com/community",
    destinationLabel: "Visit Community",
    intro:
      "The Realm is better with friends. Connect with players, swap strategies, share feedback, and stay close to the Paladins community.",
    links: [
      {
        label: "Official Discord",
        href: "https://discord.com/invite/paladinsgame",
        description: "Chat live with the Paladins community, find groups, and get the latest updates.",
        icon: "forum",
        cta: "Join Discord",
      },
      {
        label: "Reddit",
        href: "https://www.reddit.com/r/Paladins/",
        description: "Discuss patches, share clips, and join community conversations on Reddit.",
        icon: "external",
        cta: "Open Reddit",
      },
      {
        label: "Support",
        href: "https://support.hirezstudios.com/",
        description: "Need help with your account or a game issue? Reach out to Hi-Rez Support.",
        icon: "external",
        cta: "Get Support",
      },
    ],
    highlights: [
      { title: "Find Teammates", text: "Squad up with players who love the same modes and Champions you do." },
      { title: "Share Feedback", text: "Talk balance, maps, and ideas with a passionate community." },
      { title: "Stay Informed", text: "Follow discussions around updates, events, and community creations." },
    ],
  },
};
