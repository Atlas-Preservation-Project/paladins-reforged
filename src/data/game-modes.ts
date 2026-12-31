export type GameMode = {
  slug: 'siege' | 'team-deathmatch' | 'onslaught';
  name: string;
  tagline: string;
  description: string;
  players: string;
  duration: string;
  image: string;
  href: string;
  objective: string;
  howToWin: string[];
  tips: string[];
};

export const gameModes: GameMode[] = [
  {
    slug: 'siege',
    name: 'Siege',
    tagline: 'Capture the objective then push the payload.',
    description:
      'The classic Paladins game mode. Face off against the enemy team to secure a Capture Point, then push the Payload towards your opponent’s base. If your enemies capture the point, rally your defenses and earn a point for holding them back. Once you feel confident in your performance, queue Competitive Siege and climb the ranks to become a Champion in your own right!',
    players: '5v5',
    duration: '45-60 minutes',
    image: '/assets/game-modes/siege.jpg',
    href: '/game-modes/siege',
    objective: 'Capture the point, then escort the payload to the enemy base.',
    howToWin: [
      'Contest and capture the central objective to earn the right to push.',
      'Escort the payload by standing near it while keeping enemies away.',
      'Defend when the enemy team takes control and stop their push.',
      'Outscore the opposing team through successful captures and payload progress.',
    ],
    tips: [
      'Balance your team with Front Line, Damage, Support, and Flanker roles.',
      'Group up for the initial capture fight — arriving late can cost the round.',
      'Do not overcommit to the payload; zone enemies and control space around it.',
      'Swap loadout cards between rounds to counter the enemy composition.',
    ],
  },
  {
    slug: 'team-deathmatch',
    name: 'Team Deathmatch',
    tagline: 'Eliminate enemy players in a race to 40 kills.',
    description:
      'Unbridled team vs. team combat at its best. Assemble a squad of your favorite Champions and frag your enemies. The first team to 40 kills wins. It’s Team Deathmatch, Paladins style.',
    players: '5v5',
    duration: '45-60 minutes',
    image: '/assets/game-modes/team-deathmatch.jpg',
    href: '/game-modes/team-deathmatch',
    objective: 'Eliminate enemy Champions and reach the kill limit first.',
    howToWin: [
      'Work with your team to secure eliminations across the map.',
      'The first team to reach 40 kills wins the match.',
      'Avoid feeding unnecessary deaths — every elimination counts for the enemy.',
    ],
    tips: [
      'Stick with teammates to win trades instead of taking isolated duels.',
      'Pick Champions with strong damage or sustain for constant skirmishes.',
      'Control health pickups and high-ground positions when available.',
      'Use ultimates to swing grouped fights and secure multi-kills.',
    ],
  },
  {
    slug: 'onslaught',
    name: 'Onslaught',
    tagline: 'Slay your enemies and control the objective to win.',
    description:
      'Two teams. One Control Point. Capture and hold the center point in King of the Hill-style gameplay with a Paladins twist. Slay your enemies to keep them off the point and earn 5 tickets for your team. Plus, get 1 ticket per second your team controls the point. The first team to 400 tickets wins.',
    players: '5v5',
    duration: '~15 minutes',
    image: '/assets/game-modes/onslaught.jpg',
    href: '/game-modes/onslaught',
    objective: 'Control the point and earn tickets through kills and objective control.',
    howToWin: [
      'Hold the central Control Point to earn 1 ticket per second for your team.',
      'Earn 5 tickets for each enemy Champion your team slays.',
      'Keep enemies off the point to deny their ticket income.',
      'The first team to 400 tickets wins.',
    ],
    tips: [
      'Balance point control with smart aggression — kills accelerate your lead.',
      'Front Line Champions can anchor the point while teammates pick off targets.',
      'Do not chase too far off the objective; tickets from control add up fast.',
      'Coordinate ultimates to wipe the enemy team and capture the point safely.',
    ],
  },
];

export function getGameMode(slug: string) {
  return gameModes.find((mode) => mode.slug === slug);
}
