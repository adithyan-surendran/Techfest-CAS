import { Event } from '../types';

export const events: Event[] = [
  // ==========================================
  // TECHNICAL EVENTS
  // ==========================================
  {
    id: 'output-prediction',
    title: 'Output Prediction',
    category: 'Technical',
    tagline: 'Read the code. Predict the output.',
    description: 'Test your programming logic by analyzing code snippets and predicting their exact outputs. Accuracy and speed will determine the winner.',
    date: 'Day 1 — Jan 07',
    time: '11:30 AM – 12:30 PM',
    teamSize: 'Individual / 2 Members',
    icon: 'Binary',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '1st: ₹1,000',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: '20 Slots',
    rules: [
      'Participants may compete individually or in teams of 2.',
      'Participants must predict the output of given code snippets.',
      'Answers must be submitted within the given time.',
      'External assistance is not allowed.',
      'Correctness and time will determine the results.'
    ]
  },
  {
    id: 'hackathon',
    title: 'Hackathon',
    category: 'Technical',
    tagline: 'Think. Build. Innovate.',
    description: 'A team-based innovation challenge where participants identify problems and develop creative technology solutions. Present your ideas, build prototypes and demonstrate your innovation.',
    date: 'Day 2 — Jan 08',
    time: '10:00 AM – 04:00 PM',
    teamSize: '2–4 Members',
    icon: 'Cpu',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Lab',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '₹4,000',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: '10 Slots',
    bringLaptop: true,
    rules: [
      'Each team must have 2–4 members.',
      'Teams must develop solutions based on the given theme or problem statement.',
      'Try to bring your laptop.',
      'Plagiarism and copying existing projects without acknowledgment are prohibited.',
      'Teams must present their project within the allotted time.',
      'Judging will be based on innovation, functionality and presentation.',
      'Judges\' decisions will be final.'
    ]
  },
  {
    id: 'debugging',
    title: 'Debugging',
    category: 'Technical',
    tagline: 'Find the bug. Fix the code.',
    description: 'Identify programming errors, correct faulty code and solve debugging challenges within a limited time. Accuracy and speed are the keys to winning.',
    date: 'Day 2 — Jan 08',
    time: '10:30 AM – 11:30 AM',
    teamSize: 'Individual',
    icon: 'Bug',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Lab',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '₹1,000',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: '20 Slots',
    bringLaptop: true,
    rules: [
      'Individual participation only.',
      'Participants must identify and correct the given errors.',
      'Try to bring your laptop.',
      'Solutions must be submitted within the allotted time.',
      'External assistance is prohibited.',
      'The fastest correct solutions will receive priority.'
    ]
  },

  // ==========================================
  // WORKSHOP EVENTS
  // ==========================================
  {
    id: 'workshop-mern-stack',
    title: 'Workshop: MERN Stack',
    category: 'Workshop',
    tagline: 'Build full-stack web apps with MongoDB, Express, React & Node.',
    description: 'Hands-on workshop diving into full-stack web development using the MERN stack (MongoDB, Express.js, React, Node.js). Learn RESTful API design, database schemas, and modern frontend integration.',
    date: 'Day 1 — Jan 07',
    time: '11:00 AM – 01:00 PM',
    teamSize: 'Individual',
    icon: 'Cpu',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '',
    eligibility: 'Open to students & external participants.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 (Students) / ₹100 (Others)',
    slots: '50 Slots',
    bringLaptop: true,
    rules: [
      'Try to bring your laptop (with Node.js and code editor installed if possible).',
      'Reporting at the venue 15 minutes before the session is required.',
      'Active participation in hands-on exercises is encouraged.',
      'Workshop materials and guided instructions will be provided.'
    ]
  },
  {
    id: 'workshop-strategic-prompting',
    title: 'Workshop: Mastering Strategic Prompting',
    category: 'Workshop',
    tagline: 'Engineer intelligence. Master GenAI.',
    description: 'An advanced workshop on strategic prompt engineering, chain-of-thought methodologies, system prompts, role orchestration, and building production-ready AI workflows with modern LLMs.',
    date: 'Day 1 — Jan 07',
    time: '01:30 PM – 04:30 PM',
    teamSize: 'Individual',
    icon: 'Cpu',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '',
    eligibility: 'Open to students & external participants.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 (Students) / ₹100 (Others)',
    slots: '50 Slots',
    bringLaptop: true,
    rules: [
      'Try to bring your laptop for hands-on prompt engineering exercises.',
      'Participants should have access to a device with internet connectivity.',
      'Learn practical techniques for structured AI prompting.',
      'Attendance for the full duration is required for certificate eligibility.'
    ]
  },
  {
    id: 'workshop-password-phishing',
    title: 'Workshop: Password Attacks & Phishing Awareness',
    category: 'Workshop',
    tagline: 'Analyze threats. Fortify defenses.',
    description: 'A hands-on cybersecurity workshop by Offenso Hacking exploring password vulnerabilities, brute-force & dictionary attacks, phishing email anatomy, spoofing tactics, and modern defensive authentication.',
    date: 'Day 2 — Jan 08',
    time: '10:00 AM – 12:00 PM',
    teamSize: 'Individual',
    icon: 'Shield',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '',
    eligibility: 'Open to students & external participants.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 (Students) / ₹100 (Others)',
    slots: '50 Slots',
    bringLaptop: true,
    rules: [
      'Try to bring your laptop for interactive cybersecurity demonstrations.',
      'Demonstrations are strictly for educational and defense awareness purposes.',
      'Unauthorized penetration testing or exploitation on campus network is strictly prohibited.',
      'Follow the cyber safety code of conduct.'
    ]
  },
  {
    id: 'workshop-git-github',
    title: 'Workshop: Git & GitHub',
    category: 'Workshop',
    tagline: 'Master version control & open collaboration.',
    description: 'Comprehensive hands-on workshop led by Muhammed Shabeer covering Git fundamentals, staging, commits, branch management, merge conflict resolution, and collaborative GitHub open-source workflows.',
    date: 'Day 2 — Jan 08',
    time: '02:00 PM – 04:00 PM',
    teamSize: 'Individual',
    icon: 'GitBranch',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '',
    eligibility: 'Open to students & external participants.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 (Students) / ₹100 (Others)',
    slots: '20 Slots',
    bringLaptop: true,
    rules: [
      'Try to bring your laptop (with Git installed if possible).',
      'Reporting at the venue 15 minutes before the session is required.',
      'Active participation in hands-on exercises is encouraged.',
      'Workshop materials and completion guidance will be provided.'
    ]
  },

  // ==========================================
  // CREATIVE EVENTS
  // ==========================================
  {
    id: 'face-painting',
    title: 'Face Painting',
    category: 'Creative',
    tagline: 'Paint your vision. Express through art.',
    description: 'Unleash your artistic flair in a creative face painting competition. Transform faces into vivid thematic artworks based on the announced fest theme.',
    date: 'Day 1 — Jan 07',
    time: '11:30 AM – 01:30 PM',
    teamSize: '2 Members',
    icon: 'Palette',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '1st: ₹1,000 | 2nd: ₹500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Team',
    slots: '20 Slots',
    rules: [
      'Each team must consist of 2 members (one artist and one model).',
      'Participants should bring their own skin-safe paints and brushes.',
      'Artwork must align with the theme announced at the venue.',
      'Use of stencils, stickers, or pre-painted references is prohibited.',
      'Judging will be based on creativity, neatness, theme relevance, and visual impact.'
    ]
  },
  {
    id: 'mobile-photography',
    title: 'Mobile Photography',
    category: 'Creative',
    tagline: 'Frame the moment. Tell a story.',
    description: 'Capture compelling perspectives across the campus using only your smartphone camera. Showcase composition, lighting, and storytelling through original on-spot shots.',
    date: 'Day 1 — Jan 07',
    time: '10:00 AM – 04:00 PM',
    teamSize: 'Individual',
    icon: 'Camera',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Campus',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '1st: ₹500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: 'No Fixed Slots',
    rules: [
      'Individual participation only.',
      'Photographs must be captured on-campus during the event hours using a mobile phone only.',
      'DSLR, mirrorless cameras, and drones are strictly not allowed.',
      'Heavy manipulation, AI generation, or watermarks are prohibited; basic color adjustments only.',
      'Original photo with EXIF metadata must be submitted before the deadline.'
    ]
  },
  {
    id: 'reel-making',
    title: 'Reel Making',
    category: 'Creative',
    tagline: 'Shoot. Edit. Captivate.',
    description: 'Create a high-energy short-form vertical reel capturing the spirit, action, and vibe of YUGA\'26. Blend creative cinematography, pacing, and editing to stand out.',
    date: 'Day 1 — Jan 07',
    time: '10:00 AM – 04:00 PM',
    teamSize: 'Individual / 2 Members',
    icon: 'Video',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Campus',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '1st: ₹500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: 'No Fixed Slots',
    rules: [
      'Participants may compete individually or in teams of 2.',
      'Footage must be shot on-campus during Day 1 of the fest.',
      'Reel duration should be between 30 and 60 seconds in vertical (9:16) format.',
      'Content must be original and appropriate for a college event.',
      'Judging will consider storytelling, editing transitions, audio sync, and creativity.'
    ]
  },

  // ==========================================
  // GAMING EVENTS
  // ==========================================
  {
    id: 'bgmi',
    title: 'BGMI',
    category: 'Gaming',
    tagline: 'Drop in. Survive. Conquer.',
    description: 'Battle it out in an intense BGMI tournament. Form your squad, develop your strategy, survive the battleground and compete for the ultimate victory.',
    date: 'Day 2 — Jan 08',
    time: '10:00 AM – 04:00 PM',
    teamSize: '4 Members',
    icon: 'Crosshair',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '₹500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: 'No Fixed Slots',
    rules: [
      'Each squad must consist of 4 players.',
      'All participants must complete registration.',
      'Use of hacks, cheats or unfair tools is prohibited.',
      'Players must follow the tournament organizer\'s instructions.',
      'The organizer\'s decision will be final.'
    ]
  },
  {
    id: 'pes',
    title: 'PES / eFootball',
    category: 'Gaming',
    tagline: 'Build your team. Own the pitch.',
    description: 'Compete against other players in an exciting football gaming tournament. Show your skills, tactics and game strategy to become the champion.',
    date: 'Day 2 — Jan 08',
    time: '10:00 AM – 04:00 PM',
    teamSize: 'Individual',
    icon: 'Trophy',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '₹500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: 'No Fixed Slots',
    rules: [
      'Individual participation only.',
      'Knockout format or tournament format as decided by organizers.',
      'Match settings will be announced before the competition.',
      'Unfair gameplay or cheating is prohibited.',
      'Organizer decisions will be final.'
    ]
  },
  {
    id: 'mini-militia',
    title: 'Mini Militia',
    category: 'Gaming',
    tagline: 'Aim sharp. Fight hard. Win big.',
    description: 'Enter the multiplayer battlefield and compete against other players in an exciting Mini Militia tournament. Test your shooting skills and survival strategy.',
    date: 'Day 2 — Jan 08',
    time: '10:00 AM – 04:00 PM',
    teamSize: 'Individual / Team',
    icon: 'Swords',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Classroom',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '₹500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: 'No Fixed Slots',
    rules: [
      'Participation format will be announced by organizers.',
      'All players must complete registration.',
      'Cheating or exploiting game glitches is prohibited.',
      'Players must follow match instructions.',
      'Organizer decisions will be final.'
    ]
  },

  // ==========================================
  // OTHER FESTIVAL EVENTS
  // ==========================================
  {
    id: 'treasure-hunt',
    title: 'Treasure Hunt',
    category: 'Other',
    tagline: 'Follow the clues. Find the treasure.',
    description: 'An exciting campus adventure where teams solve puzzles, follow clues and complete challenges to discover the hidden treasure.',
    date: 'Day 2 — Jan 08',
    time: '10:00 AM – 03:00 PM',
    teamSize: '3–5 Members',
    icon: 'Compass',
    registrationUrl: 'https://forms.gle/uTT3CkMsFMK68Pve9',
    venue: 'Campus',
    deadline: 'January 6, 2027 (Spot registration available on-campus)',
    prizes: '₹2,500',
    eligibility: 'Open to college students.',
    contactPerson: 'Student Coordinator',
    contactPhone: '+91 79073 81377',
    registrationFee: '₹50 / Head',
    slots: '10 Slots',
    rules: [
      'Each team must have 3–5 members.',
      'Teams must follow the given clues in order.',
      'Damaging property or entering restricted areas is prohibited.',
      'Teams must follow the time limit.',
      'The first eligible team to complete the challenge wins.'
    ]
  }
];

// Backwards compatibility alias
export const EVENTS_DATA = events;

// Dynamically calculated prize pool based on active events
export const TOTAL_PRIZE_POOL = events.reduce((sum, event) => {
  if (!event.prizes) return sum;
  const matches = event.prizes.match(/₹\s*[\d,]+/g);
  if (!matches) return sum;
  const eventTotal = matches.reduce((s, m) => s + parseInt(m.replace(/[^0-9]/g, ''), 10), 0);
  return sum + eventTotal;
}, 0);

export const FORMATTED_PRIZE_POOL = `₹${TOTAL_PRIZE_POOL.toLocaleString('en-IN')}+`;
