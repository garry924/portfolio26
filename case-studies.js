export const projects = [
  {
    id: 'tripPlanner',
    slug: 'settlethat',
    name: 'SettleThat',
    subtitle: 'Split expenses and plan a trip',
    tags: ['Product design', 'Travel'],
    tagline: 'One trip, one shared plan.',
    overview:
      'Friends can build an itinerary, keep bookings together and work out who owes what. I designed the trip overview to put the next activity and the running total within reach.',
    problem:
      'A single booking can leave one person chasing several friends for money. I wanted the group to see what each person paid and settle up without leaving the trip plan.',
    choices: [
      [
        'Plan the day',
        'Start with an uploaded itinerary or an AI draft. The group can adjust the schedule as plans change.',
      ],
      [
        'Split the bill',
        'Each expense records who paid and who shared it. The balance updates as friends add costs.',
      ],
      [
        'Settle up',
        'The final screen turns the group’s expenses into a short list of payments between friends.',
      ],
    ],
    cta: '10 app screens',
    likes: 11,
    url: null,
  },
  {
    id: 'pixelgame',
    slug: 'visual-craft',
    name: 'Visual Craft',
    subtitle: 'A pixel art platformer',
    tags: ['Game design', 'Pixel art'],
    tagline: 'A game drawn pixel by pixel.',
    overview:
      'Visual Craft was my first game design project. I built a small world around a pixel character and explored how a few frames could give each movement a different weight.',
    problem:
      'At 32 pixels, the position of a hand or foot can change the whole pose. I needed the player to read a jump, a landing and a run against a detailed background.',
    choices: [
      [
        'Silhouette',
        'I checked poses at game size so the character’s outline would stay readable in motion.',
      ],
      [
        'Timing',
        'I used short loops for idle, run and jump cycles, adjusting the time spent on each pose.',
      ],
      [
        'Process',
        'The project follows the sprite from early sketches to the finished animation sheets.',
      ],
    ],
    cta: 'See the game artwork',
    likes: 47,
    url: 'https://www.behance.net/gallery/228367639/My-First-Game-Design-Project',
  },
  {
    id: 'gaurdian',
    slug: 'gaurdian',
    name: 'Gaurdian',
    subtitle: 'Community animal care',
    tags: ['UI/UX', 'Animal care'],
    tagline: 'Help for animals in your community.',
    overview:
      'Gaurdian brings animal care, local reporting and shelter support into one app. I designed separate paths for finding care advice, reporting an animal in need and supporting a shelter.',
    problem:
      'Someone who spots an injured animal needs a fast way to share its location. A donor needs to know where the money goes. I gave each task its own starting point on the home screen.',
    choices: [
      [
        'Care assistant',
        'A conversation helps people describe a concern and find guidance on when to contact a vet.',
      ],
      [
        'Shelter updates',
        'Shelters can share receipts and updates so donors can see how their contributions were used.',
      ],
      [
        'Report an animal',
        'The report pairs a location with a short video so responders can see what happened and where.',
      ],
    ],
    cta: 'Explore Gaurdian',
    likes: 67,
    url: 'https://girikshitk.github.io/Gaurdian-Web/',
  },
  {
    id: 'aura',
    slug: 'aura',
    name: 'AURA',
    subtitle: 'Inside a wireless earbud',
    tags: ['3D interaction', 'Product visualization'],
    tagline: 'An earbud, layer by layer.',
    overview:
      'AURA is a scroll-controlled 3D product study. As the earbud opens, the shell, driver and acoustic chamber separate along a shared axis so you can see how they fit together.',
    problem:
      'A product photo hides the parts that shape the sound. A technical diagram shows them all at once. I used scrolling to let the viewer pause at each part and put the earbud back together.',
    choices: [
      [
        'Motion',
        'The parts move apart in sequence, keeping their original order visible throughout the transition.',
      ],
      ['Sound', 'Pulsing rings around the earbud give sound a visible presence in the scene.'],
      [
        'Detail on demand',
        'Short labels appear alongside individual parts so the viewer can inspect one detail at a time.',
      ],
    ],
    cta: 'Take AURA apart',
    likes: 64,
    url: 'https://girikshitk.github.io/AURA-Earbud/',
  },
  {
    id: 'valueline',
    slug: 'valueline',
    name: 'Valueline',
    subtitle: 'A kitchen in 3D',
    tags: ['WebGL', 'Spatial design'],
    tagline: 'A kitchen you can explore.',
    overview:
      'Valueline is a browser-based 3D kitchen walkthrough. I worked on how people move through the space, inspect surfaces and see products in the context of the room.',
    problem:
      'A catalogue photo gives you one angle. I wanted people to judge the height of the counter, the depth of the island and the relationship between finishes from their own point of view.',
    choices: [
      ['Viewpoint', 'Drag to change the viewing angle and inspect the room from different positions.'],
      ['Materials', 'Look at a finish alongside the counters, cabinetry and lighting that surround it.'],
      [
        'Browser access',
        'The WebGL experience opens directly in a browser, so there’s no separate app to install.',
      ],
    ],
    cta: 'Step inside the kitchen',
    likes: 59,
    url: 'https://valueline-3d-viewer.netlify.app/',
  },
  {
    id: 'redthumb',
    slug: 'redthumb3d',
    name: 'RedThumb3D',
    subtitle: '3D-printed collectibles',
    tags: ['E-commerce', '3D printing'],
    tagline: 'A closer look at collectible figures.',
    overview:
      'I co-founded RedThumb3D and designed its website. The catalogue gives each 3D-printed figure room to show its silhouette, surface details and scale.',
    problem:
      'A thumbnail makes it hard to judge how a digital model will look on a shelf. I put the model preview and dimensions together so visitors could inspect a figure before choosing a print.',
    choices: [
      [
        'Model preview',
        'Visitors can turn a model in the browser to look at details on the sides and back.',
      ],
      [
        'Print scale',
        'Measurements sit beside the figurines so collectors can compare sizes before printing.',
      ],
      [
        'Catalogue',
        'A consistent image scale and layout make it easier to scan the collection and open a model.',
      ],
    ],
    cta: 'Browse RedThumb3D',
    likes: 34,
    url: 'https://girikshitk.github.io/RedThumb3D/',
  },
];

export const trips = [
  ['Upload itinerary', 'Build_App_from_Data_(2)'],
  ['Itinerary', 'Build_App_from_Data_(1)'],
  ['Settlements', 'Build_App_from_2Data'],
  ['Profile', 'Build_App_from_Data-1'],
  ['Trip overview', 'Build_App_from_Data'],
  ['Add expense', 'Build_App_from_Data_(3)'],
  ['Trip assistant', 'Build_App_from_Data_(4)'],
  ['Trip readiness', 'Build_App_from_Data_(5)'],
  ['Your trips', 'Build_App_from_Data_(6)'],
  ['Add activity', 'Build_App_from_Data_(7)'],
];

export const animalCare = [
  ['Welcome', 'welcome'],
  ['Log in', 'log-in'],
  ['Home', 'home'],
  ['Community', 'community'],
  ['AI care assistant', 'ai-care'],
  ['Report an animal', 'report-animal'],
  ['Donate', 'donate'],
  ['Shelter details', 'shelter-details'],
];
