import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Trophy, Users, Clock, ShieldCheck, CheckCircle2, ChevronRight, 
  AlertCircle, FileText, Search, Award, Shirt, Footprints,
  Target, Activity, Layers, HelpCircle, Download, MapPin
} from 'lucide-react';
import { SPORTS_LIST } from '../data/eventData';

// High-definition WebP sport imagery
import sportCricket from '../assets/images/sport_cricket.webp';
import sportBadminton from '../assets/images/sport_badminton.webp';
import sportTableTennis from '../assets/images/sport_table_tennis.webp';
import sportChess from '../assets/images/sport_chess.webp';
import sportCarrom from '../assets/images/sport_carrom.webp';
import sportGolf from '../assets/images/sport_golf.webp';
import sportTugOfWar from '../assets/images/sport_tug_of_war.webp';
import sportSudoku from '../assets/images/sport_sudoku.webp';
import sportMarathon from '../assets/images/sport_marathon.webp';

const SPORT_IMAGES = {
  cricket: sportCricket,
  badminton: sportBadminton,
  'table-tennis': sportTableTennis,
  chess: sportChess,
  carrom: sportCarrom,
  golf: sportGolf,
  'tug-of-war': sportTugOfWar,
  sudoku: sportSudoku,
  marathon: sportMarathon,
};

// Full, un-truncated rulebook verbatim & synthesized from pages 14–23 of official ITPI Brochure
const FULL_SPORTS_RULEBOOK = [
  {
    id: 'cricket',
    name: 'Cricket Championship',
    subtitle: 'Men: 15-Over White Leather Ball (Final: 20) | Women: 8-Over Tennis Ball',
    category: 'Cricket',
    badge: 'Flagship Event',
    badgeColor: 'bg-red-600',
    dates: '8th – 10th January 2027',
    venue: 'Designated Cricket Grounds, Lucknow',
    governingRules: 'ICC Rules with ITPI Special Directives (Men & Women)',
    tournamentStructure: 'Teams divided into groups as per final registrations. League matches followed by Semi-Finals and Grand Final.',
    matchDuration: 'Men: 15 Overs (Final 20) | Women: 8 Overs per inning.',
    bowlingQuota: 'Men: Max 3 overs per bowler (4 in Final). Women: Max 2 overs per bowler.',
    ballSpecs: 'Men: White Leather Ball | Women: Tennis Ball (2–3 RCs can combine).',
    squadQuota: 'Men: Playing XI (Age-Matched) | Women: 12 Members (11 Playing).',
    ageComposition: [
      { label: 'Men: 50+ Years (Mandatory)', count: '1 Player', detail: 'Mandatory in Playing XI. Replacement must belong to the same age group.' },
      { label: 'Men: 40–50 Years (Mandatory)', count: '4 Players', detail: 'Core senior planner group.' },
      { label: 'Men: Below 40 Years', count: '6 Players', detail: 'Younger planners category.' },
      { label: 'Women Squad', count: '12 Members (11 Playing)', detail: '2–3 Regional Chapters can combine to form one women\'s team.' },
    ],
    pointsSystem: 'Men: Win = 2, Loss = 0, Abandoned = 1 | Women: Win = 3, Loss = 0, Abandoned = 1.',
    tieBreaker: 'In case of a tie in any match, decision will be through a Super-Over as per ICC rules. Group rankings decided by Points, Net Run Rate (NRR), and Head-to-Head result.',
    dressCode: 'Each Chapter team must have a unique team name and coloured sports jerseys depicting the culture of their state, along with the official ITPI Logo.',
    kitRequirement: 'Teams must carry their own Cricket Kit. Women\'s balls & stumps provided by Host; no personal gear provided.',
    keyRules: [
      'Men replacement rule: Any replacement player must belong to the same age group as the originally registered player.',
      'Women format: 8-over tennis ball innings, max 2 overs per bowler; 2–3 Regional Chapters can combine to form one team.',
      'Teams must submit ITPI membership numbers with age verification and report at least 30 minutes before scheduled start time.',
      'Umpire decisions are final and binding; Tournament Organising Team may revise overs or reschedule in case of rain.'
    ]
  },
  {
    id: 'badminton',
    name: 'Badminton Championship',
    subtitle: 'Singles, Doubles, Mixed Doubles & Above 50 Singles (Men & Women)',
    category: 'Team Games',
    badge: 'BWF Official Rules',
    badgeColor: 'bg-blue-600',
    dates: '8th – 10th January 2027',
    venue: 'Designated Indoor Badminton Courts, Lucknow',
    governingRules: 'Applicable Badminton World Federation (BWF) Rules',
    tournamentStructure: '7 event categories accommodated within max 8 players per Regional Chapter (up to 4 male & 4 female).',
    matchDuration: 'Best of 3 games of 21 points each (2-point lead required, max 30 points cap).',
    bowlingQuota: '7 Events: Men\'s Singles (2), Men\'s Doubles (2), Mixed Doubles (1), Women\'s Singles (2), Women\'s Doubles (2), Men\'s 50+ Singles (1), Women\'s 50+ Singles (1).',
    ballSpecs: 'Tournament shuttlecocks provided by the Host Chapter.',
    squadQuota: 'Max 8 Players per Regional Chapter (Up to 4 Male & 4 Female).',
    ageComposition: [
      { label: 'Men\'s Contingent Quota', count: 'Up to 4 Men', detail: 'Men\'s Singles (2 entries), Men\'s Doubles (2 teams), Mixed Doubles (1 team), Men\'s Singles Above 50 (1 entry).' },
      { label: 'Women\'s Contingent Quota', count: 'Up to 4 Women', detail: 'Women\'s Singles (2 entries), Women\'s Doubles (2 teams), Mixed Doubles (1 team), Women\'s Singles Above 50 (1 entry).' },
    ],
    pointsSystem: 'Best of 3 games to 21 points (max 30 points cap per BWF).',
    tieBreaker: '2-point lead required to win a game up to maximum 30 points.',
    dressCode: 'Chapter coloured sports attire and non-marking indoor court shoes.',
    kitRequirement: 'Players must carry their own badminton rackets.',
    keyRules: [
      'Maximum participation: 8 players per Regional Chapter, comprising up to 4 male and 4 female players.',
      'All event-wise entries must fit within the overall 8-player (4 Male + 4 Female) chapter cap.',
      'Above-50 players must have completed 50 years of age on or before the commencement date of the Sports Meet.',
      'A player cannot represent more than one RC or compete in the same event under multiple registrations.'
    ]
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis Championship',
    subtitle: 'Singles, Doubles, Mixed Doubles & Above 50 Singles (Men & Women)',
    category: 'Team Games',
    badge: 'ITTF Official Rules',
    badgeColor: 'bg-amber-600',
    dates: '9th – 10th January 2027',
    venue: 'Designated Indoor Sports Complex, Lucknow',
    governingRules: 'Applicable International Table Tennis Federation (ITTF) Rules',
    tournamentStructure: '7 event categories accommodated within max 8 players per Regional Chapter (up to 4 male & 4 female).',
    matchDuration: 'All matches except Final: Best of 3 games | Final: Best of 5 games (11 points per game).',
    bowlingQuota: '7 Events: Men\'s Singles (2), Men\'s Doubles (2), Mixed Doubles (1), Women\'s Singles (2), Women\'s Doubles (2), Men\'s 50+ Singles (1), Women\'s 50+ Singles (1).',
    ballSpecs: 'Official ITTF tournament balls provided by the Host.',
    squadQuota: 'Max 8 Players per Regional Chapter (Up to 4 Male & 4 Female).',
    ageComposition: [
      { label: 'Men\'s Contingent Quota', count: 'Up to 4 Men', detail: 'Men\'s Singles (2 entries), Men\'s Doubles (2 teams), Mixed Doubles (1 team), Men\'s Singles Above 50 (1 entry).' },
      { label: 'Women\'s Contingent Quota', count: 'Up to 4 Women', detail: 'Women\'s Singles (2 entries), Women\'s Doubles (2 teams), Mixed Doubles (1 team), Women\'s Singles Above 50 (1 entry).' },
    ],
    pointsSystem: '11 points per game with minimum 2-point lead (at 10–10, play continues until 2-point lead).',
    tieBreaker: 'Minimum 2-point clear lead on 10–10 deuce.',
    dressCode: 'Coloured State Chapter sports jersey and non-marking indoor shoes.',
    kitRequirement: 'Players must bring their own ITTF-approved table tennis rackets.',
    keyRules: [
      'Maximum participation: 8 players per Regional Chapter, comprising up to 4 male and 4 female players.',
      'All matches, except the final, are best-of-three games; the final is best-of-five games.',
      'Players in the above-50 category must have completed 50 years on or before the meet commencement date.',
      'Only registered players are eligible to participate; ITTF rules govern all technical matters.'
    ]
  },
  {
    id: 'chess',
    name: 'Chess Championship',
    subtitle: 'FIDE Laws of Chess Competition',
    category: 'Individual Games',
    badge: 'FIDE Laws of Chess',
    badgeColor: 'bg-purple-600',
    dates: '8th – 10th January 2027',
    venue: 'Designated Chess Hall, Lucknow',
    governingRules: 'Applicable FIDE Laws of Chess',
    tournamentStructure: 'Format, time control, pairing system and tie-break criteria announced by Chess Organising Committee before commencement.',
    matchDuration: 'Announced by Chess Organising Committee prior to start.',
    bowlingQuota: 'Individual Chapter Representation (Max 3 players per RC).',
    ballSpecs: 'Standard chess sets and clocks provided by Host Chapter.',
    squadQuota: 'Maximum 3 Players per Regional Chapter.',
    ageComposition: [
      { label: 'Open Individual Category', count: 'Max 3 Players', detail: 'Each Regional Chapter may nominate up to 3 verified ITPI members.' }
    ],
    pointsSystem: 'Prescribed FIDE tournament scoring & tie-break provisions.',
    tieBreaker: 'Prescribed tournament tie-break provisions apply in case of a draw.',
    dressCode: 'Smart casuals or Chapter attire.',
    kitRequirement: 'Chess boards, pieces, and clocks provided by Host Chapter.',
    keyRules: [
      'Each Regional Chapter may nominate up to 3 players.',
      'Conducted strictly under applicable FIDE Laws of Chess.',
      'Format, time control, pairing system and tie-breaks announced by Chess Organising Committee before commencement.',
      'Decisions of the appointed Chief Arbiter shall be final in technical matters.'
    ]
  },
  {
    id: 'carrom',
    name: 'Carrom Championship',
    subtitle: 'Best-of-Three Games Match Format',
    category: 'Individual Games',
    badge: 'Best of 3 Games',
    badgeColor: 'bg-emerald-600',
    dates: '8th – 10th January 2027',
    venue: 'Indoor Recreation Arena, Lucknow',
    governingRules: 'Standard Recognised Rules of Carrom',
    tournamentStructure: 'Best-of-three-games match basis.',
    matchDuration: 'Each match decided on a best-of-three-games basis; winner of 2 games wins the match.',
    bowlingQuota: 'Up to 3 Players per Regional Chapter.',
    ballSpecs: 'Standard tournament Carrom boards and equipment provided by Host.',
    squadQuota: 'Maximum 3 Players per Regional Chapter.',
    ageComposition: [
      { label: 'Open Category', count: 'Max 3 Players', detail: 'Each Regional Chapter may nominate up to 3 verified ITPI members.' }
    ],
    pointsSystem: 'Best of 3 games; player winning two games wins the match.',
    tieBreaker: 'Fouls, penalties, scoring and board decisions rest with Carrom Referee / Technical Committee.',
    dressCode: 'Comfortable sports attire / Chapter jerseys.',
    kitRequirement: 'Boards, coins, strikers, and powder provided by Host.',
    keyRules: [
      'Each Regional Chapter may nominate up to 3 players.',
      'Conducted in accordance with standard recognised rules of Carrom.',
      'Each match shall be decided on a best-of-three-games basis.',
      'Technical decisions rest with the appointed Carrom Referee / Technical Committee.'
    ]
  },
  {
    id: 'golf',
    name: 'Golf Tournament',
    subtitle: 'Individual Events (Men & Women) & Chapter Team Event',
    category: 'Community Events',
    badge: 'Independent Event',
    badgeColor: 'bg-teal-700',
    dates: '9th – 10th January 2027',
    venue: 'Designated Golf Course, Lucknow',
    governingRules: 'Applicable Golf Rules & Golf Organising Committee Scoring',
    tournamentStructure: 'A. Individual Events (Men & Women) | B. Team Event (Min 4 players per RC).',
    matchDuration: 'Day 2 Opening Round (7:30 AM onwards) & Day 3 Championship Round.',
    bowlingQuota: 'Individual: No restriction on entries | Team: Minimum 4 players per RC.',
    ballSpecs: 'Regulation golf equipment carried by participants.',
    squadQuota: 'Individual: Unlimited Entries | Team Event: Min 4 Players per RC.',
    ageComposition: [
      { label: 'A. Individual Events', count: 'No Entry Limit', detail: 'Separate competitions for men and women with no restriction on entries from any RC.' },
      { label: 'B. Team Event', count: 'Min 4 Players', detail: 'Each Regional Chapter must field a minimum of 4 players to qualify for the team event.' },
    ],
    pointsSystem: 'Prescribed scoring methodology announced by Golf Organising Committee.',
    tieBreaker: 'Conducted independently; excluded from Overall Championship trophy.',
    dressCode: 'Collared golf attire and golf shoes as per course rules.',
    kitRequirement: 'Players bring their own clubs, balls, and gloves.',
    keyRules: [
      'Separate individual competitions for men and women with no limit on entries per Regional Chapter.',
      'Regional Chapters must field at least 4 players to qualify for the Team Event.',
      'Golf events are conducted independently and shall not contribute towards the Overall Championship.'
    ]
  },
  {
    id: 'marathon',
    name: '5K Heritage Marathon / Walk',
    subtitle: 'Scenic Run & Walk along Gomti Riverfront with Torch Relay',
    category: 'Community Events',
    badge: 'Community Pride',
    badgeColor: 'bg-rose-600',
    dates: '8th January 2027 (10:30 AM)',
    venue: 'Gomti Riverfront Promenade to Heritage Monuments, Lucknow',
    governingRules: 'AFI Mass Participation Guidelines with Chip Timing',
    tournamentStructure: 'Single mass-start event featuring 5K competitive run and ceremonial fellowship walk.',
    matchDuration: '5.0 Kilometers measured scenic course.',
    bowlingQuota: 'Ceremonial opening following the Mashal (Torch Relay) lighting.',
    ballSpecs: 'Official race bib numbers with RFID timing chips, hydration stations every 1 km.',
    squadQuota: 'Open to All Registered Delegates, Planners, and Family Members.',
    ageComposition: [
      { label: 'Open Category (Men & Women)', count: 'Unlimited', detail: 'All registered ITPI delegates eligible.' },
      { label: 'Veterans 50+ Run/Walk', count: 'Unlimited', detail: 'Special recognition for veteran planners.' },
    ],
    pointsSystem: 'Participation certificates and commemorative finisher medals for all; podium trophies for Top 3.',
    tieBreaker: 'Official RFID electronic mat gun time.',
    dressCode: 'Official ITPI Sports Meet Running Jersey / T-shirt and running shoes.',
    kitRequirement: 'Running bib, water bottles, and timing chip provided by organizing committee.',
    keyRules: [
      'Course route is fully marshalled with medical ambulances and hydration points.',
      'Participants must pin their official bib number visibly on their chest throughout the event.',
      'Runners must follow designated promenade trail and follow volunteer directions.',
      'Informal event: Points do not count towards the overall state championship trophy.'
    ]
  },
  {
    id: 'tug-of-war',
    name: 'Tug of War Challenge',
    subtitle: 'Inter-Chapter Strength & Camaraderie Exhibition',
    category: 'Community Events',
    badge: 'High Energy',
    badgeColor: 'bg-orange-600',
    dates: '9th January 2027 (Evening)',
    venue: 'Main Sports Complex Lawn, Lucknow',
    governingRules: 'Tug of War International Federation (TWIF) Guidelines',
    tournamentStructure: 'Inter-State Chapter Knockout contest; matches played as best of three pulls.',
    matchDuration: 'Best of 3 pulls per round.',
    bowlingQuota: '8 Active Pullers per side + 2 designated reserves.',
    ballSpecs: 'Heavy regulation 32mm natural Manila/Jute rope with red center marking ribbon.',
    squadQuota: '8 Active Pullers per Chapter Contingent.',
    ageComposition: [
      { label: 'Mixed Delegation Squad', count: '8 Pullers', detail: 'Combination of planners and chapter delegates.' }
    ],
    pointsSystem: 'Best of 3 pulls wins the round.',
    tieBreaker: 'Centre ribbon crossing white 4-metre tape marker determines victor.',
    dressCode: 'Chapter colored jerseys and standard sports running shoes. Spikes or cleats strictly banned.',
    kitRequirement: 'Regulation rope and pitch prepared with safety turf cushions by host chapter.',
    keyRules: [
      'Footwear: Strictly flat rubber-soled sports shoes. Studs, cleats, or spiked shoes will cause disqualification.',
      'No wrapping the rope around body or anchoring legs into deep ground grooves.',
      'Informal event meant for interstate bonding; celebrated with trophy recognition.'
    ]
  },
  {
    id: 'sudoku',
    name: 'Sudoku & Logic Challenge',
    subtitle: 'Speed Logic & Analytical Mind Championship',
    category: 'Community Events',
    badge: 'Brain Teaser',
    badgeColor: 'bg-indigo-600',
    dates: '9th January 2027 (Afternoon)',
    venue: 'Indoor Banquet / Seminar Hall, Lucknow',
    governingRules: 'World Puzzle Federation (WPF) Standard Sudoku Rules',
    tournamentStructure: 'Single 45-minute timed paper competition with graded grid difficulties (Easy, Medium, Hard, Diabolical).',
    matchDuration: '45 Minutes total timed round.',
    bowlingQuota: '4 Puzzle Grids per contestant.',
    ballSpecs: 'Official printed competition booklets and writing stationery provided.',
    squadQuota: 'Open to all registered delegates and accompanied members.',
    ageComposition: [
      { label: 'Open Championship', count: 'Open', detail: 'Open to all analytical minds attending the meet.' }
    ],
    pointsSystem: '100 points per correctly solved grid + bonus points for early submission with zero errors.',
    tieBreaker: 'Earliest submission timestamp breaks ties between identical scores.',
    dressCode: 'Smart casuals / Chapter jersey.',
    kitRequirement: 'Test booklets, pencils, and erasers provided by host.',
    keyRules: [
      'Every digit from 1 to 9 must appear exactly once in each row, column, and 3x3 box.',
      'No digital calculators, phones, or assistance permitted.',
      'Partial credit awarded only for fully verified completed sub-grids.'
    ]
  }
];

export default function SportsRulesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSport, setExpandedSport] = useState('cricket');

  // Filtered sports list
  const filteredSports = FULL_SPORTS_RULEBOOK.filter((sport) => {
    const matchesCat = selectedCategory === 'All' || 
      (selectedCategory === 'Cricket' && sport.category === 'Cricket') ||
      (selectedCategory === 'Team Games' && sport.category === 'Team Games') ||
      (selectedCategory === 'Individual Games' && sport.category === 'Individual Games') ||
      (selectedCategory === 'Community' && sport.category === 'Community Events');

    const matchesSearch = 
      sport.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sport.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sport.governingRules.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sport.badge.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-6 sm:py-9 bg-slate-50 text-slate-900">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================
            1. HERO PAGE HEADER
        ======================================================== */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-14 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 rounded-full bg-red-100 border border-red-200 text-[#DC2626] text-[9px] sm:text-xs font-bold uppercase tracking-normal sm:tracking-widest shadow-xs">
            <Trophy className="hidden sm:block w-3.5 h-3.5 text-[#DC2626]" />
            <span className="whitespace-nowrap">Official Championship Rulebook • ITPI UP Chapter</span>
          </div>
          
          <h1 className="text-2xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Sports Disciplines & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] via-red-600 to-[#0F3D8C]">
              Tournament Regulations
            </span>
          </h1>

          {/* Quick Stats Pills */}
          <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2 sm:gap-4 pt-1 sm:pt-2 text-[10px] sm:text-xs font-bold text-slate-700">
            <span className="whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#DC2626]" /> 9 Disciplines
            </span>
            <span className="whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#0F3D8C]" /> 16 State Chapters
            </span>
            <span className="whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-600" /> 8th – 10th Jan 2027
            </span>
            <span className="whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-600" /> ICC, BWF & FIDE Laws
            </span>
          </div>
        </div>

        {/* ========================================================
            2. COMMON CHAMPIONSHIP GUIDELINES BANNER (FROM PAGE 14)
        ======================================================== */}
        <div className="rounded-lg sm:rounded-xl bg-gradient-to-r from-[#081A3A] to-[#0F3D8C] text-white p-4 sm:p-8 shadow-lg mb-8 sm:mb-10 space-y-4 sm:space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#DC2626] flex items-center justify-center text-white shrink-0 shadow-md">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Essential Brochure Policy (Page 14)
                </span>
                <h3 className="text-lg sm:text-xl font-bold">
                  Participation Quota & General Tournament Guidelines
                </h3>
              </div>
            </div>
            
            <Link
              to="/guidelines"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-white transition"
            >
              <span>View Full Chapter Guidelines</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-lg bg-white/10 border border-white/10 backdrop-blur-xs space-y-1.5">
              <span className="font-extrabold text-amber-300 block uppercase tracking-wider text-[11px]">
                1. Three Sport Categories
              </span>
              <p className="text-white/80 leading-relaxed">
                All sports are divided into 3 categories: <strong>1. Cricket</strong>, <strong>2. Team Games</strong> (Badminton, TT), and <strong>3. Individual Games</strong> (Chess, Carrom). Golf, Tug of War, Sudoku &amp; Marathon are Informal Events.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-white/10 border border-white/10 backdrop-blur-xs space-y-1.5">
              <span className="font-extrabold text-amber-300 block uppercase tracking-wider text-[11px]">
                2. Max 1 Game per Category
              </span>
              <p className="text-white/80 leading-relaxed">
                One participant can play max <strong>1 game per category</strong> (max 2 games apart from cricket). <strong>Female participants can play all games</strong>.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-white/10 border border-white/10 backdrop-blur-xs space-y-1.5">
              <span className="font-extrabold text-amber-300 block uppercase tracking-wider text-[11px]">
                3. Chapter Team Identity
              </span>
              <p className="text-white/80 leading-relaxed">
                Each chapter team must have colored jerseys reflecting their state culture + ITPI logo. Applications must be signed by Chapter Chairperson & Sports Coordinator.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. FILTER BAR & REAL-TIME SEARCH
        ======================================================== */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-lg bg-white border border-slate-200 shadow-xs mb-8">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
            {[
              { id: 'All', label: 'All 9 Sports' },
              { id: 'Cricket', label: 'Cricket (Flagship)' },
              { id: 'Team Games', label: 'Team Games (Badminton, TT)' },
              { id: 'Individual Games', label: 'Individual Games (Chess, Carrom)' },
              { id: 'Community', label: 'Informal Events (Golf, Marathon, Tug of War, Sudoku)' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0F3D8C] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search sport, rules, ball..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-[#0F3D8C]"
            />
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4 text-xs text-slate-500 font-semibold mb-4 sm:mb-6 px-1">
          <span>Showing <strong>{filteredSports.length}</strong> Championship Disciplines</span>
          <span className="text-[11px] text-[#DC2626]">Click on any sport card to expand complete tournament specifications</span>
        </div>

        {/* ========================================================
            4. COMPREHENSIVE SPORTS RULEBOOK CARDS (SPLIT LAYOUT)
        ======================================================== */}
        <div className="space-y-6 sm:space-y-10 mb-7 sm:mb-9">
          {filteredSports.map((sport) => {
            return (
              <div
                key={sport.id}
                id={sport.id}
                className="rounded-xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                {/* ----------------------------------------------------
                    TOP SECTION: SPLIT (Photo Left + Primary Specs Right)
                ---------------------------------------------------- */}
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200/80">
                  
                  {/* LEFT: Sport Photo (5 cols) - 100% Bright & Vibrant (No dark overlay) */}
                  <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] overflow-hidden bg-slate-100 flex flex-col justify-between">
                    <img
                      src={SPORT_IMAGES[sport.id]}
                      alt={sport.name}
                      className="absolute inset-0 w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    />

                    {/* Floating Badges on Photo */}
                    <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-white border border-white/20 shadow-md">
                        {sport.category}
                      </span>
                      <span className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full text-white shadow-md ${sport.badgeColor}`}>
                        {sport.badge}
                      </span>
                    </div>

                    {/* Floating Dates Tag on Photo Bottom */}
                    <div className="relative z-10 p-4 sm:p-5">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-amber-300 text-xs font-bold shadow-md">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{sport.dates}</span>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: Essential Info & 4-Metrics Grid (7 cols) */}
                  <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between space-y-5 bg-gradient-to-br from-white via-slate-50/40 to-slate-50/70">
                    
                    {/* Title & Subtitle */}
                    <div className="space-y-1.5 border-b border-slate-100 pb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0F3D8C]">
                          Championship Discipline
                        </span>
                        <span className="text-xs font-bold text-slate-500">
                          {sport.dates}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                        {sport.name}
                      </h2>
                      <p className="text-xs sm:text-sm font-bold text-[#DC2626]">
                        {sport.subtitle}
                      </p>
                    </div>

                    {/* 4 Core Quick Metrics (2x2 Grid) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-lg bg-white border border-slate-200/90 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F3D8C] flex items-center gap-1">
                          <Trophy className="w-3.5 h-3.5 text-[#DC2626]" /> Governing Body
                        </span>
                        <p className="text-xs font-bold text-slate-900 leading-snug">
                          {sport.governingRules}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-white border border-slate-200/90 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F3D8C] flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-[#0F3D8C]" /> Match Duration
                        </span>
                        <p className="text-xs font-bold text-slate-900 leading-snug">
                          {sport.matchDuration}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-white border border-slate-200/90 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#DC2626]" /> Chapter Squad Limit
                        </span>
                        <p className="text-xs font-bold text-slate-900 leading-snug">
                          {sport.squadQuota}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-white border border-slate-200/90 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-emerald-600" /> Scoring & Points
                        </span>
                        <p className="text-xs font-bold text-slate-900 leading-snug">
                          {sport.pointsSystem}
                        </p>
                      </div>
                    </div>

                    {/* Right-Side Action & Quick Link */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                      <span className="text-xs text-slate-500 font-medium">
                        Tournament Venue: <strong className="text-slate-800">{sport.venue}</strong>
                      </span>

                      <Link
                        to="/register"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition shadow-xs"
                      >
                        <span>Nominate Squad</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>

                  </div>
                </div>

                {/* ----------------------------------------------------
                    BOTTOM SECTION: FULL-WIDTH DETAILED REGULATIONS
                ---------------------------------------------------- */}
                <div className="p-5 sm:p-8 space-y-6 bg-slate-50/40">
                  
                  {/* Detailed Age & Squad Quota Section */}
                  <div className="p-5 rounded-lg bg-white border border-blue-200 shadow-xs space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#0F3D8C]" />
                        <h3 className="text-xs sm:text-sm font-extrabold text-[#0F3D8C] uppercase tracking-wider">
                          Official Squad Composition & Age Quotas (Brochure Approved)
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-[#DC2626] bg-red-50 px-3 py-1 rounded-full border border-red-100 self-start sm:self-auto">
                        Squad Limit: {sport.squadQuota}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      {sport.ageComposition.map((comp, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-bold text-slate-900">{comp.label}</span>
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-[#0F3D8C]">
                              {comp.count}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-snug">{comp.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Two Column Detailed Breakdown: Rules & Equipment */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    
                    {/* Left: Tournament Structure & Ball Equipment */}
                    <div className="p-5 rounded-lg bg-white border border-slate-200 shadow-xs space-y-3">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 pb-2 border-b border-slate-100">
                        <Target className="w-4 h-4 text-[#DC2626]" />
                        <span>Format & Equipment Specifications</span>
                      </h4>
                      
                      <div className="space-y-2.5 text-xs text-slate-700">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Tournament Format:</strong> {sport.tournamentStructure}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Ball / Equipment:</strong> {sport.ballSpecs}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Player Kit Provision:</strong> {sport.kitRequirement}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Tie-Breaker Rule:</strong> {sport.tieBreaker}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Dress Code & Footwear Requirements */}
                    <div className="p-5 rounded-lg bg-white border border-slate-200 shadow-xs space-y-3">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 pb-2 border-b border-slate-100">
                        <Shirt className="w-4 h-4 text-[#0F3D8C]" />
                        <span>Dress Code, Footwear & Venue</span>
                      </h4>

                      <div className="space-y-2.5 text-xs text-slate-700">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Venue Location:</strong> {sport.venue}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Uniform / Jersey:</strong> {sport.dressCode}
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900">Sub-Events / Quota:</strong> {sport.bowlingQuota}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Verbatim Brochure Clauses */}
                  <div className="p-4 sm:p-5 rounded-lg bg-amber-50/80 border border-amber-200 shadow-2xs space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 block flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-amber-700" />
                      <span>Official Rules & Disciplinary Clauses (From Brochure Pages 14–23)</span>
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-amber-950 pt-1">
                      {sport.keyRules.map((rule, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="text-[#DC2626] font-bold">•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* ========================================================
            5. MASTER COMPARISON MATRIX TABLE (ALL 9 SPORTS AT A GLANCE)
        ======================================================== */}
        <div className="rounded-xl bg-white border border-slate-200 shadow-md p-6 sm:p-10 mb-16 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                Quick Reference Matrix
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                All 9 Disciplines At-A-Glance
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Compare squad sizes, age quotas, ball specifications, and footwear requirements side by side.
              </p>
            </div>

            <Link
              to="/register"
              className="px-4 py-2 rounded-xl bg-[#0F3D8C] hover:bg-blue-900 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 self-start md:self-auto transition"
            >
              <span>Download / Register</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-900 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-3">Sport</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Squad Limit</th>
                  <th className="py-3 px-3">Age Quota</th>
                  <th className="py-3 px-3">Match Format</th>
                  <th className="py-3 px-3">Ball / Equipment</th>
                  <th className="py-3 px-3">Mandatory Footwear</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {FULL_SPORTS_RULEBOOK.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-3 font-bold text-slate-900">
                      {s.name}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-semibold text-slate-700">
                        {s.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#0F3D8C]">
                      {s.squadQuota}
                    </td>
                    <td className="py-3.5 px-3 max-w-[200px]">
                      {s.ageComposition.map(a => `${a.label} (${a.count})`).join(', ')}
                    </td>
                    <td className="py-3.5 px-3">
                      {s.matchDuration}
                    </td>
                    <td className="py-3.5 px-3 text-slate-600">
                      {s.ballSpecs}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#DC2626]">
                      {s.id === 'badminton' ? 'Gum-sole wooden' : s.id === 'table-tennis' ? 'Non-marking indoor' : s.id === 'golf' ? 'Soft-spike golf' : 'Standard Sports'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
