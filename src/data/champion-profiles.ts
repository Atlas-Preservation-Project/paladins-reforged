/**
 * Datos de los perfiles de campeón que usa la plantilla `src/pages/champions/[slug].astro`.
 *
 * Para añadir un campeón nuevo solo agrega un objeto a `championProfiles` con las
 * rutas de sus imágenes (dentro de `public/assets/champions/<slug>/`) y sus textos.
 * La plantilla genera automáticamente la ruta `/champions/<slug>/` mediante getStaticPaths().
 */

export type ChampionRole = "Damage" | "Front Line" | "Flanker" | "Support";
export type CardRarity = "common" | "rare" | "epic";

export interface ChampionTalent {
  name: string;
  description: string;
  /** Imagen de la moneda del talento */
  image: string;
}

export interface ChampionVideo {
  /** ID del vídeo de YouTube (se carga con la IFrame Player API) */
  youtubeId: string;
  /** Segundos de inicio del clip de la habilidad (opcional) */
  start?: number;
  /** Segundos de fin del clip de la habilidad (opcional) */
  end?: number;
}

export interface ChampionAbility {
  name: string;
  description: string;
  /** Icono de la habilidad */
  image: string;
  /** Vídeo de YouTube que se reproduce al seleccionar la habilidad */
  video?: ChampionVideo;
}

export interface ChampionCard {
  name: string;
  /** Descripción del rango indicado en `rank` */
  description: string;
  /** Descripciones alternativas por rango (opcional; el filtro de rangos las usa si existen) */
  descriptionByRank?: Partial<Record<1 | 2 | 3 | 4 | 5, string>>;
  /** Arte de la carta */
  artwork: string;
  /** Rango de la carta (1-5); define el marco /assets/champions/shared/frame-<rank>.png */
  rank: number;
  /** Rareza de la carta; define el cristal /assets/champions/shared/crystal-<rarity>.png */
  rarity?: CardRarity;
}

export interface ChampionProfile {
  slug: string;
  name: string;
  title: string;
  role: ChampionRole;
  /** Color del subtítulo del campeón (por defecto #c7e351) */
  titleColor?: string;
  /** Imagen de fondo del header */
  headerImage: string;
  talents: ChampionTalent[];
  abilities: ChampionAbility[];
  cards: ChampionCard[];
}

export const championProfiles: ChampionProfile[] = [
  {
    slug: "cassie",
    name: "Cassie",
    title: "The Hunter's Daughter",
    role: "Damage",
    titleColor: "#c7e351",
    headerImage: "/assets/champions/cassie/header.png",
    talents: [
      {
        name: "Big Game",
        description:
          "For 4s after hitting an enemy with Disengage, your weapon shots deal an additional 8% of that enemy's maximum Health as damage.",
        image: "/assets/champions/cassie/big-game.png",
      },
      {
        name: "Exaction",
        description:
          "For 8s after using Dodge Roll, your next weapon shot's damage is increased by 30%.",
        image: "/assets/champions/cassie/exaction.png",
      },
      {
        name: "Impulse",
        description:
          "Blast Shot has its damage increased by 150 and its Cooldown decreased by 2s.",
        image: "/assets/champions/cassie/impulse.png",
      },
    ],
    abilities: [
      {
        name: "Crossbow",
        description:
          "Fire a crossbow bolt every 0.75s that deals 680 damage. Has a maximum Ammo count of 6 and is fully effective up to 300 units.",
        image: "/assets/champions/cassie/crossbow.jpg",
        video: { youtubeId: "tqyo86zWrDE", start: 204, end: 208 },
      },
      {
        name: "Disengage",
        description:
          "Shoot an arrow that deals 200 damage and blasts the target backward. Shooting a target out of the air after knocking them back with Disengage deals 30% more damage.",
        image: "/assets/champions/cassie/disengage.jpg",
        video: { youtubeId: "tqyo86zWrDE", start: 208, end: 212 },
      },
      {
        name: "Blast Shot",
        description:
          "Fire an explosive projectile that deals 450 damage and reduces healing by 50% for 3s.",
        image: "/assets/champions/cassie/blast-shot.jpg",
        video: { youtubeId: "tqyo86zWrDE", start: 212, end: 216 },
      },
      {
        name: "Dodge Roll",
        description:
          "Quickly roll in the direction you are moving. The damage of your next shot is increased by 30%.",
        image: "/assets/champions/cassie/dodge-roll.jpg",
        video: { youtubeId: "tqyo86zWrDE", start: 216, end: 220 },
      },
      {
        name: "Scout",
        description:
          "Send your bird into the sky for 8s, revealing enemies to allies and increasing your Movement Speed by 30%. While this effect is active, you are Immune to Crowd Control.",
        image: "/assets/champions/cassie/scout.jpg",
        video: { youtubeId: "tqyo86zWrDE", start: 220, end: 224 },
      },
    ],
    cards: [
      {
        name: "Blast Shower",
        description:
          "Reduce the Cooldown of Blast Shot by 2.5s for each enemy it hits.",
        artwork: "/assets/champions/cassie/blast-shower.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Drain Life",
        description: "Heal for 375 over 2s for each enemy hit by Blast Shot.",
        artwork: "/assets/champions/cassie/drain-life.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Excitement",
        description:
          "Reduce the Cooldown of Dodge Roll by 5s after hitting an enemy with Disengage.",
        artwork: "/assets/champions/cassie/excitement.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Fatal Sign",
        description:
          "Increase your Reload Speed by 60% for 5s after getting an Elimination.",
        artwork: "/assets/champions/cassie/fatal-sign.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Incitement",
        description:
          "Reduce the Cooldown of Dodge Roll by 5s if you hit an enemy with your first weapon shot after using Dodge Roll.",
        artwork: "/assets/champions/cassie/incitement.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Intense Training",
        description:
          "Increase your Movement Speed by 50% for 1.5s after using Dodge Roll.",
        artwork: "/assets/champions/cassie/intense-training.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Kinetics",
        description: "Generate 5 Ammo for each enemy hit by Blast Shot.",
        artwork: "/assets/champions/cassie/kinetics.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Lunge",
        description:
          "Increase the distance traveled when using Dodge Roll by 50%.",
        artwork: "/assets/champions/cassie/lunge.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Megaton",
        description: "Apply a Knockback of 1250 to enemies hit by Blast Shot.",
        artwork: "/assets/champions/cassie/megaton.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Onslaught",
        description: "Activating Dodge Roll heals you for 375.",
        artwork: "/assets/champions/cassie/onslaught.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Quiver",
        description: "Increase your maximum Ammo by 5.",
        artwork: "/assets/champions/cassie/quiver.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Raze",
        description:
          "Increase the Knockback applied to enemies by Disengage by 40%.",
        artwork: "/assets/champions/cassie/raze.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Sky Warden",
        description: "Heal for 625 after hitting an enemy with Disengage.",
        artwork: "/assets/champions/cassie/sky-warden.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Somersault",
        description:
          "Reset the Cooldown of Dodge Roll after dropping to or below 75% Health.",
        artwork: "/assets/champions/cassie/somersault.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Territorial",
        description: "Reduce the Cooldown of Disengage by 5s.",
        artwork: "/assets/champions/cassie/territorial.jpg",
        rank: 5,
        rarity: "common",
      },
      {
        name: "Tumble",
        description: "Increase your maximum Health by 250.",
        artwork: "/assets/champions/cassie/tumble.jpg",
        rank: 5,
        rarity: "common",
      },
    ],
  },
];

export function getChampionProfile(slug: string): ChampionProfile | undefined {
  return championProfiles.find((profile) => profile.slug === slug);
}
