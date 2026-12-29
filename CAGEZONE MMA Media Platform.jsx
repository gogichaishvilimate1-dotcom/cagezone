import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  X,
  Trophy,
  Calendar,
  MapPin,
  ChevronRight,
  ChevronLeft,
  ArrowUp,
  ArrowDown,
  Minus,
  Flame,
  Newspaper,
  Users,
  BarChart3,
  Scale,
  Menu,
  Shield,
  Clock,
  Award,
  Zap,
  Share2,
  ExternalLink
} from 'lucide-react';

// --- FONT & CUSTOM STYLES INJECTION ---
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700&family=Inter:wght@400;500;600;700;800&display=swap');

    :root {
      --bg-base: #09090b;
      --bg-surface: #121216;
      --bg-elevated: #18181b;
      --accent-red: #e11d48;
      --accent-red-dark: #dc2626;
    }

    body {
      background-color: #09090b;
      color: #f4f4f5;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      overflow-x: hidden;
    }

    .font-display {
      font-family: 'Barlow Condensed', sans-serif;
      letter-spacing: 0.02em;
    }

    @keyframes ticker {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .animate-ticker {
      display: flex;
      width: max-content;
      animation: ticker 38s linear infinite;
    }

    .animate-ticker:hover {
      animation-play-state: paused;
    }

    .octagon-grid-bg {
      background-image: 
        radial-gradient(circle at 80% 20%, rgba(225, 29, 72, 0.14) 0%, transparent 50%),
        linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 100% 100%, 40px 40px, 40px 40px;
    }

    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}</style>
);

// --- MOCK DATA (DEC 2026 / EARLY 2027 REAL FIGHTER CONTEXT) ---
const WEIGHT_CLASSES = [
  'Flyweight',
  'Bantamweight',
  'Featherweight',
  'Lightweight',
  'Welterweight',
  'Middleweight',
  'Light Heavyweight',
  'Heavyweight',
  "Women's Bantamweight"
];

const FIGHTERS = [
  {
    id: 'islam-makhachev',
    name: 'Islam Makhachev',
    nickname: 'The Eagle\'s Heir',
    flag: '🇷🇺',
    nationality: 'Dagestan, Russia',
    division: 'Welterweight',
    status: 'Champion',
    p4pRank: 1,
    divRank: 0,
    record: { w: 29, l: 1, d: 0, nc: 0 },
    age: 35,
    height: '5\'10" (178 cm)',
    heightCm: 178,
    reach: '70.5" (179 cm)',
    reachCm: 179,
    stance: 'Southpaw',
    camp: 'AKA / Eagles MMA',
    streak: 16,
    methods: { ko: 6, sub: 14, dec: 9 },
    accent: 'from-rose-900/60 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Welterweight Champion via Sub R3 (UFC 331)',
    bio: 'After dominating the lightweight division with four consecutive title defenses, Islam Makhachev made history by moving up to 170 lbs and capturing the UFC Welterweight Championship, solidifying his spot at the top of the Pound-for-Pound rankings.',
    highlights: [
      '2-Division UFC World Champion (Lightweight & Welterweight)',
      '#1 Men\'s Pound-for-Pound Fighter (Dec 2026)',
      '16-fight UFC winning streak',
      'Most submission wins in modern championship bouts'
    ],
    history: [
      { res: 'WIN', opp: 'Jack Della Maddalena', event: 'UFC 331', method: 'Submission (D\'Arce Choke)', rd: 'R3 3:42' },
      { res: 'WIN', opp: 'Arman Tsarukyan', event: 'UFC 311', method: 'Submission (D\'Arce Choke)', rd: 'R1 4:05' },
      { res: 'WIN', opp: 'Dustin Poirier', event: 'UFC 302', method: 'Submission (D\'Arce Choke)', rd: 'R5 2:42' },
      { res: 'WIN', opp: 'Alexander Volkanovski 2', event: 'UFC 294', method: 'KO (Head Kick)', rd: 'R1 3:06' }
    ]
  },
  {
    id: 'alexander-volkanovski',
    name: 'Alexander Volkanovski',
    nickname: 'The Great',
    flag: '🇦🇺',
    nationality: 'Australia',
    division: 'Featherweight',
    status: 'Champion',
    p4pRank: 2,
    divRank: 0,
    record: { w: 29, l: 4, d: 0, nc: 0 },
    age: 38,
    height: '5\'6" (168 cm)',
    heightCm: 168,
    reach: '71.5" (182 cm)',
    reachCm: 182,
    stance: 'Orthodox',
    camp: 'Freestyle Fighting Gym',
    streak: 3,
    methods: { ko: 13, sub: 3, dec: 13 },
    accent: 'from-amber-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Movsar Evloev via UD (UFC 333)',
    bio: 'One of the greatest featherweights of all time, Alexander Volkanovski reclaimed his crown and silenced doubters at UFC 333 by outpointing the undefeated Movsar Evloev over five relentless rounds.',
    highlights: [
      '2x UFC Featherweight Champion',
      '#2 Men\'s Pound-for-Pound Fighter',
      'Defeated Movsar Evloev to snap his undefeated run',
      'Incredible cardio, fight IQ, and championship grit'
    ],
    history: [
      { res: 'WIN', opp: 'Movsar Evloev', event: 'UFC 333', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Diego Lopes', event: 'UFC 314', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Yair Rodriguez', event: 'UFC 290', method: 'TKO (Punches)', rd: 'R3 4:19' },
      { res: 'LOSS', opp: 'Ilia Topuria', event: 'UFC 298', method: 'KO (Punch)', rd: 'R2 3:32' }
    ]
  },
  {
    id: 'petr-yan',
    name: 'Petr Yan',
    nickname: 'No Mercy',
    flag: '🇷🇺',
    nationality: 'Russia',
    division: 'Bantamweight',
    status: 'Champion',
    p4pRank: 3,
    divRank: 0,
    record: { w: 21, l: 5, d: 0, nc: 0 },
    age: 33,
    height: '5\'7" (170 cm)',
    heightCm: 170,
    reach: '67" (170 cm)',
    reachCm: 170,
    stance: 'Switch',
    camp: 'Tiger Muay Thai',
    streak: 4,
    methods: { ko: 8, sub: 1, dec: 12 },
    accent: 'from-red-900/60 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Merab Dvalishvili via UD (UFC 333)',
    bio: 'With razor-sharp boxing, relentless pressure, and evolved takedown defense, Petr Yan completed one of MMA\'s greatest redemption arcs by defeating Merab Dvalishvili in their high-stakes rematch at UFC 333.',
    highlights: [
      '2x UFC Bantamweight Champion',
      '#3 Men\'s Pound-for-Pound Fighter',
      'Revenge victory over Merab Dvalishvili at UFC 333',
      'Master of Sport in Boxing & MMA'
    ],
    history: [
      { res: 'WIN', opp: 'Merab Dvalishvili', event: 'UFC 333', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Deiveson Figueiredo', event: 'UFC Macau', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Song Yadong', event: 'UFC 299', method: 'Decision (Unanimous)', rd: 'R3 5:00' },
      { res: 'LOSS', opp: 'Merab Dvalishvili', event: 'UFC FN 221', method: 'Decision (Unanimous)', rd: 'R5 5:00' }
    ]
  },
  {
    id: 'justin-gaethje',
    name: 'Justin Gaethje',
    nickname: 'The Highlight',
    flag: '🇺🇸',
    nationality: 'United States',
    division: 'Lightweight',
    status: 'Champion',
    p4pRank: 4,
    divRank: 0,
    record: { w: 28, l: 5, d: 0, nc: 0 },
    age: 38,
    height: '5\'11" (180 cm)',
    heightCm: 180,
    reach: '70" (178 cm)',
    reachCm: 178,
    stance: 'Orthodox',
    camp: 'ONX Sports',
    streak: 3,
    methods: { ko: 21, sub: 1, dec: 6 },
    accent: 'from-orange-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Paddy Pimblett via TKO R3 (UFC 329)',
    bio: 'The most violent man in the lightweight division finally captured undisputed gold in 2026. Justin Gaethje\'s bone-crushing leg kicks and knockout power have earned him a record-shattering 14 Fight Night bonuses.',
    highlights: [
      'Undisputed UFC Lightweight Champion',
      'Former UFC Interim & BMF Champion',
      '75% KO/TKO finish rate',
      '#4 Men\'s Pound-for-Pound Fighter'
    ],
    history: [
      { res: 'WIN', opp: 'Paddy Pimblett', event: 'UFC 329', method: 'TKO (Punches)', rd: 'R3 2:14' },
      { res: 'WIN', opp: 'Rafael Fiziev 2', event: 'UFC 313', method: 'Decision (Unanimous)', rd: 'R3 5:00' },
      { res: 'LOSS', opp: 'Max Holloway', event: 'UFC 300', method: 'KO (Punch)', rd: 'R5 4:59' },
      { res: 'WIN', opp: 'Dustin Poirier 2', event: 'UFC 291', method: 'KO (Head Kick)', rd: 'R2 1:00' }
    ]
  },
  {
    id: 'ilia-topuria',
    name: 'Ilia Topuria',
    nickname: 'El Matador',
    flag: '🇬🇪',
    nationality: 'Georgia / Spain',
    division: 'Lightweight',
    status: 'Contender',
    p4pRank: 5,
    divRank: 1,
    record: { w: 17, l: 0, d: 0, nc: 0 },
    age: 29,
    height: '5\'7" (170 cm)',
    heightCm: 170,
    reach: '69" (175 cm)',
    reachCm: 175,
    stance: 'Orthodox',
    camp: 'Climent Club',
    streak: 17,
    methods: { ko: 7, sub: 8, dec: 2 },
    accent: 'from-rose-800/60 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Charles Oliveira via KO R1 (UFC 322)',
    bio: 'Still undefeated at 17-0, Ilia Topuria vacated the featherweight belt to chase history at 155 lbs. With devastating Georgian wrestling and lethal boxing combinations, he sits as the #1 Lightweight contender.',
    highlights: [
      'Undefeated 17-0 professional record',
      'Former UFC Featherweight Champion',
      'Knockout victories over Volkanovski, Holloway & Oliveira',
      '#1 Ranked Lightweight Contender'
    ],
    history: [
      { res: 'WIN', opp: 'Charles Oliveira', event: 'UFC 322', method: 'KO (Punches)', rd: 'R1 2:27' },
      { res: 'WIN', opp: 'Max Holloway', event: 'UFC 308', method: 'KO (Punches)', rd: 'R3 1:34' },
      { res: 'WIN', opp: 'Alexander Volkanovski', event: 'UFC 298', method: 'KO (Punch)', rd: 'R2 3:32' },
      { res: 'WIN', opp: 'Josh Emmett', event: 'UFC FN 227', method: 'Decision (Unanimous)', rd: 'R5 5:00' }
    ]
  },
  {
    id: 'joshua-van',
    name: 'Joshua Van',
    nickname: 'The Fearless',
    flag: '🇲🇲',
    nationality: 'Myanmar / USA',
    division: 'Flyweight',
    status: 'Champion',
    p4pRank: 6,
    divRank: 0,
    record: { w: 16, l: 2, d: 0, nc: 0 },
    age: 25,
    height: '5\'5" (165 cm)',
    heightCm: 165,
    reach: '65" (165 cm)',
    reachCm: 165,
    stance: 'Orthodox',
    camp: '4oz Fight Club',
    streak: 7,
    methods: { ko: 8, sub: 2, dec: 6 },
    accent: 'from-red-700/60 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Alexandre Pantoja via UD (UFC 328)',
    bio: 'The meteoric rise of Joshua Van captured the MMA world in 2026. Headlining UFC 336 against Manel Kape in January 2027, the 25-year-old champion combines blistering volume boxing with relentless forward pressure.',
    highlights: [
      'UFC Flyweight Champion (First from Myanmar)',
      'Headliner of UFC 336 (Jan 30, 2027)',
      'Youngest active male UFC champion',
      'Over 8.2 significant strikes landed per minute'
    ],
    history: [
      { res: 'WIN', opp: 'Alexandre Pantoja', event: 'UFC 328', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Brandon Royval', event: 'UFC 317', method: 'Decision (Unanimous)', rd: 'R3 5:00' },
      { res: 'WIN', opp: 'Rei Tsuruya', event: 'UFC 313', method: 'Decision (Unanimous)', rd: 'R3 5:00' },
      { res: 'WIN', opp: 'Cody Durden', event: 'UFC 310', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'ciryl-gane',
    name: 'Ciryl Gane',
    nickname: 'Bon Gamin',
    flag: '🇫🇷',
    nationality: 'France',
    division: 'Heavyweight',
    status: 'Champion',
    p4pRank: 7,
    divRank: 0,
    record: { w: 15, l: 2, d: 0, nc: 1 },
    age: 36,
    height: '6\'4" (193 cm)',
    heightCm: 193,
    reach: '81" (206 cm)',
    reachCm: 206,
    stance: 'Switch',
    camp: 'MMA Factory',
    streak: 4,
    methods: { ko: 6, sub: 3, dec: 6 },
    accent: 'from-blue-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Josh Hokit via UD (UFC 334)',
    bio: 'Moving like a middleweight in a 247-pound frame, Ciryl Gane claimed undisputed heavyweight gold and successfully defended it against Josh Hokit at UFC 334 in December 2026.',
    highlights: [
      'Undisputed UFC Heavyweight Champion',
      'Defended title vs Josh Hokit at UFC 334',
      'Former Muay Thai Champion (13-0)',
      '#7 Men\'s Pound-for-Pound Fighter'
    ],
    history: [
      { res: 'WIN', opp: 'Josh Hokit', event: 'UFC 334', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Alexander Volkov 2', event: 'UFC 310', method: 'Decision (Split)', rd: 'R3 5:00' },
      { res: 'WIN', opp: 'Serghei Spivac', event: 'UFC Paris', method: 'TKO (Punches)', rd: 'R2 3:44' },
      { res: 'LOSS', opp: 'Jon Jones', event: 'UFC 285', method: 'Submission (Guillotine)', rd: 'R1 2:04' }
    ]
  },
  {
    id: 'tom-aspinall',
    name: 'Tom Aspinall',
    nickname: 'Honey Badger',
    flag: '🇬🇧',
    nationality: 'United Kingdom',
    division: 'Heavyweight',
    status: 'Contender',
    p4pRank: 8,
    divRank: 1,
    record: { w: 15, l: 3, d: 0, nc: 1 },
    age: 33,
    height: '6\'5" (196 cm)',
    heightCm: 196,
    reach: '78" (198 cm)',
    reachCm: 198,
    stance: 'Orthodox',
    camp: 'Team Kaobon',
    streak: 1,
    methods: { ko: 12, sub: 3, dec: 0 },
    accent: 'from-indigo-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Curtis Blaydes 2 via KO R1',
    bio: 'With the fastest average fight time in UFC heavyweight history, Tom Aspinall remains the most dangerous finisher in the division and the #1 contender eyeing a unification clash with Ciryl Gane.',
    highlights: [
      '100% finish rate across 15 professional wins',
      'Former Interim UFC Heavyweight Champion',
      'Shortest average fight time in UFC history',
      '#1 Ranked Heavyweight Contender'
    ],
    history: [
      { res: 'WIN', opp: 'Curtis Blaydes 2', event: 'UFC 304', method: 'KO (Punches)', rd: 'R1 1:00' },
      { res: 'WIN', opp: 'Sergei Pavlovich', event: 'UFC 295', method: 'KO (Punches)', rd: 'R1 1:09' },
      { res: 'WIN', opp: 'Marcin Tybura', event: 'UFC London', method: 'TKO (Elbows & Punches)', rd: 'R1 1:13' }
    ]
  },
  {
    id: 'sean-strickland',
    name: 'Sean Strickland',
    nickname: 'Tarzan',
    flag: '🇺🇸',
    nationality: 'United States',
    division: 'Middleweight',
    status: 'Champion',
    p4pRank: 9,
    divRank: 0,
    record: { w: 31, l: 7, d: 0, nc: 0 },
    age: 35,
    height: '6\'1" (185 cm)',
    heightCm: 185,
    reach: '76" (193 cm)',
    reachCm: 193,
    stance: 'Orthodox',
    camp: 'Xtreme Couture',
    streak: 3,
    methods: { ko: 11, sub: 4, dec: 16 },
    accent: 'from-zinc-800/80 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Anthony Hernandez via TKO R3',
    bio: 'Unorthodox, outspoken, and relentlessly durable, Sean Strickland reclaimed the Middleweight Championship and is scheduled to defend against Nassourdine Imavov in a huge rematch at UFC 337 (Feb 20, 2027).',
    highlights: [
      '2x UFC Middleweight Champion',
      'Headliner of UFC 337 vs Nassourdine Imavov',
      'Elite jab and defensive Philly shell boxing',
      '#9 Men\'s Pound-for-Pound Fighter'
    ],
    history: [
      { res: 'WIN', opp: 'Anthony Hernandez', event: 'UFC 330', method: 'TKO (Punches)', rd: 'R3 4:10' },
      { res: 'WIN', opp: 'Paulo Costa', event: 'UFC 302', method: 'Decision (Split)', rd: 'R5 5:00' },
      { res: 'LOSS', opp: 'Dricus Du Plessis', event: 'UFC 297', method: 'Decision (Split)', rd: 'R5 5:00' }
    ]
  },
  {
    id: 'alex-pereira',
    name: 'Alex Pereira',
    nickname: 'Poatan',
    flag: '🇧🇷',
    nationality: 'Brazil',
    division: 'Light Heavyweight',
    status: 'Contender',
    p4pRank: 10,
    divRank: 1,
    record: { w: 13, l: 3, d: 0, nc: 0 },
    age: 39,
    height: '6\'4" (193 cm)',
    heightCm: 193,
    reach: '79" (201 cm)',
    reachCm: 201,
    stance: 'Orthodox',
    camp: 'Teixeira MMA & Fitness',
    streak: 1,
    methods: { ko: 11, sub: 0, dec: 2 },
    accent: 'from-emerald-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Jiri Prochazka 2 via KO R2',
    bio: 'Two-division GLORY Kickboxing and two-division UFC champion, Alex Pereira\'s terrifying left hook remains the single most feared weapon in mixed martial arts.',
    highlights: [
      'Former UFC Middleweight & Light Heavyweight Champion',
      '85% KO/TKO finish rate',
      '#1 Light Heavyweight Contender',
      '#10 Men\'s Pound-for-Pound Fighter'
    ],
    history: [
      { res: 'WIN', opp: 'Khalil Rountree Jr.', event: 'UFC 307', method: 'TKO (Punches)', rd: 'R4 4:32' },
      { res: 'WIN', opp: 'Jiri Prochazka 2', event: 'UFC 303', method: 'KO (Head Kick)', rd: 'R2 0:13' },
      { res: 'WIN', opp: 'Jamahal Hill', event: 'UFC 300', method: 'KO (Punches)', rd: 'R1 3:14' }
    ]
  },
  {
    id: 'merab-dvalishvili',
    name: 'Merab Dvalishvili',
    nickname: 'The Machine',
    flag: '🇬🇪',
    nationality: 'Georgia',
    division: 'Bantamweight',
    status: 'Contender',
    p4pRank: 11,
    divRank: 1,
    record: { w: 21, l: 5, d: 0, nc: 0 },
    age: 35,
    height: '5\'6" (168 cm)',
    heightCm: 168,
    reach: '68" (173 cm)',
    reachCm: 173,
    stance: 'Orthodox',
    camp: 'Serra-Longo Fight Team',
    streak: 0,
    methods: { ko: 3, sub: 2, dec: 16 },
    accent: 'from-red-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Loss to Petr Yan via UD (UFC 333)',
    bio: 'Known for his superhuman cardio and record-setting takedown volume, Merab Dvalishvili pushed the pace for 25 minutes against Petr Yan at UFC 333 and immediately called for a trilogy.',
    highlights: [
      'Former UFC Bantamweight Champion',
      'All-time UFC leader in total takedowns landed',
      '#1 Ranked Bantamweight Contender'
    ],
    history: [
      { res: 'LOSS', opp: 'Petr Yan 2', event: 'UFC 333', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Umar Nurmagomedov', event: 'UFC 311', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Sean O\'Malley', event: 'UFC 306', method: 'Decision (Unanimous)', rd: 'R5 5:00' }
    ]
  },
  {
    id: 'khamzat-chimaev',
    name: 'Khamzat Chimaev',
    nickname: 'Borz',
    flag: '🇦🇪',
    nationality: 'United Arab Emirates',
    division: 'Middleweight',
    status: 'Contender',
    p4pRank: 12,
    divRank: 1,
    record: { w: 15, l: 0, d: 0, nc: 0 },
    age: 32,
    height: '6\'2" (188 cm)',
    heightCm: 188,
    reach: '75" (191 cm)',
    reachCm: 191,
    stance: 'Orthodox',
    camp: 'Allstars Training Center',
    streak: 15,
    methods: { ko: 6, sub: 7, dec: 2 },
    accent: 'from-emerald-900/40 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Robert Whittaker via Sub R1',
    bio: 'Undefeated nightmare grappler Khamzat Chimaev runs through opposition with suffocating first-round intensity and is firmly in the Middleweight title picture.',
    highlights: [
      'Undefeated 15-0 record',
      '87% finish rate inside the octagon',
      'Submission win over Robert Whittaker'
    ],
    history: [
      { res: 'WIN', opp: 'Robert Whittaker', event: 'UFC 308', method: 'Submission (Face Crank)', rd: 'R1 3:34' },
      { res: 'WIN', opp: 'Kamaru Usman', event: 'UFC 294', method: 'Decision (Majority)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'arman-tsarukyan',
    name: 'Arman Tsarukyan',
    nickname: 'Ahalkalakets',
    flag: '🇦🇲',
    nationality: 'Armenia',
    division: 'Lightweight',
    status: 'Contender',
    p4pRank: 13,
    divRank: 2,
    record: { w: 23, l: 4, d: 0, nc: 0 },
    age: 30,
    height: '5\'7" (170 cm)',
    heightCm: 170,
    reach: '72.5" (184 cm)',
    reachCm: 184,
    stance: 'Orthodox',
    camp: 'American Top Team',
    streak: 2,
    methods: { ko: 9, sub: 5, dec: 9 },
    accent: 'from-amber-800/40 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Dan Hooker via TKO R2',
    bio: 'An athletic marvel with explosive wrestling and crisp kicks, Arman Tsarukyan sits firmly near the top of the stacked Lightweight division.',
    highlights: [
      '#2 Ranked Lightweight Contender',
      'High-level freestyle wrestling base',
      'Defeated Charles Oliveira & Dan Hooker'
    ],
    history: [
      { res: 'WIN', opp: 'Dan Hooker', event: 'UFC 324', method: 'TKO (Ground & Pound)', rd: 'R2 3:18' },
      { res: 'LOSS', opp: 'Islam Makhachev 2', event: 'UFC 311', method: 'Submission (D\'Arce Choke)', rd: 'R1 4:05' },
      { res: 'WIN', opp: 'Charles Oliveira', event: 'UFC 300', method: 'Decision (Split)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'diego-lopes',
    name: 'Diego Lopes',
    nickname: 'BMF',
    flag: '🇧🇷',
    nationality: 'Brazil',
    division: 'Featherweight',
    status: 'Champion',
    p4pRank: 14,
    divRank: 2,
    record: { w: 28, l: 7, d: 0, nc: 0 },
    age: 31,
    height: '5\'11" (180 cm)',
    heightCm: 180,
    reach: '72.5" (184 cm)',
    reachCm: 184,
    stance: 'Orthodox',
    camp: 'Lobo Gym MMA',
    streak: 2,
    methods: { ko: 12, sub: 12, dec: 4 },
    accent: 'from-rose-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Charles Oliveira via TKO R2 (UFC 333)',
    bio: 'Fan favorite Diego Lopes captured the symbolic BMF belt in a wild barnburner against Charles Oliveira, proving his fearless aggression and slick Brazilian Jiu-Jitsu translate at the highest level.',
    highlights: [
      'BMF Champion',
      '24 finishes across 28 career victories',
      'Defeated Charles Oliveira in UFC 333 classic'
    ],
    history: [
      { res: 'WIN', opp: 'Charles Oliveira', event: 'UFC 333', method: 'TKO (Punches)', rd: 'R2 4:08' },
      { res: 'WIN', opp: 'Brian Ortega', event: 'UFC 306', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'carlos-ulberg',
    name: 'Carlos Ulberg',
    nickname: 'Black Jag',
    flag: '🇳🇿',
    nationality: 'New Zealand',
    division: 'Light Heavyweight',
    status: 'Champion',
    p4pRank: 15,
    divRank: 0,
    record: { w: 14, l: 1, d: 0, nc: 0 },
    age: 36,
    height: '6\'4" (193 cm)',
    heightCm: 193,
    reach: '77" (196 cm)',
    reachCm: 196,
    stance: 'Orthodox',
    camp: 'City Kickboxing',
    streak: 10,
    methods: { ko: 9, sub: 0, dec: 5 },
    accent: 'from-zinc-700/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Magomed Ankalaev via UD (UFC 332)',
    bio: 'City Kickboxing\'s smooth striker Carlos Ulberg rode a 10-fight winning streak all the way to the undisputed Light Heavyweight Championship.',
    highlights: [
      'UFC Light Heavyweight Champion',
      '10-fight UFC winning streak',
      'Elite kickboxing speed and distance management'
    ],
    history: [
      { res: 'WIN', opp: 'Magomed Ankalaev', event: 'UFC 332', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Volkan Oezdemir', event: 'UFC Macau', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'charles-oliveira',
    name: 'Charles Oliveira',
    nickname: 'Do Bronx',
    flag: '🇧🇷',
    nationality: 'Brazil',
    division: 'Lightweight',
    status: 'Contender',
    p4pRank: null,
    divRank: 3,
    record: { w: 36, l: 12, d: 0, nc: 1 },
    age: 37,
    height: '5\'10" (178 cm)',
    heightCm: 178,
    reach: '74" (188 cm)',
    reachCm: 188,
    stance: 'Orthodox',
    camp: 'Chute Boxe Diego Lima',
    streak: 0,
    methods: { ko: 10, sub: 22, dec: 4 },
    accent: 'from-yellow-900/40 via-zinc-900 to-zinc-950',
    lastFight: 'Loss to Diego Lopes via TKO R2 (UFC 333)',
    bio: 'The all-time UFC submission king and beloved former champion continues to produce unforgettable action fights every time he steps inside the octagon.',
    highlights: [
      'Most submission wins in UFC history (16+)',
      'Most finishes in UFC history (20+)',
      'Former UFC Lightweight Champion'
    ],
    history: [
      { res: 'LOSS', opp: 'Diego Lopes', event: 'UFC 333', method: 'TKO (Punches)', rd: 'R2 4:08' },
      { res: 'WIN', opp: 'Michael Chandler 2', event: 'UFC 309', method: 'Decision (Unanimous)', rd: 'R5 5:00' }
    ]
  },
  {
    id: 'max-holloway',
    name: 'Max Holloway',
    nickname: 'Blessed',
    flag: '🇺🇸',
    nationality: 'United States',
    division: 'Lightweight',
    status: 'Contender',
    p4pRank: null,
    divRank: 4,
    record: { w: 27, l: 8, d: 0, nc: 0 },
    age: 35,
    height: '5\'11" (180 cm)',
    heightCm: 180,
    reach: '69" (175 cm)',
    reachCm: 175,
    stance: 'Orthodox',
    camp: 'Gracie Technics',
    streak: 1,
    methods: { ko: 12, sub: 2, dec: 13 },
    accent: 'from-rose-900/40 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Dustin Poirier 3 via UD',
    bio: 'Hawaii\'s legend remains a perennial threat at 155 lbs with record-setting volume boxing and one of the most iconic knockout finishes in UFC history at UFC 300.',
    highlights: [
      'All-time leader in significant strikes landed',
      'Former UFC Featherweight & BMF Champion',
      'Never stopped competing at the highest level'
    ],
    history: [
      { res: 'WIN', opp: 'Dustin Poirier 3', event: 'UFC 318', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'LOSS', opp: 'Ilia Topuria', event: 'UFC 308', method: 'KO (Punches)', rd: 'R3 1:34' }
    ]
  },
  {
    id: 'manel-kape',
    name: 'Manel Kape',
    nickname: 'Starboy',
    flag: '🇦🇴',
    nationality: 'Angola / Portugal',
    division: 'Flyweight',
    status: 'Contender',
    p4pRank: null,
    divRank: 1,
    record: { w: 22, l: 7, d: 0, nc: 0 },
    age: 33,
    height: '5\'5" (165 cm)',
    heightCm: 165,
    reach: '68" (173 cm)',
    reachCm: 173,
    stance: 'Southpaw',
    camp: 'Xtreme Couture',
    streak: 4,
    methods: { ko: 14, sub: 5, dec: 3 },
    accent: 'from-red-900/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Bruno Silva via TKO R3',
    bio: 'Explosive, charismatic, and possessing one-punch power rare for 125 lbs, Manel Kape steps into the UFC 336 main event against Joshua Van for the Flyweight Championship.',
    highlights: [
      '#1 Ranked Flyweight Contender',
      'UFC 336 Title Challenger (Jan 30, 2027)',
      'Former RIZIN Bantamweight Champion'
    ],
    history: [
      { res: 'WIN', opp: 'Bruno Silva', event: 'UFC FN', method: 'TKO (Punches)', rd: 'R3 1:57' },
      { res: 'WIN', opp: 'Asu Almabayev', event: 'UFC FN', method: 'TKO (Punches)', rd: 'R3 2:16' }
    ]
  },
  {
    id: 'movsar-evloev',
    name: 'Movsar Evloev',
    nickname: 'The Machine',
    flag: '🇷🇺',
    nationality: 'Russia',
    division: 'Featherweight',
    status: 'Contender',
    p4pRank: null,
    divRank: 1,
    record: { w: 19, l: 1, d: 0, nc: 0 },
    age: 32,
    height: '5\'7" (170 cm)',
    heightCm: 170,
    reach: '72.5" (184 cm)',
    reachCm: 184,
    stance: 'Orthodox',
    camp: 'American Top Team',
    streak: 0,
    methods: { ko: 3, sub: 4, dec: 12 },
    accent: 'from-zinc-800/60 via-zinc-900 to-zinc-950',
    lastFight: 'Loss to Alexander Volkanovski via UD (UFC 333)',
    bio: 'A relentless wrestler with championship poise, Movsar Evloev suffered his first career loss against Alexander Volkanovski in a highly competitive five-round war at UFC 333.',
    highlights: [
      '#1 Ranked Featherweight Contender',
      '19-1 professional record',
      'Defeated Aljamain Sterling & Arnold Allen'
    ],
    history: [
      { res: 'LOSS', opp: 'Alexander Volkanovski', event: 'UFC 333', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Aljamain Sterling', event: 'UFC 310', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'nassourdine-imavov',
    name: 'Nassourdine Imavov',
    nickname: 'The Sniper',
    flag: '🇫🇷',
    nationality: 'France',
    division: 'Middleweight',
    status: 'Contender',
    p4pRank: null,
    divRank: 2,
    record: { w: 17, l: 4, d: 0, nc: 1 },
    age: 31,
    height: '6\'3" (191 cm)',
    heightCm: 191,
    reach: '75" (191 cm)',
    reachCm: 191,
    stance: 'Orthodox',
    camp: 'Venum Training Camp',
    streak: 5,
    methods: { ko: 7, sub: 4, dec: 6 },
    accent: 'from-blue-900/40 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Israel Adesanya via TKO R2',
    bio: 'With surgical striking and five straight wins, France\'s Nassourdine Imavov earned his shot at redemption and the UFC Middleweight gold against Sean Strickland at UFC 337.',
    highlights: [
      'UFC 337 Title Challenger (Feb 20, 2027)',
      '5-fight winning streak at 185 lbs',
      'TKO victory over Israel Adesanya'
    ],
    history: [
      { res: 'WIN', opp: 'Israel Adesanya', event: 'UFC FN Saudi', method: 'TKO (Punches)', rd: 'R2 0:30' },
      { res: 'WIN', opp: 'Brendan Allen', event: 'UFC Paris', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'magomed-ankalaev',
    name: 'Magomed Ankalaev',
    nickname: 'Big Ank',
    flag: '🇷🇺',
    nationality: 'Russia',
    division: 'Light Heavyweight',
    status: 'Contender',
    p4pRank: null,
    divRank: 2,
    record: { w: 20, l: 2, d: 1, nc: 1 },
    age: 34,
    height: '6\'3" (191 cm)',
    heightCm: 191,
    reach: '75" (191 cm)',
    reachCm: 191,
    stance: 'Orthodox',
    camp: 'Gorets Fight Club',
    streak: 0,
    methods: { ko: 10, sub: 0, dec: 10 },
    accent: 'from-zinc-800/70 via-zinc-900 to-zinc-950',
    lastFight: 'Loss to Carlos Ulberg via UD (UFC 332)',
    bio: 'A complete mixed martial artist combining counter-striking precision with top-control wrestling, Magomed Ankalaev remains a top-two force at 205 pounds.',
    highlights: [
      '#2 Ranked Light Heavyweight Contender',
      'Former UFC Light Heavyweight title challenger',
      '10 KO/TKO victories'
    ],
    history: [
      { res: 'LOSS', opp: 'Carlos Ulberg', event: 'UFC 332', method: 'Decision (Unanimous)', rd: 'R5 5:00' },
      { res: 'WIN', opp: 'Aleksandar Rakic', event: 'UFC 308', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  },
  {
    id: 'kayla-harrison',
    name: 'Kayla Harrison',
    nickname: 'Judo Queen',
    flag: '🇺🇸',
    nationality: 'United States',
    division: "Women's Bantamweight",
    status: 'Champion',
    p4pRank: null,
    divRank: 0,
    record: { w: 20, l: 1, d: 0, nc: 0 },
    age: 36,
    height: '5\'8" (173 cm)',
    heightCm: 173,
    reach: '66" (168 cm)',
    reachCm: 168,
    stance: 'Southpaw',
    camp: 'American Top Team',
    streak: 5,
    methods: { ko: 6, sub: 8, dec: 6 },
    accent: 'from-rose-800/50 via-zinc-900 to-zinc-950',
    lastFight: 'Def. Amanda Nunes via Sub R4 (UFC 334)',
    bio: 'A two-time Olympic Judo gold medalist, Kayla Harrison cemented her MMA legacy at UFC 334 by submitting the returning legend Amanda Nunes in Round 4 to retain the Women\'s Bantamweight Championship.',
    highlights: [
      "UFC Women's Bantamweight Champion",
      'Submitted Amanda Nunes in Round 4 at UFC 334',
      '2x Olympic Gold Medalist (Judo)',
      '2x PFL World Champion'
    ],
    history: [
      { res: 'WIN', opp: 'Amanda Nunes', event: 'UFC 334', method: 'Submission (Armbar)', rd: 'R4 2:19' },
      { res: 'WIN', opp: 'Julianna Peña', event: 'UFC 316', method: 'Submission (Kimura)', rd: 'R2 4:55' },
      { res: 'WIN', opp: 'Ketlen Vieira', event: 'UFC 307', method: 'Decision (Unanimous)', rd: 'R3 5:00' }
    ]
  }
];

const EVENTS = [
  {
    id: 'ufc-336',
    title: 'UFC 336: Van vs. Kape',
    type: 'upcoming',
    date: 'Jan 30, 2027',
    isoDate: '2027-01-30T22:00:00Z',
    location: 'T-Mobile Arena, Las Vegas, NV',
    promotion: 'UFC',
    badge: 'TITLE FIGHT',
    mainEvent: { a: 'joshua-van', b: 'manel-kape', weight: 'Flyweight Championship', rounds: '5 RDS' },
    coMain: { a: 'arman-tsarukyan', b: 'max-holloway', weight: 'Lightweight Bout', rounds: '5 RDS' },
    card: [
      { a: 'joshua-van', b: 'manel-kape', weight: 'Flyweight Championship', section: 'Main Event' },
      { a: 'arman-tsarukyan', b: 'max-holloway', weight: 'Lightweight', section: 'Co-Main Event' },
      { a: 'khamzat-chimaev', b: 'magomed-ankalaev', weight: 'Catchweight 195 lbs', section: 'Main Card' }
    ]
  },
  {
    id: 'ufc-fn-fiorot',
    title: 'UFC Fight Night: Fiorot vs. Wang Cong',
    type: 'upcoming',
    date: 'Feb 13, 2027',
    isoDate: '2027-02-13T20:00:00Z',
    location: 'Accor Arena, Paris, France',
    promotion: 'UFC',
    badge: 'FIGHT NIGHT',
    mainEvent: { a: 'nassourdine-imavov', b: 'khamzat-chimaev', weight: 'Middleweight Showcase', rounds: '5 RDS' },
    coMain: { a: 'merab-dvalishvili', b: 'movsar-evloev', weight: 'Catchweight 140 lbs', rounds: '3 RDS' },
    card: [
      { a: 'nassourdine-imavov', b: 'khamzat-chimaev', weight: 'Middleweight', section: 'Main Event' },
      { a: 'merab-dvalishvili', b: 'movsar-evloev', weight: 'Catchweight', section: 'Co-Main Event' }
    ]
  },
  {
    id: 'ufc-337',
    title: 'UFC 337: Strickland vs. Imavov 2',
    type: 'upcoming',
    date: 'Feb 20, 2027',
    isoDate: '2027-02-20T22:00:00Z',
    location: 'Miami-Dade Arena, Miami, FL',
    promotion: 'UFC',
    badge: 'TITLE REMATCH',
    mainEvent: { a: 'sean-strickland', b: 'nassourdine-imavov', weight: 'Middleweight Championship', rounds: '5 RDS' },
    coMain: { a: 'alex-pereira', b: 'carlos-ulberg', weight: 'Light Heavyweight Championship', rounds: '5 RDS' },
    card: [
      { a: 'sean-strickland', b: 'nassourdine-imavov', weight: 'Middleweight Championship', section: 'Main Event' },
      { a: 'alex-pereira', b: 'carlos-ulberg', weight: 'Light Heavyweight Championship', section: 'Co-Main Event' }
    ]
  },
  {
    id: 'ufc-334',
    title: 'UFC 334: Gane vs. Hokit',
    type: 'completed',
    date: 'Dec 12, 2026',
    isoDate: '2026-12-12T22:00:00Z',
    location: 'T-Mobile Arena, Las Vegas, NV',
    promotion: 'UFC',
    badge: 'COMPLETED',
    results: [
      { winner: 'Ciryl Gane', loser: 'Josh Hokit', method: 'UD (49-46, 48-47, 49-46)', rd: 'R5 5:00', weight: 'Heavyweight Championship' },
      { winner: 'Kayla Harrison', loser: 'Amanda Nunes', method: 'Submission (Armbar)', rd: 'R4 2:19', weight: "Women's Bantamweight Championship" }
    ]
  },
  {
    id: 'ufc-333',
    title: 'UFC 333: Volkanovski vs. Evloev',
    type: 'completed',
    date: 'Nov 14, 2026',
    isoDate: '2026-11-14T22:00:00Z',
    location: 'Madison Square Garden, New York, NY',
    promotion: 'UFC',
    badge: 'COMPLETED',
    results: [
      { winner: 'Alexander Volkanovski', loser: 'Movsar Evloev', method: 'UD (48-47, 49-46, 48-47)', rd: 'R5 5:00', weight: 'Featherweight Championship' },
      { winner: 'Petr Yan', loser: 'Merab Dvalishvili', method: 'UD (48-47, 48-47, 49-46)', rd: 'R5 5:00', weight: 'Bantamweight Championship' },
      { winner: 'Diego Lopes', loser: 'Charles Oliveira', method: 'TKO (Punches)', rd: 'R2 4:08', weight: 'BMF Championship' }
    ]
  }
];

const NEWS = [
  {
    id: 1,
    category: 'Breaking News',
    title: 'YEAR-END SPECIAL: Islam Makhachev Reigns #1 P4P After Historic Welterweight Run',
    date: 'Dec 29, 2026',
    author: 'Marcus Vance',
    readTime: '6 min read',
    excerpt: 'With a 16-fight winning streak and titles in two weight classes, Makhachev closes 2026 as the undisputed king of mixed martial arts.',
    content: 'As 2026 draws to a close, there is little debate at the summit of the sport. Islam Makhachev did what even his mentors only dreamed of: conquering two divisions with dominant finishing instincts. Moving up to 170 pounds after four lightweight defenses, Makhachev submitted the welterweight champion in Round 3 with his signature D\'Arce choke.\n\nWith Alexander Volkanovski (#2) and Petr Yan (#3) surging behind him following monumental UFC 333 victories, 2027 promises unprecedented super-fight potential.'
  },
  {
    id: 2,
    category: 'Fight Announcements',
    title: 'UFC 336 Official: Joshua Van vs. Manel Kape Set to Headline Jan 30 in Las Vegas',
    date: 'Dec 27, 2026',
    author: 'Elena Rostova',
    readTime: '4 min read',
    excerpt: 'The 25-year-old Flyweight sensation defends his title against explosive striker Manel Kape in a guaranteed fireworks opener for 2027.',
    content: 'UFC CEO Dana White officially confirmed that UFC 336 will be headlined by Flyweight Champion Joshua Van taking on #1 contender Manel Kape at T-Mobile Arena on January 30, 2027.\n\nVan stunned the world with his blistering boxing volume to capture the belt, while Kape brings 14 career knockouts and four straight wins into the biggest fight of his life.'
  },
  {
    id: 3,
    category: 'Results & Analysis',
    title: 'UFC 334 Breakdown: How Ciryl Gane Neutralized Josh Hokit & Kayla Harrison Made History',
    date: 'Dec 14, 2026',
    author: 'Devon Brooks',
    readTime: '7 min read',
    excerpt: 'Tactical breakdown of Gane\'s footwork clinic and Harrison\'s emotional Round 4 armbar finish over returning legend Amanda Nunes.',
    content: 'UFC 334 delivered drama from opening bell to final horn. In the main event, Ciryl Gane showcased elite distance control, peppering Josh Hokit with oblique kicks and crisp jabs to retain the heavyweight crown.\n\nThe co-main event saw Kayla Harrison cement her place among the all-time greats, surviving early striking exchanges before clamping down a Round 4 armbar on Amanda Nunes.'
  },
  {
    id: 4,
    category: 'Predictions',
    title: 'Early Odds & Breakdown: Strickland vs. Imavov 2 at UFC 337 Miami',
    date: 'Dec 22, 2026',
    author: 'Tariq Al-Mansoor',
    readTime: '5 min read',
    excerpt: 'Can Nassourdine Imavov solve Sean Strickland\'s relentless jab in their Middleweight Championship rematch?',
    content: 'Since their first meeting, Imavov has rattled off five impressive victories including a TKO over Israel Adesanya. However, Sean Strickland has looked sharper than ever in reclaiming the 185-pound title. Expect a tactical 25-minute chess match.'
  },
  {
    id: 5,
    category: 'Interviews',
    title: 'Ilia Topuria: "Gaethje Is Tough, But I Walk Through Every Lightweight Alive"',
    date: 'Dec 20, 2026',
    author: 'Sofia Mendes',
    readTime: '4 min read',
    excerpt: 'The undefeated 17-0 Georgian-Spanish superstar speaks exclusively to CAGEZONE on his upcoming title shot against Justin Gaethje.',
    content: '"Everyone sees Justin\'s power, and I respect it," Topuria told CAGEZONE. "But precision beats power every single night. Whether it takes one round or three, the lightweight belt is coming to Georgia and Spain in 2027."'
  },
  {
    id: 6,
    category: 'Transfers & Retirements',
    title: 'Global MMA Roundup: RIZIN & OKTAGON Announce Major 2027 Grand Prix Rosters',
    date: 'Dec 18, 2026',
    author: 'Kenji Takahashi',
    readTime: '3 min read',
    excerpt: 'Free agency heats up heading into the new year with international promotions locking in top regional prospects.',
    content: 'Beyond the octagon, ONE Championship, RIZIN, OKTAGON MMA, ACA, and BKFC have unveiled ambitious Q1 2027 calendars featuring cross-promotional showcases and million-dollar tournament brackets.'
  }
];

const PROMOTIONS = [
  { name: 'UFC', tag: 'Global Leader', color: 'text-rose-500' },
  { name: 'ONE', tag: 'Martial Arts', color: 'text-amber-400' },
  { name: 'RIZIN', tag: 'Japan', color: 'text-emerald-400' },
  { name: 'OKTAGON', tag: 'Europe', color: 'text-blue-400' },
  { name: 'ACA', tag: 'Eurasia', color: 'text-zinc-300' },
  { name: 'BKFC', tag: 'Bare Knuckle', color: 'text-red-500' }
];

const TICKER_ITEMS = [
  'UFC 334 RESULT: Ciryl Gane def. Josh Hokit via UD (49-46, 48-47, 49-46)',
  'UFC 334: Kayla Harrison def. Amanda Nunes via Submission (Armbar) R4',
  'BREAKING: UFC 336 Van vs. Kape set for Jan 30, 2027 in Las Vegas',
  'UFC 333: Alexander Volkanovski def. Movsar Evloev via UD',
  'UFC 333: Petr Yan def. Merab Dvalishvili via UD to reclaim 135 lb title',
  'RANKINGS: Islam Makhachev closes 2026 as undisputed #1 Men\'s P4P'
];

// --- HELPER COMPONENTS ---
const Logo = ({ onClick }) => (
  <button onClick={onClick} className="flex items-center gap-2.5 group focus:outline-none">
    <div className="relative w-9 h-9 flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-9 h-9">
        <polygon
          points="12,2 28,2 38,12 38,28 28,38 12,38 2,28 2,12"
          fill="#121216"
          stroke="#e11d48"
          strokeWidth="3"
          className="group-hover:stroke-white transition-colors"
        />
        <line x1="11" y1="29" x2="29" y2="11" stroke="#e11d48" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
    <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
      CAGE<span className="text-rose-600">ZONE</span>
    </span>
  </button>
);

const Ticker = () => (
  <div className="bg-rose-600 text-white text-xs font-semibold uppercase tracking-wider overflow-hidden py-1.5 border-b border-rose-700/80">
    <div className="animate-ticker flex items-center gap-10 whitespace-nowrap">
      {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          {item}
        </span>
      ))}
    </div>
  </div>
);

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, new Date(targetDate).getTime() - Date.now());
      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60)
      });
    };
    calc();
    const timer = setInterval(calc, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {[
        { label: 'DAYS', val: timeLeft.d },
        { label: 'HRS', val: timeLeft.h },
        { label: 'MIN', val: timeLeft.m },
        { label: 'SEC', val: timeLeft.s }
      ].map((t) => (
        <div key={t.label} className="bg-zinc-950/85 border border-zinc-800 rounded px-2.5 sm:px-3.5 py-2 text-center min-w-[54px] sm:min-w-[66px]">
          <div className="font-display text-xl sm:text-2xl font-bold text-white leading-none">
            {String(t.val).padStart(2, '0')}
          </div>
          <div className="text-[10px] font-semibold tracking-widest text-zinc-400 mt-1">{t.label}</div>
        </div>
      ))}
    </div>
  );
};

const FighterSilhouette = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 240" className={className} fill="currentColor">
    <path d="M100,25 C118,25 130,39 130,57 C130,72 121,85 108,88 L112,96 L152,115 C163,120 170,131 170,144 L170,240 L30,240 L30,144 C30,131 37,120 48,115 L88,96 L92,88 C79,85 70,72 70,57 C70,39 82,25 100,25 Z" opacity="0.22" />
  </svg>
);

const FighterCard = ({ fighter, onSelect }) => (
  <div
    onClick={() => onSelect(fighter)}
    className={`group relative rounded-xl overflow-hidden bg-gradient-to-b ${fighter.accent} border border-zinc-800 hover:border-rose-500/70 transition-all duration-300 cursor-pointer flex flex-col`}
  >
    <div className="relative h-44 flex items-end justify-center overflow-hidden px-4 pt-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(225,29,72,0.22),transparent_70%)] opacity-70 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
        {fighter.status === 'Champion' && (
          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-bold uppercase px-2 py-0.5 rounded">
            CHAMP
          </span>
        )}
        {fighter.p4pRank && (
          <span className="bg-rose-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
            #{fighter.p4pRank} P4P
          </span>
        )}
      </div>
      <div className="absolute top-3 right-3 text-xl z-10" title={fighter.nationality}>
        {fighter.flag}
      </div>
      <FighterSilhouette className="w-36 h-40 text-zinc-100 group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="p-4 bg-zinc-950/90 border-t border-zinc-800/80 flex-1 flex flex-col justify-between">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-500 mb-0.5">
          {fighter.division}
        </div>
        <h3 className="font-display text-2xl font-bold text-white leading-tight group-hover:text-rose-400 transition-colors">
          {fighter.name}
        </h3>
        <p className="text-xs text-zinc-400 italic">"{fighter.nickname}"</p>
      </div>
      <div className="mt-3 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-xs">
        <span className="font-bold text-white tracking-wide">
          {fighter.record.w}-{fighter.record.l}-{fighter.record.d}
          {fighter.record.nc > 0 ? ` (${fighter.record.nc} NC)` : ''}
        </span>
        <span className="text-zinc-400 group-hover:text-white flex items-center gap-1 transition-colors">
          Profile <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  </div>
);

const WinMethodChart = ({ fighter }) => {
  const total = Math.max(1, fighter.methods.ko + fighter.methods.sub + fighter.methods.dec);
  const bars = [
    { label: 'KO / TKO', count: fighter.methods.ko, color: 'bg-rose-600' },
    { label: 'SUBMISSION', count: fighter.methods.sub, color: 'bg-amber-500' },
    { label: 'DECISION', count: fighter.methods.dec, color: 'bg-zinc-400' }
  ];
  return (
    <div className="space-y-3">
      {bars.map((b) => {
        const pct = Math.round((b.count / total) * 100);
        return (
          <div key={b.label}>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-zinc-300">{b.label}</span>
              <span className="text-white">
                {b.count} <span className="text-zinc-500">({pct}%)</span>
              </span>
            </div>
            <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className={`h-full ${b.color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// --- MAIN APPLICATION ---
export default function App() {
  const [page, setPage] = useState('home'); // home, fighters, profile, events, rankings, news, compare
  const [selectedFighter, setSelectedFighter] = useState(FIGHTERS[0]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  // Filters
  const [divFilter, setDivFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [rosterQuery, setRosterQuery] = useState('');
  const [eventTab, setEventTab] = useState('upcoming');
  const [rankingTab, setRankingTab] = useState('P4P');
  const [newsCat, setNewsCat] = useState('All');

  // Compare State
  const [compareA, setCompareA] = useState(FIGHTERS[0].id);
  const [compareB, setCompareB] = useState(FIGHTERS[4].id);

  const navigateTo = (targetPage) => {
    setPage(targetPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFighterProfile = (fighterOrId) => {
    const f = typeof fighterOrId === 'string' ? FIGHTERS.find((x) => x.id === fighterOrId) : fighterOrId;
    if (f) {
      setSelectedFighter(f);
      setSearchOpen(false);
      navigateTo('profile');
    }
  };

  const startCompareWith = (fighterId) => {
    setCompareA(fighterId);
    const other = FIGHTERS.find((f) => f.id !== fighterId);
    if (other && compareB === fighterId) setCompareB(other.id);
    navigateTo('compare');
  };

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return { fighters: FIGHTERS.slice(0, 5), events: EVENTS.slice(0, 2) };
    return {
      fighters: FIGHTERS.filter(
        (f) => f.name.toLowerCase().includes(q) || f.division.toLowerCase().includes(q) || f.nationality.toLowerCase().includes(q)
      ),
      events: EVENTS.filter((e) => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q))
    };
  }, [globalQuery]);

  const filteredRoster = useMemo(() => {
    return FIGHTERS.filter((f) => {
      const matchDiv = divFilter === 'All' || f.division === divFilter;
      const matchStatus = statusFilter === 'All' || f.status === statusFilter;
      const q = rosterQuery.toLowerCase();
      const matchQ = !q || f.name.toLowerCase().includes(q) || f.nickname.toLowerCase().includes(q) || f.nationality.toLowerCase().includes(q);
      return matchDiv && matchStatus && matchQ;
    });
  }, [divFilter, statusFilter, rosterQuery]);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'fighters', label: 'Fighters' },
    { id: 'events', label: 'Events' },
    { id: 'rankings', label: 'Rankings' },
    { id: 'news', label: 'News' },
    { id: 'compare', label: 'Compare' }
  ];

  const getFighterName = (id) => FIGHTERS.find((f) => f.id === id)?.name || id;
  const getFighterObj = (id) => FIGHTERS.find((f) => f.id === id);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col">
      <CustomStyles />

      {/* Top Live Ticker */}
      <Ticker />

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => navigateTo('home')} />

          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold uppercase tracking-wide transition-colors ${
                  page === link.id || (page === 'profile' && link.id === 'fighters')
                    ? 'text-white bg-rose-600/15 border border-rose-500/40'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-rose-500/60 text-zinc-400 hover:text-white text-sm transition-colors"
              aria-label="Global Search"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">Search...</span>
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
            >
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenu && (
          <div className="md:hidden bg-[#121216] border-b border-zinc-800 px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider ${
                  page === link.id ? 'bg-rose-600 text-white' : 'text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* ==================== HOME PAGE ==================== */}
        {page === 'home' && (
          <div>
            {/* Full-Bleed Hero */}
            <section className="relative octagon-grid-bg border-b border-zinc-800 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-600/15 border border-rose-500/40 text-rose-400 text-xs font-bold uppercase tracking-widest">
                    <Flame className="w-3.5 h-3.5" /> Featured Main Event • Jan 30, 2027
                  </div>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] text-white">
                    UFC 336: <br />
                    <span className="text-rose-500">VAN</span> vs. <span className="text-zinc-300">KAPE</span>
                  </h1>
                  <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
                    Flyweight Champion <strong className="text-white">Joshua Van</strong> puts his belt on the line against explosive #1 contender <strong className="text-white">Manel Kape</strong> at T-Mobile Arena, Las Vegas. Plus Year-End #1 P4P special featuring <strong className="text-white">Islam Makhachev</strong>.
                  </p>
                  <div className="pt-1">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Countdown to UFC 336</div>
                    <Countdown targetDate="2027-01-30T22:00:00Z" />
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => {
                        setSelectedEvent(EVENTS[0]);
                        navigateTo('events');
                      }}
                      className="px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm uppercase tracking-wider transition-colors flex items-center gap-2"
                    >
                      View Fight Card <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openFighterProfile('joshua-van')}
                      className="px-6 py-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold text-sm uppercase tracking-wider transition-colors"
                    >
                      Fighter Profiles
                    </button>
                  </div>
                </div>

                {/* Stylized Fight Poster Card */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl bg-gradient-to-br from-zinc-900 via-[#121216] to-zinc-950 border border-zinc-800 p-6 sm:p-8 overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-rose-600/20 blur-3xl rounded-full" />
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">
                      <span>Flyweight Championship</span>
                      <span className="text-rose-500">5 RDS • PPV</span>
                    </div>
                    <div className="grid grid-cols-3 items-center text-center gap-2 my-4">
                      <div>
                        <div className="text-4xl mb-2">🇲🇲</div>
                        <div className="font-display text-2xl sm:text-3xl font-bold text-white">VAN</div>
                        <div className="text-xs text-amber-400 font-bold">CHAMP • 16-2</div>
                      </div>
                      <div className="font-display text-3xl font-extrabold text-rose-500 italic">VS</div>
                      <div>
                        <div className="text-4xl mb-2">🇦🇴</div>
                        <div className="font-display text-2xl sm:text-3xl font-bold text-white">KAPE</div>
                        <div className="text-xs text-zinc-400 font-bold">#1 • 22-7</div>
                      </div>
                    </div>
                    <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-rose-500" /> Las Vegas, NV</span>
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-rose-500" /> Jan 30, 2027</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Latest Fight Results Strip */}
            <section className="bg-[#121216] border-b border-zinc-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display text-lg font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-rose-500" /> Latest Fight Results
                  </h2>
                  <button onClick={() => { setEventTab('completed'); navigateTo('events'); }} className="text-xs font-semibold text-rose-400 hover:text-rose-300">
                    All Results →
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { ev: 'UFC 334', w: 'Ciryl Gane', l: 'Josh Hokit', m: 'UD • R5' },
                    { ev: 'UFC 334', w: 'Kayla Harrison', l: 'Amanda Nunes', m: 'Sub (Armbar) • R4' },
                    { ev: 'UFC 333', w: 'A. Volkanovski', l: 'Movsar Evloev', m: 'UD • R5' },
                    { ev: 'UFC 333', w: 'Petr Yan', l: 'Merab Dvalishvili', m: 'UD • R5' }
                  ].map((r, i) => (
                    <div key={i} className="bg-zinc-950 border border-zinc-800/80 rounded-lg p-3">
                      <div className="text-[10px] font-bold uppercase text-rose-500 tracking-wider">{r.ev}</div>
                      <div className="text-sm font-bold text-white mt-0.5">{r.w} <span className="text-zinc-500 font-normal">def.</span> {r.l}</div>
                      <div className="text-xs text-zinc-400 mt-1">{r.m}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Upcoming Events */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Calendar</div>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">Upcoming Events</h2>
                </div>
                <button onClick={() => { setEventTab('upcoming'); navigateTo('events'); }} className="text-sm font-semibold text-zinc-400 hover:text-white flex items-center gap-1">
                  Full Schedule <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {EVENTS.filter((e) => e.type === 'upcoming').map((ev) => (
                  <div
                    key={ev.id}
                    onClick={() => { setSelectedEvent(ev); navigateTo('events'); }}
                    className="group bg-[#121216] border border-zinc-800 hover:border-rose-500/60 rounded-xl p-5 cursor-pointer transition-all"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-rose-600/15 text-rose-400 border border-rose-500/30">
                        {ev.badge}
                      </span>
                      <span className="text-xs font-semibold text-zinc-400">{ev.date}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-rose-400 transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {ev.location}
                    </p>
                    <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-semibold">
                      <span className="text-zinc-300">{ev.mainEvent.weight}</span>
                      <span className="text-rose-400 group-hover:translate-x-1 transition-transform">Card →</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Fighters */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Top Roster</div>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">Featured Fighters</h2>
                </div>
                <button onClick={() => navigateTo('fighters')} className="text-sm font-semibold text-zinc-400 hover:text-white flex items-center gap-1">
                  All Fighters ({FIGHTERS.length}) <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {FIGHTERS.slice(0, 8).map((f) => (
                  <FighterCard key={f.id} fighter={f} onSelect={openFighterProfile} />
                ))}
              </div>
            </section>

            {/* P4P Snapshot & Latest News */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <div className="bg-[#121216] border border-zinc-800 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-2xl font-bold uppercase text-white flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-400" /> P4P Top 5
                    </h2>
                    <button onClick={() => { setRankingTab('P4P'); navigateTo('rankings'); }} className="text-xs font-semibold text-rose-400 hover:underline">
                      Full List
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {FIGHTERS.filter((f) => f.p4pRank && f.p4pRank <= 5)
                      .sort((a, b) => a.p4pRank - b.p4pRank)
                      .map((f) => (
                        <div
                          key={f.id}
                          onClick={() => openFighterProfile(f)}
                          className="flex items-center gap-3 p-3 rounded-lg bg-zinc-950 border border-zinc-800/80 hover:border-rose-500/50 cursor-pointer transition-colors"
                        >
                          <div className="font-display text-2xl font-extrabold text-rose-500 w-6 text-center">
                            {f.p4pRank}
                          </div>
                          <div className="text-xl">{f.flag}</div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-sm text-white truncate">{f.name}</div>
                            <div className="text-[11px] text-zinc-400">{f.division} • {f.record.w}-{f.record.l}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-zinc-600" />
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="flex items-end justify-between mb-4">
                  <h2 className="font-display text-3xl font-extrabold uppercase text-white">Latest MMA News</h2>
                  <button onClick={() => navigateTo('news')} className="text-sm font-semibold text-zinc-400 hover:text-white">
                    All Stories →
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {NEWS.slice(0, 4).map((article) => (
                    <div
                      key={article.id}
                      onClick={() => { setSelectedArticle(article); navigateTo('news'); }}
                      className="bg-[#121216] border border-zinc-800 hover:border-rose-500/50 rounded-xl p-5 cursor-pointer transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400">{article.category}</span>
                        <h3 className="font-display text-xl font-bold text-white leading-snug mt-1.5 hover:text-rose-400 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-2 line-clamp-2">{article.excerpt}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex justify-between text-[11px] text-zinc-500">
                        <span>{article.author}</span>
                        <span>{article.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Promotions Strip */}
            <section className="border-t border-zinc-800 bg-[#121216] py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center text-xs font-bold uppercase tracking-widest text-zinc-500 mb-5">
                  Coverage Across Global MMA Promotions
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {PROMOTIONS.map((p) => (
                    <div key={p.name} className="bg-zinc-950 border border-zinc-800/80 rounded-lg py-3 px-4 text-center">
                      <div className={`font-display text-2xl font-extrabold tracking-wide ${p.color}`}>{p.name}</div>
                      <div className="text-[10px] uppercase tracking-widest text-zinc-500">{p.tag}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== FIGHTERS DIRECTORY ==================== */}
        {page === 'fighters' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Athlete Database</div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">Fighters Roster</h1>
            </div>

            <div className="bg-[#121216] border border-zinc-800 rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={rosterQuery}
                  onChange={(e) => setRosterQuery(e.target.value)}
                  placeholder="Search fighter name, nickname, or country..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>
              <select
                value={divFilter}
                onChange={(e) => setDivFilter(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
              >
                <option value="All">All Weight Classes</option>
                {WEIGHT_CLASSES.map((wc) => (
                  <option key={wc} value={wc}>{wc}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
              >
                <option value="All">All Statuses</option>
                <option value="Champion">Champions</option>
                <option value="Contender">Contenders</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredRoster.map((f) => (
                <FighterCard key={f.id} fighter={f} onSelect={openFighterProfile} />
              ))}
            </div>
            {filteredRoster.length === 0 && (
              <div className="text-center py-16 text-zinc-500">No fighters match your current filters.</div>
            )}
          </div>
        )}

        {/* ==================== FIGHTER PROFILE PAGE ==================== */}
        {page === 'profile' && selectedFighter && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <button
              onClick={() => navigateTo('fighters')}
              className="text-sm text-zinc-400 hover:text-white flex items-center gap-1 mb-6"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Roster
            </button>

            {/* Profile Hero */}
            <div className={`rounded-2xl bg-gradient-to-br ${selectedFighter.accent} border border-zinc-800 p-6 sm:p-10 mb-8 relative overflow-hidden`}>
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-rose-600 text-white text-xs font-bold uppercase px-2.5 py-1 rounded">
                      {selectedFighter.division}
                    </span>
                    {selectedFighter.status === 'Champion' && (
                      <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-xs font-bold uppercase px-2.5 py-1 rounded">
                        Champion
                      </span>
                    )}
                    {selectedFighter.p4pRank && (
                      <span className="bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-bold uppercase px-2.5 py-1 rounded">
                        #{selectedFighter.p4pRank} Men's P4P
                      </span>
                    )}
                  </div>
                  <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase text-white leading-none">
                    {selectedFighter.name}
                  </h1>
                  <div className="text-lg text-zinc-300 italic">"{selectedFighter.nickname}"</div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-300 pt-1">
                    <span className="flex items-center gap-1.5">{selectedFighter.flag} {selectedFighter.nationality}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="font-bold text-white">
                      {selectedFighter.record.w}W - {selectedFighter.record.l}L - {selectedFighter.record.d}D
                      {selectedFighter.record.nc > 0 ? ` (${selectedFighter.record.nc} NC)` : ''}
                    </span>
                  </div>
                  <div className="pt-3 flex flex-wrap gap-3">
                    <button
                      onClick={() => startCompareWith(selectedFighter.id)}
                      className="px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
                    >
                      <Scale className="w-4 h-4" /> Compare This Fighter
                    </button>
                  </div>
                </div>
                <div className="md:col-span-4 flex justify-center">
                  <FighterSilhouette className="w-48 h-56 text-zinc-100" />
                </div>
              </div>
            </div>

            {/* Physical Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
              {[
                { label: 'Age', value: selectedFighter.age },
                { label: 'Height', value: selectedFighter.height },
                { label: 'Reach', value: selectedFighter.reach },
                { label: 'Stance', value: selectedFighter.stance },
                { label: 'Fighting Out Of', value: selectedFighter.camp }
              ].map((stat) => (
                <div key={stat.label} className="bg-[#121216] border border-zinc-800 rounded-xl p-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{stat.label}</div>
                  <div className="font-display text-xl font-bold text-white mt-1">{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Win Methods + Bio & Highlights */}
            <div className="grid lg:grid-cols-12 gap-8 mb-8">
              <div className="lg:col-span-5 bg-[#121216] border border-zinc-800 rounded-xl p-6">
                <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">Win Method Breakdown</h2>
                <WinMethodChart fighter={selectedFighter} />
              </div>
              <div className="lg:col-span-7 bg-[#121216] border border-zinc-800 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-2xl font-bold uppercase text-white">Biography</h2>
                <p className="text-sm text-zinc-300 leading-relaxed">{selectedFighter.bio}</p>
                <div className="pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">Career Highlights</h3>
                  <ul className="space-y-1.5">
                    {selectedFighter.highlights.map((h, i) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-400 shrink-0" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Fight History Table */}
            <div className="bg-[#121216] border border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-zinc-800">
                <h2 className="font-display text-2xl font-bold uppercase text-white">Recent Fight History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-zinc-950 text-[11px] uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
                    <tr>
                      <th className="px-6 py-3">Result</th>
                      <th className="px-6 py-3">Opponent</th>
                      <th className="px-6 py-3">Event</th>
                      <th className="px-6 py-3">Method</th>
                      <th className="px-6 py-3">Round / Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70">
                    {selectedFighter.history.map((b, i) => (
                      <tr key={i} className="hover:bg-zinc-900/50 transition-colors">
                        <td className="px-6 py-3.5">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            b.res === 'WIN' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {b.res}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 font-semibold text-white">{b.opp}</td>
                        <td className="px-6 py-3.5 text-zinc-400">{b.event}</td>
                        <td className="px-6 py-3.5 text-zinc-300">{b.method}</td>
                        <td className="px-6 py-3.5 text-zinc-400">{b.rd}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== EVENTS PAGE ==================== */}
        {page === 'events' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Schedule & Results</div>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">Events & Fight Cards</h1>
              </div>
              <div className="flex bg-[#121216] border border-zinc-800 rounded-lg p-1 w-fit">
                <button
                  onClick={() => { setEventTab('upcoming'); setSelectedEvent(null); }}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider ${eventTab === 'upcoming' ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-white'}`}
                >
                  Upcoming
                </button>
                <button
                  onClick={() => { setEventTab('completed'); setSelectedEvent(null); }}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider ${eventTab === 'completed' ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-white'}`}
                >
                  Results
                </button>
              </div>
            </div>

            <div className="space-y-5">
              {EVENTS.filter((e) => e.type === eventTab).map((ev) => (
                <div key={ev.id} className="bg-[#121216] border border-zinc-800 rounded-xl p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-rose-500">{ev.badge}</span>
                      <h2 className="font-display text-3xl font-bold text-white mt-0.5">{ev.title}</h2>
                      <div className="flex flex-wrap gap-4 text-xs text-zinc-400 mt-1">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {ev.date}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {ev.location}</span>
                      </div>
                    </div>
                  </div>

                  {ev.card && (
                    <div className="mt-4 space-y-2.5">
                      {ev.card.map((bout, i) => (
                        <div key={i} className="bg-zinc-950 border border-zinc-800/80 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 w-36">{bout.section}</div>
                          <div className="flex-1 flex items-center justify-center gap-3 text-center">
                            <button onClick={() => openFighterProfile(bout.a)} className="font-display text-xl font-bold text-white hover:text-rose-400">
                              {getFighterName(bout.a)}
                            </button>
                            <span className="text-rose-500 font-bold text-xs">VS</span>
                            <button onClick={() => openFighterProfile(bout.b)} className="font-display text-xl font-bold text-white hover:text-rose-400">
                              {getFighterName(bout.b)}
                            </button>
                          </div>
                          <div className="text-xs text-zinc-400 sm:text-right w-40">{bout.weight}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {ev.results && (
                    <div className="mt-4 space-y-2.5">
                      {ev.results.map((r, i) => (
                        <div key={i} className="bg-zinc-950 border border-zinc-800/80 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="text-[10px] font-bold uppercase text-rose-400">{r.weight}</div>
                            <div className="font-semibold text-white">
                              <span className="text-emerald-400">{r.winner}</span> def. {r.loser}
                            </div>
                          </div>
                          <div className="text-xs text-zinc-400 sm:text-right">
                            <div className="text-zinc-200 font-semibold">{r.method}</div>
                            <div>{r.rd}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== RANKINGS PAGE ==================== */}
        {page === 'rankings' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Official Standings</div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">CAGEZONE Rankings</h1>
            </div>

            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-4 mb-6">
              {['P4P', ...WEIGHT_CLASSES.slice(0, 8)].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setRankingTab(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap border transition-colors ${
                    rankingTab === tab
                      ? 'bg-rose-600 text-white border-rose-500'
                      : 'bg-[#121216] text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  {tab === 'P4P' ? "Men's P4P" : tab}
                </button>
              ))}
            </div>

            {rankingTab === 'P4P' ? (
              <div className="bg-[#121216] border border-zinc-800 rounded-xl overflow-hidden">
                <div className="divide-y divide-zinc-800/70">
                  {FIGHTERS.filter((f) => f.p4pRank)
                    .sort((a, b) => a.p4pRank - b.p4pRank)
                    .map((f) => (
                      <div
                        key={f.id}
                        onClick={() => openFighterProfile(f)}
                        className="px-6 py-4 flex items-center justify-between hover:bg-zinc-900/60 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-display text-2xl font-extrabold text-rose-500 w-8">{f.p4pRank}</span>
                          <span className="text-2xl">{f.flag}</span>
                          <div>
                            <div className="font-bold text-white flex items-center gap-2">
                              {f.name}
                              {f.status === 'Champion' && (
                                <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-bold uppercase">C</span>
                              )}
                            </div>
                            <div className="text-xs text-zinc-400">{f.division} • {f.record.w}-{f.record.l}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-zinc-400">
                          <span className="hidden sm:inline">{f.lastFight}</span>
                          <ChevronRight className="w-4 h-4 text-zinc-600" />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {(() => {
                  const divFighters = FIGHTERS.filter((f) => f.division === rankingTab);
                  const champ = divFighters.find((f) => f.status === 'Champion');
                  const contenders = divFighters.filter((f) => f.status !== 'Champion').sort((a, b) => (a.divRank || 99) - (b.divRank || 99));
                  return (
                    <>
                      {champ && (
                        <div
                          onClick={() => openFighterProfile(champ)}
                          className="bg-gradient-to-r from-amber-900/30 via-[#121216] to-zinc-950 border border-amber-500/40 rounded-xl p-6 flex items-center justify-between cursor-pointer hover:border-amber-400 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="text-xs font-bold uppercase tracking-widest bg-amber-500/20 text-amber-400 px-2.5 py-1 rounded">
                              CHAMP
                            </div>
                            <div className="text-3xl">{champ.flag}</div>
                            <div>
                              <h3 className="font-display text-3xl font-bold text-white">{champ.name}</h3>
                              <p className="text-xs text-zinc-400">{champ.record.w}-{champ.record.l}-{champ.record.d} • {champ.lastFight}</p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-amber-400" />
                        </div>
                      )}
                      <div className="bg-[#121216] border border-zinc-800 rounded-xl divide-y divide-zinc-800/70">
                        {contenders.length > 0 ? (
                          contenders.map((f, i) => (
                            <div
                              key={f.id}
                              onClick={() => openFighterProfile(f)}
                              className="px-6 py-4 flex items-center justify-between hover:bg-zinc-900/60 cursor-pointer"
                            >
                              <div className="flex items-center gap-4">
                                <span className="font-display text-2xl font-bold text-zinc-400 w-8">#{i + 1}</span>
                                <span className="text-xl">{f.flag}</span>
                                <div>
                                  <div className="font-bold text-white">{f.name}</div>
                                  <div className="text-xs text-zinc-400">{f.record.w}-{f.record.l} • {f.lastFight}</div>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-zinc-600" />
                            </div>
                          ))
                        ) : (
                          <div className="p-6 text-sm text-zinc-500">Additional ranked contenders updating soon.</div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* ==================== NEWS PAGE ==================== */}
        {page === 'news' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Editorial</div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">MMA News</h1>
            </div>

            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-4 mb-6">
              {['All', 'Breaking News', 'Fight Announcements', 'Interviews', 'Predictions', 'Results & Analysis', 'Transfers & Retirements'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setNewsCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
                    newsCat === cat
                      ? 'bg-rose-600 text-white border-rose-500'
                      : 'bg-[#121216] text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {NEWS.filter((n) => newsCat === 'All' || n.category === newsCat).map((article) => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="bg-[#121216] border border-zinc-800 hover:border-rose-500/60 rounded-xl p-6 cursor-pointer transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400">{article.category}</span>
                    <h2 className="font-display text-2xl font-bold text-white leading-snug mt-2">{article.title}</h2>
                    <p className="text-sm text-zinc-400 mt-3">{article.excerpt}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-zinc-800 flex justify-between text-xs text-zinc-500">
                    <span>{article.author}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Article Reader Modal */}
            {selectedArticle && (
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedArticle(null)}>
                <div className="bg-[#121216] border border-zinc-700 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="absolute top-4 right-4 p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-bold uppercase tracking-widest text-rose-500">{selectedArticle.category}</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2 leading-tight">{selectedArticle.title}</h2>
                  <div className="text-xs text-zinc-400 mt-3 pb-4 border-b border-zinc-800 flex gap-4">
                    <span>By {selectedArticle.author}</span>
                    <span>{selectedArticle.date}</span>
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <div className="mt-5 space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
                    {selectedArticle.content}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== COMPARE (TALE OF THE TAPE) ==================== */}
        {page === 'compare' && (() => {
          const fA = getFighterObj(compareA) || FIGHTERS[0];
          const fB = getFighterObj(compareB) || FIGHTERS[1];
          const stats = [
            { label: 'AGE', valA: fA.age, valB: fB.age, max: 45 },
            { label: 'HEIGHT (CM)', valA: fA.heightCm, valB: fB.heightCm, max: 205 },
            { label: 'REACH (CM)', valA: fA.reachCm, valB: fB.reachCm, max: 215 },
            { label: 'WINS', valA: fA.record.w, valB: fB.record.w, max: 40 },
            { label: 'KO/TKO WINS', valA: fA.methods.ko, valB: fB.methods.ko, max: 25 },
            { label: 'SUBMISSIONS', valA: fA.methods.sub, valB: fB.methods.sub, max: 25 },
            { label: 'WIN STREAK', valA: fA.streak, valB: fB.streak, max: 20 }
          ];
          return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
              <div className="text-center mb-8">
                <div className="text-xs font-bold uppercase tracking-widest text-rose-500">Head-to-Head</div>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white">Tale of the Tape</h1>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-8 mb-8">
                <div className="bg-[#121216] border border-zinc-800 rounded-xl p-4 sm:p-6">
                  <select
                    value={compareA}
                    onChange={(e) => setCompareA(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm font-bold text-white mb-4"
                  >
                    {FIGHTERS.map((f) => <option key={f.id} value={f.id}>{f.name} ({f.division})</option>)}
                  </select>
                  <div className="text-center">
                    <div className="text-4xl mb-2">{fA.flag}</div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-white">{fA.name}</div>
                    <div className="text-xs text-rose-400 font-semibold mt-1">{fA.record.w}-{fA.record.l}-{fA.record.d}</div>
                  </div>
                </div>
                <div className="bg-[#121216] border border-zinc-800 rounded-xl p-4 sm:p-6">
                  <select
                    value={compareB}
                    onChange={(e) => setCompareB(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm font-bold text-white mb-4"
                  >
                    {FIGHTERS.map((f) => <option key={f.id} value={f.id}>{f.name} ({f.division})</option>)}
                  </select>
                  <div className="text-center">
                    <div className="text-4xl mb-2">{fB.flag}</div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-white">{fB.name}</div>
                    <div className="text-xs text-zinc-300 font-semibold mt-1">{fB.record.w}-{fB.record.l}-{fB.record.d}</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#121216] border border-zinc-800 rounded-xl p-6 space-y-5">
                {stats.map((s) => {
                  const pctA = Math.min(100, Math.round((s.valA / s.max) * 100));
                  const pctB = Math.min(100, Math.round((s.valB / s.max) * 100));
                  return (
                    <div key={s.label}>
                      <div className="flex justify-between text-xs font-bold mb-1.5">
                        <span className="text-rose-400 text-sm">{s.valA}</span>
                        <span className="text-zinc-400 tracking-widest">{s.label}</span>
                        <span className="text-zinc-200 text-sm">{s.valB}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-2.5 bg-zinc-900 rounded-l-full overflow-hidden flex justify-end">
                          <div className="h-full bg-rose-600 transition-all duration-500" style={{ width: `${pctA}%` }} />
                        </div>
                        <div className="h-2.5 bg-zinc-900 rounded-r-full overflow-hidden">
                          <div className="h-full bg-zinc-300 transition-all duration-500" style={{ width: `${pctB}%` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </main>

      {/* Global Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4" onClick={() => setSearchOpen(false)}>
          <div className="bg-[#121216] border border-zinc-700 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-zinc-800 flex items-center gap-3">
              <Search className="w-5 h-5 text-rose-500" />
              <input
                type="text"
                autoFocus
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search fighters, events, or weight classes..."
                className="flex-1 bg-transparent text-white text-sm focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-4 space-y-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Fighters</div>
                {searchResults.fighters.length > 0 ? (
                  <div className="space-y-1">
                    {searchResults.fighters.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => openFighterProfile(f)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-900 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2 text-sm text-white font-semibold">
                          <span>{f.flag}</span> {f.name}
                        </span>
                        <span className="text-xs text-zinc-500">{f.division}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-zinc-500 px-3">No fighters found.</div>
                )}
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Events</div>
                {searchResults.events.map((ev) => (
                  <button
                    key={ev.id}
                    onClick={() => { setEventTab(ev.type); setSearchOpen(false); navigateTo('events'); }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-900 flex items-center justify-between"
                  >
                    <span className="text-sm text-white font-semibold">{ev.title}</span>
                    <span className="text-xs text-zinc-500">{ev.date}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#09090b] border-t border-zinc-800/80 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo onClick={() => navigateTo('home')} />
          <p className="text-xs text-zinc-500 text-center sm:text-right max-w-md">
            © 2026–2027 CAGEZONE Media. Demo platform built with December 2026 / early 2027 MMA context; sample statistics, rankings, and schedules are for demonstration purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}