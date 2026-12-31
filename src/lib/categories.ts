// The subcategories inside each topic. src/lib/sections.ts uses them to build the sections that the sidebar,
// the home page's section menu and each guide's breadcrumb all share, so they always agree on which guide is where.
//
// Most guides name their subcategory with `category:` in their front matter. The rules here place the rest
// (and any new guide that leaves it out) from words in the title, then the description. They are tested top to
// bottom and the first match wins, so the narrower rules come first.
// `order` is how the subcategories show: where to start, then kinds of project from the most common to the most
// specialised, and the guides no rule matched (`rest`) last.

export type CategorySet = {
  rules: [string, RegExp][]
  order: string[]
  rest?: string
  restFirst?: boolean
  minCategory?: number
}

// Topics with no set of their own (Bots) use this.
export const defaultCategories: CategorySet = {
  rules: [
    [
      'Start here',
      /\b(basics?|intro|introduction|getting started|start here|first)\b/i
    ]
  ],
  order: ['Start here']
}

export const topicCategories: Record<string, CategorySet> = {
  Web: {
    rules: [
      [
        'Servers and self-hosting',
        /\b(self-?host\w*|host (your|on)|tunnels?|ngrok|nest|docker|containers?|compose|jellyfin|immich|navidrome|pi-hole|media server|minecraft server|domain)\b/i
      ],
      [
        'Browser extensions',
        /\b(extensions?|userscripts?|bookmarklets?|add-?ons?)\b/i
      ],
      [
        'APIs and backends',
        /\b(apis?|backend|express|databases?|firebase|websockets?|flask|django|fastapi|hono|gin|serverless|webhooks?|graphql|sql|scrap\w*)\b/i
      ],
      [
        'Frameworks',
        /\b(react|vue|svelte|next\.?js|angular|astro|web components?)\b/i
      ],
      [
        'Music and sound',
        /\b(music|audio|sound|tunes?|synth|drum|speech|speak)\b/i
      ],
      [
        'Graphics and animation',
        /\b(canvas|p5|three\.?js|3d|vr|ar|animat\w*|art|paint\w*|draw\w*|fractals?|particles?|patterns?|snow ?globe|sketch)\b/i
      ],
      [
        'Websites and CSS',
        /\b(css|html|websites?|site|layouts?|landing|portfolio|blog|responsive|navbar|flexbox|tailwind|fonts?|parallax|scrapbook)\b/i
      ]
    ],
    order: [
      'Start here',
      'Websites and CSS',
      'Web apps',
      'Frameworks',
      'APIs and backends',
      'Servers and self-hosting',
      'Browser extensions',
      'Graphics and animation',
      'Music and sound'
    ],
    rest: 'Web apps'
  },
  Games: {
    rules: [
      ['Sprig', /\bsprig\b/i],
      [
        'Visual novels',
        /\b(visual novels?|storyboard|storytelling|renpy|ren'py|twine|dialogue)\b/i
      ],
      ['Minecraft', /\bminecraft\b/i],
      [
        'Game resources',
        /\b(assets?|sprites?|pixel art|resources|music theory)\b/i
      ],
      ['Music and sound', /\b(music|sound|rhythm|midi|jukebox|audio)\b/i],
      [
        'Game engines',
        /(\b(godot|gamemaker|pico-8|unity|roblox|micro:bit|engine)\b|LÖVE)/i
      ],
      [
        'Classic games',
        /\b(snake|pac-?man|breakout|tic tac toe|rock paper|hangman|battleship|flappy|platformer|maze|memory|dodg\w*|clicker|dice|adventure)\b/i
      ]
    ],
    order: [
      'Start here',
      'Classic games',
      'Games in the terminal',
      'Game engines',
      'Sprig',
      'Visual novels',
      'Minecraft',
      'Music and sound',
      'Game resources'
    ],
    rest: 'More games',
    minCategory: 2
  },
  Hardware: {
    rules: [
      ['Tamagotchi', /\btamagotchi\b/i],
      ['USB hub', /\busb hub\b/i],
      [
        'Keyboards and macropads',
        /\b(keyboards?|macropad|hackpad|qmk|midi|mouse)\b/i
      ],
      ['Robotics', /\b(robots?|robotics|ros ?2?|teleop|imu|gyro)\b/i],
      ['Raspberry Pi', /\b(raspberry|raspi|pi)\b/i],
      [
        'Arduino and microcontrollers',
        /\b(arduino|uno|esp32|led|microcontrollers?|blink)\b/i
      ]
    ],
    order: [
      'Start here',
      'Arduino and microcontrollers',
      'Raspberry Pi',
      'Keyboards and macropads',
      'Tamagotchi',
      'USB hub',
      'Robotics',
      'Projects'
    ],
    rest: 'Projects'
  },
  PCB: {
    rules: [
      [
        'Learn PCB design',
        /\b(tutorial|kicad|easyeda|footprints?|symbols?|drc|schematics?|basics?|intro\w*)\b/i
      ]
    ],
    order: ['Learn PCB design', 'Parts to design with', 'Boards to build'],
    rest: 'Boards to build'
  },
  CAD: {
    rules: [
      ['3D printing', /\b(3d[- ]?print\w*|printers?|corexy|hinges?)\b/i],
      ['Cases and enclosures', /\b(cases?|enclosures?|shell|holes)\b/i],
      ['Learn CAD', /\b(onshape|freecad|tinkercad|fusion|basics?|intro\w*)\b/i]
    ],
    order: [
      'Learn CAD',
      'Cases and enclosures',
      'Things to design',
      '3D printing'
    ],
    rest: 'Things to design'
  },
  Software: {
    rules: [
      [
        'Security and ciphers',
        /\b(password|hash\w*|cipher|crypt\w*|security)\b/i
      ],
      [
        'Data and charts',
        /\b(data|charts?|graphs?|visuali[sz]\w*|stocks?|fibonacci)\b/i
      ],
      [
        'Graphics and art',
        /\b(turtle|shapes?|draw\w*|art|shaders?|snowman|christmas)\b/i
      ],
      ['Learn to code', /\b(basics?|intro\w*|first|learn|getting started)\b/i]
    ],
    order: [
      'Learn to code',
      'How computers work',
      'Build a language or engine',
      'Programs to build',
      'Graphics and art',
      'Blot drawings',
      'Data and charts',
      'Security and ciphers'
    ],
    rest: 'Programs to build'
  },
  Terminal: {
    rules: [
      ['Shell scripting', /\b(bash|fish|zsh|shell scripts?|scripting)\b/i],
      ['Linux', /\b(linux|ricing|rice|ubuntu|packages?|desktop)\b/i]
    ],
    order: ['Start here', 'Shell scripting', 'Linux', 'Terminal apps'],
    rest: 'Terminal apps'
  },
  AI: {
    rules: [
      [
        'Machine learning',
        /\b(machine learning|train\w*|recogni\w*|teachable|neural|classif\w*|predict\w*)\b/i
      ]
    ],
    order: ['Use AI in your apps', 'Machine learning'],
    rest: 'Use AI in your apps'
  },
  Clubs: {
    rules: [
      [
        'Start a club',
        /\b(first meeting|second meeting|sponsor|venue|sign-?ups?|leadership|start\w* a club)\b/i
      ]
    ],
    order: ['Start a club', 'Meetings and events'],
    rest: 'Meetings and events'
  },
  // Shown as "Tools and resources" (topicLabel in src/lib/topics.ts); guides still use topics: [Tools].
  Tools: {
    rules: [
      [
        'Hardware',
        /\b(pcbs?|kicad|jlcpcb|bom|schematics?|sourcing|parts|hardware|soldering|design tips)\b/i
      ],
      [
        'Software',
        /\b(git|github|readme|markdown|code|hackatime|devlog|software|setup|set up|ide)\b/i
      ]
    ],
    order: ['Software', 'Hardware', 'Other'],
    rest: 'Other'
  }
}

export const setFor = (topic: string): CategorySet =>
  topicCategories[topic] ?? defaultCategories

// The subcategory the rules give a guide inside a topic: its title decides first, then its description.
// undefined means no rule matched. A guide's own `category` wins over this (see sectionOf in src/lib/sections.ts).
export function categoryOf(
  topic: string,
  title: string,
  description = ''
): string | undefined {
  const { rules } = setFor(topic)
  const hit =
    rules.find(([, re]) => re.test(title)) ??
    rules.find(([, re]) => re.test(description))
  return hit?.[0]
}
