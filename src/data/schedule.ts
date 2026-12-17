import { ScheduleItem } from '../types';

export const SCHEDULE_DATA: ScheduleItem[] = [
  // ==========================================
  // DAY 1 — JAN 07
  // ==========================================
  {
    id: 's1-reg',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '09:00 AM – 05:00 PM',
    title: 'Registration & Spot Desk',
    description: 'Fest check-in desk, participant ID kit distribution, and on-spot registrations.',
    venue: 'Campus',
    category: 'Ceremony',
    icon: 'UserCheck'
  },
  {
    id: 's1-inaug',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '09:30 AM – 11:30 AM',
    title: 'Inauguration',
    description: 'Grand opening ceremony of YUGA\'26 with dignitaries, lamp lighting, and keynote address.',
    venue: 'Main Stage',
    category: 'Ceremony',
    icon: 'Sparkles'
  },
  {
    id: 's1-photo',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '10:00 AM – 04:00 PM',
    title: 'Mobile Photography',
    description: 'Capture original campus perspectives and visual stories using only a smartphone.',
    venue: 'Campus',
    category: 'Competition',
    icon: 'Camera'
  },
  {
    id: 's1-reel',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '10:00 AM – 04:00 PM',
    title: 'Reel Making',
    description: 'Shoot and edit a creative short-form vertical reel capturing the vibe of YUGA\'26.',
    venue: 'Campus',
    category: 'Competition',
    icon: 'Video'
  },
  {
    id: 's1-ws-mern',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '11:00 AM – 01:00 PM',
    title: 'Workshop: MERN Stack',
    description: 'Hands-on full-stack development covering MongoDB, Express.js, React, and Node.js.',
    venue: 'Classroom',
    category: 'Workshop',
    icon: 'Cpu'
  },
  {
    id: 's1-output',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '11:30 AM – 12:30 PM',
    title: 'Output Prediction',
    description: 'Analyze tricky programming code snippets and predict their accurate runtime output.',
    venue: 'Classroom',
    category: 'Competition',
    icon: 'Code2'
  },
  {
    id: 's1-face-painting',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '11:30 AM – 01:30 PM',
    title: 'Face Painting',
    description: 'Creative live face painting challenge bringing thematic art to life.',
    venue: 'Classroom',
    category: 'Competition',
    icon: 'Palette'
  },
  {
    id: 's1-ws-prompting',
    day: 1,
    dayTitle: 'DAY 1 — JAN 07',
    time: '01:30 PM – 04:30 PM',
    title: 'Workshop: Mastering Strategic Prompting',
    description: 'In-depth exploration of advanced prompt engineering techniques and strategic GenAI application.',
    venue: 'Classroom',
    category: 'Workshop',
    icon: 'Bot'
  },

  // ==========================================
  // DAY 2 — JAN 08
  // ==========================================
  {
    id: 's2-reg',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '09:00 AM – 01:00 PM',
    title: 'Registration & Spot Desk',
    description: 'Day 2 desk check-in, attendance verification, and on-spot registrations.',
    venue: 'Campus',
    category: 'Ceremony',
    icon: 'UserCheck'
  },
  {
    id: 's2-ws-security',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '10:00 AM – 12:00 PM',
    title: 'Workshop: Password Attacks & Phishing Awareness',
    description: 'Practical cybersecurity session by Offenso Hacking exploring password vulnerabilities and phishing defenses.',
    venue: 'Classroom',
    category: 'Workshop',
    icon: 'Shield'
  },
  {
    id: 's2-treasure',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '10:00 AM – 03:00 PM',
    title: 'Treasure Hunt',
    description: 'Campus-wide puzzle pursuit deciphering cryptic clues to find the hidden treasure.',
    venue: 'Campus',
    category: 'Competition',
    icon: 'Compass'
  },
  {
    id: 's2-hackathon',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '10:00 AM – 04:00 PM',
    title: 'Hackathon',
    description: 'Sprint innovation challenge to build and prototype software/hardware solutions.',
    venue: 'Lab',
    category: 'Competition',
    icon: 'Flame'
  },
  {
    id: 's2-gaming',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '10:00 AM – 04:00 PM',
    title: 'Gaming — BGMI, PES & Mini Militia',
    description: 'High-energy multiplayer esports showdown across BGMI, PES / eFootball, and Mini Militia.',
    venue: 'Classroom',
    category: 'Gaming',
    icon: 'Gamepad2'
  },
  {
    id: 's2-debugging',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '10:30 AM – 11:30 AM',
    title: 'Debugging',
    description: 'Race against the clock to hunt down, isolate, and fix tricky code bugs.',
    venue: 'Lab',
    category: 'Competition',
    icon: 'Code2'
  },
  {
    id: 's2-ws-git',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '02:00 PM – 04:00 PM',
    title: 'Workshop: Git & GitHub',
    description: 'Hands-on session by Muhammed Shabeer on Git version control, GitHub repository management, and teamwork workflows.',
    venue: 'Classroom',
    category: 'Workshop',
    icon: 'GitBranch'
  },
  {
    id: 's2-closing',
    day: 2,
    dayTitle: 'DAY 2 — JAN 08',
    time: '04:00 PM – 06:00 PM',
    title: 'Closing Ceremony',
    description: 'Prize distribution, champion felicitations, vote of thanks, and formal festival conclusion.',
    venue: 'Main Stage',
    category: 'Ceremony',
    icon: 'Award'
  }
];
