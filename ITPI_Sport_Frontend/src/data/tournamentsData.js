// Comprehensive authentic data extracted from the official brochure (v16) of 2nd ITPI National Sports Meet 2027

import sportCricket from '../assets/images/sport_cricket.webp';
import galleryCricketAction from '../assets/images/gallery_cricket_action.webp';
import sportBadminton from '../assets/images/sport_badminton.webp';
import sportTableTennis from '../assets/images/sport_table_tennis.webp';
import sportChess from '../assets/images/sport_chess.webp';
import sportCarrom from '../assets/images/sport_carrom.webp';
import sportGolf from '../assets/images/sport_golf.webp';
import sportTugOfWar from '../assets/images/sport_tug_of_war.webp';
import sportSudoku from '../assets/images/sport_sudoku.webp';
import sportMarathon from '../assets/images/sport_marathon.webp';

export const TOURNAMENTS_DATA = {
  'cricket-men': {
    id: 'cricket-men',
    name: 'Cricket Championship (Men)',
    shortName: 'Cricket Men',
    category: 'Category 1: Cricket',
    badge: 'Flagship Leather Ball',
    badgeColor: 'bg-red-600',
    heroImage: galleryCricketAction,
    ballType: 'White Leather Ball',
    format: '15-Over White Leather Ball (Final: 20 Overs)',
    squadSize: 'Playing XI + Age-Matched Reserves',
    dates: '8th – 10th January 2027',
    venue: 'Designated Cricket Grounds, Lucknow',
    governingRules: 'Normal T20 Cricket Rules (ICC) with ITPI Additional Conditions',
    matchDuration: 'League & Semi-Finals: 15 Overs per side | Final: 20 Overs per side',
    bowlingQuota: 'League & Semi-Finals: Max 3 overs per bowler | Final: Max 4 overs',
    tagline: 'The premier leather-ball cricket tournament uniting urban planners across 16 State Chapters.',
    overview: 'Every match is conducted according to normal T20 cricket rules (ICC) with ITPI Championship conditions. Teams are divided into groups as per final registrations, followed by Semi-Finals and the Grand Final.',
    ageComposition: [
      {
        category: '50+ Years (Mandatory)',
        count: '1 Player',
        detail: 'Mandatory 1 player aged 50+ years in the Playing XI. Any replacement player must belong to the same age group as the originally registered player.'
      },
      {
        category: '40–50 Years (Mandatory)',
        count: '4 Players',
        detail: 'Mandatory 4 players aged 40–50 years in the team.'
      },
      {
        category: 'Below 40 Years',
        count: '6 Players',
        detail: '6 players below 40 years completing the 11-player lineup.'
      }
    ],
    rules: [
      'Matches will be played with a white leather ball. League and Semi-final matches will be of 15 overs per side; the Final will be of 20 overs per side.',
      'In League and Semi-final matches, a bowler may bowl a maximum of 3 overs. In the Final, a bowler may bowl a maximum of 4 overs.',
      'Team composition: 1 Player 50+ years (Mandatory), 4 Players aged 40–50 years (Mandatory), and 6 Players below 40 years. Any replacement player must belong to the same age group as the originally registered player.',
      'Points System: Winner – 2 points | Loser – 0 points | Abandoned – 1 point each.',
      'In case of a tie, the final decision will be through a Super-Over as per ICC rules.',
      'Ranking in groups: Points, Net Run Rate, Head-to-head result (if required).',
      'Teams must report at least 30 minutes before the scheduled start time.',
      'Umpire decisions are final and binding in all matters. In case of rain or unforeseen circumstances, the Tournament Organising Team may revise overs or reschedule matches.'
    ],
    equipmentKit: [
      'Each Chapter team shall have a name and coloured sports dresses depicting the culture of their state, along with the ITPI Logo.',
      'Teams must carry their own Kit. No cricketing gear will be provided by the Organizing Committee.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 1:00 PM', stage: 'Opening Rounds of Cricket' },
      { day: 'Day 1 (8 Jan)', time: '2:00 – 6:00 PM', stage: 'League & Preliminary Rounds' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Cricket Matches Continue' },
      { day: 'Day 2 (9 Jan)', time: '2:00 – 6:00 PM', stage: 'Continued League & Qualifying Rounds' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Semi-Finals of Cricket' },
      { day: 'Day 3 (10 Jan)', time: '1:30 – 5:00 PM', stage: 'Finals & Remaining Championship Fixtures' }
    ]
  },

  'cricket-women': {
    id: 'cricket-women',
    name: 'Cricket Championship (Women)',
    shortName: 'Cricket Women',
    category: 'Category 1: Cricket',
    badge: '8-Over Tennis Ball',
    badgeColor: 'bg-rose-600',
    heroImage: sportCricket,
    ballType: 'Tennis Ball Tournament',
    format: '8-Over Tennis Ball Innings Format',
    squadSize: '12 Members Total (Playing XI: 11 Players)',
    dates: '8th – 10th January 2027',
    venue: 'Designated Cricket Grounds, Lucknow',
    governingRules: 'Normal Cricket Rules (ICC) with ITPI Women\'s Conditions',
    matchDuration: '8 Overs per inning; max 2 overs per bowler in an inning',
    bowlingQuota: 'Max 2 overs per bowler in an inning',
    tagline: 'High-energy 8-over tennis ball cricket uniting women urban planners across Regional Chapters.',
    overview: 'As per Brochure Cricket Rules (Women), matches are played with a tennis ball in 8-over innings. A team of 12 members is sent (11 Playing Players), and 2–3 Regional Chapters can combine to form one team.',
    ageComposition: [
      {
        category: 'Women Delegation Squad',
        count: '12 Members (11 Playing)',
        detail: 'Total 12 members per team (11 playing). 2–3 Regional Chapters can combine to form one team. Valid ITPI membership number & age verification mandatory.'
      }
    ],
    rules: [
      'Every match shall be held according to normal cricket rules (ICC) with ITPI Women\'s Championship additional rules.',
      'All teams must submit ITPI membership number along with age verification of the players; all participants must be ITPI members in good standing.',
      'A team of total 12 members shall be sent for the tournament; the Playing team will consist of 11 Players.',
      '2–3 Regional Chapters can combine to form one team.',
      'Matches shall be played with tennis ball; all matches will be of 8-over innings with no bowler allowed to bowl more than 2 overs in an inning (or as finalized by ITPI Sports Committee).',
      'Teams play in league and Finals to decide the Winner; final format shall be decided as per team captains meeting.',
      'Points: Winner – 3, Loser – 0, Abandoned – 1 each.',
      'In case of a tie, the final decision will be through a Super-Over as per ICC rules; Umpire’s decisions are final.'
    ],
    equipmentKit: [
      'Each Chapter team shall have a name and coloured sports dresses depicting the culture of their state and ITPI Logo.',
      'Balls and Cricket Stumps for matches will be provided by the Organizer/Host.',
      'Teams must carry their own Kit, as no cricketing gear will be provided by the Committee/Organizers.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 1:00 PM', stage: 'Opening Rounds of Cricket' },
      { day: 'Day 1 (8 Jan)', time: '2:00 – 6:00 PM', stage: 'League & Preliminary Rounds' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Cricket Matches Continue' },
      { day: 'Day 2 (9 Jan)', time: '2:00 – 6:00 PM', stage: 'Continued League & Qualifying Rounds' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Semi-Finals of Cricket' },
      { day: 'Day 3 (10 Jan)', time: '1:30 – 5:00 PM', stage: 'Finals & Remaining Championship Fixtures' }
    ]
  },

  'badminton': {
    id: 'badminton',
    name: 'Badminton Championship',
    shortName: 'Badminton',
    category: 'Category 2: Team Games',
    badge: 'BWF Official Rules',
    badgeColor: 'bg-blue-600',
    heroImage: sportBadminton,
    ballType: 'Tournament Shuttlecocks',
    format: 'Singles, Doubles, Mixed Doubles & Above 50 Singles (Men & Women)',
    squadSize: 'Max 8 Players per RC (Up to 4 Male & 4 Female)',
    dates: '8th – 10th January 2027',
    venue: 'Designated Indoor Badminton Courts, Lucknow',
    governingRules: 'Badminton World Federation (BWF) Applicable Rules',
    matchDuration: 'Best of 3 games of 21 points each (2-pt lead, max 30 pts cap)',
    bowlingQuota: '7 Events: MS (2), MD (2), XD (1), WS (2), WD (2), M50+S (1), W50+S (1)',
    tagline: 'Competitive indoor badminton across 7 men\'s, women\'s, mixed, and 50+ veterans events.',
    overview: 'Maximum participation is 8 players per Regional Chapter, comprising up to 4 male and 4 female players. All 7 event-wise entries are accommodated within this overall 8-player contingent strength.',
    ageComposition: [
      { category: 'Men\'s Contingent Quota', count: 'Up to 4 Men', detail: 'Men\'s Singles (2 entries), Men\'s Doubles (2 teams), Mixed Doubles (1 team), Men\'s Singles Above 50 Years (1 entry).' },
      { category: 'Women\'s Contingent Quota', count: 'Up to 4 Women', detail: 'Women\'s Singles (2 entries), Women\'s Doubles (2 teams), Mixed Doubles (1 team), Women\'s Singles Above 50 Years (1 entry).' }
    ],
    rules: [
      'Maximum participation: 8 players per Regional Chapter, comprising up to 4 male and 4 female players.',
      'Events: Men\'s Singles (2 entries), Men\'s Doubles (2 teams), Mixed Doubles (1 team), Women\'s Singles (2 entries), Women\'s Doubles (2 teams), Men\'s Singles Above 50 Years (1 entry), Women\'s Singles Above 50 Years (1 entry).',
      'All matches shall be played on a best-of-three-games basis; each game played to 21 points.',
      'A two-point lead shall be required to win a game, subject to the maximum limit of 30 points.',
      'Applicable Badminton World Federation (BWF) rules govern service, scoring, court conduct, and technical matters.',
      'Players participating in the above-50 category must have completed 50 years of age on or before the commencement date of the Sports Meet.',
      'A player shall not be permitted to represent more than one RC or compete in the same event under multiple registrations.'
    ],
    equipmentKit: [
      'Non-marking indoor court shoes and Chapter sports jerseys.',
      'Players must bring their own badminton rackets.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 1:00 PM', stage: 'Opening Rounds of Badminton' },
      { day: 'Day 1 (8 Jan)', time: '2:00 – 6:00 PM', stage: 'League & Preliminary Rounds' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Badminton Matches Continue' },
      { day: 'Day 2 (9 Jan)', time: '2:00 – 6:00 PM', stage: 'Continued League & Qualifying Rounds' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Semi-Finals of Badminton' },
      { day: 'Day 3 (10 Jan)', time: '1:30 – 5:00 PM', stage: 'Finals & Remaining Championship Fixtures' }
    ]
  },

  'table-tennis': {
    id: 'table-tennis',
    name: 'Table Tennis Championship',
    shortName: 'Table Tennis',
    category: 'Category 2: Team Games',
    badge: 'ITTF Official Rules',
    badgeColor: 'bg-amber-600',
    heroImage: sportTableTennis,
    ballType: 'ITTF Regulation Tournament Balls',
    format: 'Singles, Doubles, Mixed Doubles & Above 50 Singles (Men & Women)',
    squadSize: 'Max 8 Players per RC (Up to 4 Male & 4 Female)',
    dates: '9th – 10th January 2027',
    venue: 'Designated Indoor Sports Complex, Lucknow',
    governingRules: 'International Table Tennis Federation (ITTF) Applicable Rules',
    matchDuration: 'Best of 3 games (Final: Best of 5 games), 11 points per game',
    bowlingQuota: '7 Events: MS (2), MD (2), XD (1), WS (2), WD (2), M50+S (1), W50+S (1)',
    tagline: 'Fast-paced indoor table tennis across 7 official events governed by ITTF rules.',
    overview: 'Maximum participation is 8 players per Regional Chapter (up to 4 male and 4 female). Matches except the final are played on a best-of-three-games basis; the final is played best-of-five.',
    ageComposition: [
      { category: 'Men\'s Contingent Quota', count: 'Up to 4 Men', detail: 'Men\'s Singles (2 entries), Men\'s Doubles (2 teams), Mixed Doubles (1 team), Men\'s Singles Above 50 Years (1 entry).' },
      { category: 'Women\'s Contingent Quota', count: 'Up to 4 Women', detail: 'Women\'s Singles (2 entries), Women\'s Doubles (2 teams), Mixed Doubles (1 team), Women\'s Singles Above 50 Years (1 entry).' }
    ],
    rules: [
      'Maximum participation: 8 players per Regional Chapter, comprising up to 4 male and 4 female players.',
      'Events: Men\'s Singles (2 entries), Men\'s Doubles (2 teams), Mixed Doubles (1 team), Women\'s Singles (2 entries), Women\'s Doubles (2 teams), Men\'s Singles Above 50 Years (1 entry), Women\'s Singles Above 50 Years (1 entry).',
      'All matches, except the final, shall be played on a best-of-three-games basis. The final shall be played on a best-of-five-games basis.',
      'Each game shall be played to 11 points with a minimum lead of 2 points (in case of 10–10 score, play continues until a 2-point lead).',
      'Applicable International Table Tennis Federation (ITTF) rules govern all technical aspects.',
      'Players participating in the above-50 category must have completed 50 years of age on or before the commencement date of the Sports Meet.',
      'Only registered players shall be eligible to participate.'
    ],
    equipmentKit: [
      'ITTF-approved table tennis rackets (players must carry their own).',
      'Coloured State Chapter sports jerseys (contrasting with white ball) and non-marking indoor shoes.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Table Tennis Competitions Commence' },
      { day: 'Day 2 (9 Jan)', time: '2:00 – 6:00 PM', stage: 'Continued League, Preliminary & Qualifying Rounds' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Semi-Finals of Table Tennis' },
      { day: 'Day 3 (10 Jan)', time: '1:30 – 5:00 PM', stage: 'Finals & Remaining Championship Fixtures' }
    ]
  },

  'chess': {
    id: 'chess',
    name: 'Chess Championship',
    shortName: 'Chess',
    category: 'Category 3: Individual Games',
    badge: 'FIDE Laws of Chess',
    badgeColor: 'bg-purple-600',
    heroImage: sportChess,
    ballType: 'Standard Chess Sets & Digital Clocks',
    format: 'FIDE Laws of Chess Competition',
    squadSize: 'Maximum 3 Players per Regional Chapter',
    dates: '8th – 10th January 2027',
    venue: 'Designated Chess Hall, Lucknow',
    governingRules: 'Applicable FIDE Laws of Chess',
    matchDuration: 'Format, time control & pairing announced by Chess Organising Committee',
    bowlingQuota: 'Up to 3 Nominees per Regional Chapter',
    tagline: 'The battle of strategy and foresight conducted under applicable FIDE Laws of Chess.',
    overview: 'Each Regional Chapter may nominate up to 3 players. Competition format, time control, pairing system, and tie-break criteria are announced by the Chess Organising Committee before commencement.',
    ageComposition: [
      {
        category: 'Open Individual Category',
        count: 'Max 3 Players per RC',
        detail: 'Each Regional Chapter may nominate up to 3 verified ITPI member players.'
      }
    ],
    rules: [
      'Maximum participation: 3 players per Regional Chapter.',
      'The competition shall be conducted in accordance with the applicable FIDE Laws of Chess.',
      'The competition format, time control, pairing system and tie-break criteria shall be announced by the Chess Organising Committee before commencement.',
      'In the event of a draw, the prescribed tournament tie-break provisions shall apply.',
      'Decisions of the appointed Chief Arbiter shall be final in technical matters.'
    ],
    equipmentKit: [
      'Chess boards, pieces, and clocks provided by Host Chapter.',
      'Smart casuals or State Chapter attire.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 1:00 PM', stage: 'Opening Rounds of Chess' },
      { day: 'Day 1 (8 Jan)', time: '2:00 – 6:00 PM', stage: 'League & Preliminary Rounds' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Chess Matches Continue' },
      { day: 'Day 2 (9 Jan)', time: '2:00 – 6:00 PM', stage: 'Continued League & Qualifying Rounds' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Concluding Rounds of Chess' }
    ]
  },

  'carrom': {
    id: 'carrom',
    name: 'Carrom Championship',
    shortName: 'Carrom',
    category: 'Category 3: Individual Games',
    badge: 'Best of 3 Games',
    badgeColor: 'bg-emerald-600',
    heroImage: sportCarrom,
    ballType: 'Standard Tournament Carrom Boards',
    format: 'Best-of-Three Games Match Format',
    squadSize: 'Maximum 3 Players per Regional Chapter',
    dates: '8th – 10th January 2027',
    venue: 'Indoor Recreation Arena, Lucknow',
    governingRules: 'Standard Recognised Rules of Carrom',
    matchDuration: 'Best-of-three games (Winner of 2 games declared match winner)',
    bowlingQuota: 'Up to 3 Nominees per Regional Chapter',
    tagline: 'Precision strikes and board control across best-of-three championship matches.',
    overview: 'Each Regional Chapter may nominate up to 3 players. Conducted under standard recognised rules of Carrom, with matches decided on a best-of-three-games basis.',
    ageComposition: [
      {
        category: 'Open Carrom Category',
        count: 'Max 3 Players per RC',
        detail: 'Each Regional Chapter may nominate up to 3 verified ITPI member players.'
      }
    ],
    rules: [
      'Maximum participation: 3 players per Regional Chapter.',
      'The competition shall be conducted in accordance with the standard recognised rules of Carrom.',
      'Each match shall be decided on a best-of-three-games basis.',
      'The player winning two games shall be declared the winner of the match.',
      'Technical decisions relating to fouls, penalties, scoring and board conditions shall rest with the appointed Carrom Referee / Technical Committee.'
    ],
    equipmentKit: [
      'Tournament carrom boards, coins, strikers, and powder provided by host.',
      'Chapter team sportswear or comfortable attire.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '11:30 AM – 1:00 PM', stage: 'Opening Rounds of Carrom' },
      { day: 'Day 1 (8 Jan)', time: '2:00 – 6:00 PM', stage: 'League & Preliminary Rounds' },
      { day: 'Day 2 (9 Jan)', time: '8:00 AM – 1:00 PM', stage: 'Carrom Matches Continue' },
      { day: 'Day 2 (9 Jan)', time: '2:00 – 6:00 PM', stage: 'Continued League & Qualifying Rounds' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Semi-Finals of Carrom' },
      { day: 'Day 3 (10 Jan)', time: '1:30 – 5:00 PM', stage: 'Finals & Remaining Championship Fixtures' }
    ]
  },

  'golf': {
    id: 'golf',
    name: 'Golf Tournament',
    shortName: 'Golf',
    category: 'Informal Events',
    badge: 'Independent Event',
    badgeColor: 'bg-teal-700',
    heroImage: sportGolf,
    ballType: 'Regulation Golf Equipment',
    format: 'Individual Events (Men & Women) & Chapter Team Event',
    squadSize: 'Individual: No Entry Limit | Team Event: Min 4 Players per RC',
    dates: '9th – 10th January 2027',
    venue: 'Designated Golf Course, Lucknow',
    governingRules: 'Applicable Golf Rules & Golf Organising Committee Scoring',
    matchDuration: 'Day 2 Opening Round & Day 3 Championship Round',
    bowlingQuota: 'Separate Men & Women Individual + Min 4-Player RC Team Event',
    tagline: 'Independent individual and chapter team golf competitions on Day 2 and Day 3.',
    overview: 'Conducted in two formats: Individual Events (separate for men and women with no entry limit per RC) and Team Event (minimum 4 players per RC). Conducted independently and excluded from Overall Championship points.',
    ageComposition: [
      { category: 'A. Individual Events', count: 'No Entry Limit', detail: 'Separate individual competitions organised for men and women with no restriction on entries from any Regional Chapter.' },
      { category: 'B. Team Event', count: 'Min 4 Players per RC', detail: 'Each Regional Chapter must field a minimum of 4 players to qualify for participation in the team event.' }
    ],
    rules: [
      'A. Individual Events: Separate individual competitions shall be organised for men and women. There shall be no restriction on the number of entries from any Regional Chapter.',
      'B. Team Event: Each Regional Chapter must field a minimum of 4 players to qualify for participation in the team event.',
      'The composition and scoring methodology for the team event shall be announced by the Golf Organising Committee.',
      'Applicable golf rules and the prescribed scoring system shall govern the competition.',
      'The Golf events shall be conducted independently and shall not contribute towards the Overall Championship.'
    ],
    equipmentKit: [
      'Collared golf attire and golf shoes as per course regulations.',
      'Players carry their own golf clubs, balls, and gloves.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '6:30 – 7:30 AM', stage: 'Early Reporting for Golf Participants' },
      { day: 'Day 2 (9 Jan)', time: '7:30 AM onwards', stage: 'Opening Round at the Designated Golf Course' },
      { day: 'Day 3 (10 Jan)', time: '7:30 AM – 12:30 PM', stage: 'Championship Round of Golf' }
    ]
  },

  'tug-of-war': {
    id: 'tug-of-war',
    name: 'Tug of War Challenge',
    shortName: 'Tug of War',
    category: 'Informal Events',
    badge: 'Power & Camaraderie',
    badgeColor: 'bg-orange-600',
    heroImage: sportTugOfWar,
    ballType: 'Regulation Competition Rope',
    format: 'Informal Inter-Chapter Power Activity',
    squadSize: 'Participating State Contingent Teams',
    dates: '9th January 2027 (4:00 – 5:00 PM)',
    venue: 'Main Sports Complex Lawns, Lucknow',
    governingRules: 'Tournament Committee Informal Event Guidelines',
    matchDuration: 'Scheduled between afternoon fixtures (4:00 – 5:00 PM)',
    bowlingQuota: 'Open Delegation Team',
    tagline: 'Roaring cheers, collective strength, and exhilarating inter-chapter fellowship.',
    overview: 'On Day 2 afternoon (4:00–5:00 PM), participating chapters gather between fixtures for the high-energy Tug of War informal activity designed for camaraderie.',
    ageComposition: [
      {
        category: 'Open Delegation Squad',
        count: 'Chapter Team',
        detail: 'Open informal participation for planners and chapter delegates.'
      }
    ],
    rules: [
      'Informal games are meant as fillers and points will not be counted for the Championship trophy.',
      'Conducted on Day 2 (4:00 – 5:00 PM) for participants available between fixtures.',
      'Standard flat sports shoes recommended; cleats or spikes not permitted.',
      'All participants must follow directions issued by authorised officials.'
    ],
    equipmentKit: [
      'Chapter coloured jerseys and flat-soled sports shoes.',
      'Regulation rope provided by host chapter.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '4:00 – 5:00 PM', stage: 'Informal Activity: Tug of War (Between Fixtures)' }
    ]
  },

  'sudoku': {
    id: 'sudoku',
    name: 'Sudoku & Logic Challenge',
    shortName: 'Sudoku & Logic',
    category: 'Informal Events',
    badge: 'Analytical Speed Grid',
    badgeColor: 'bg-indigo-600',
    heroImage: sportSudoku,
    ballType: 'Printed Grid Challenge Sheets',
    format: 'Informal Analytical Speed Puzzle Contest',
    squadSize: 'Open to Participants Between Fixtures',
    dates: '9th January 2027 (4:00 – 5:00 PM)',
    venue: 'Venue Lounge / Hall, Lucknow',
    governingRules: 'Standard Sudoku Rules',
    matchDuration: 'Scheduled 4:00 – 5:00 PM on Day 2',
    bowlingQuota: 'Open Individual Participation',
    tagline: 'Testing numerical deduction, pattern recognition, and speed under time pressure.',
    overview: 'An informal Day 2 activity (4:00–5:00 PM) open to delegates available between scheduled tournament fixtures.',
    ageComposition: [
      {
        category: 'Open Participation',
        count: 'Open to All',
        detail: 'Open to registered delegates and accompanied participants available between fixtures.'
      }
    ],
    rules: [
      'Informal games are meant as fillers and points will not be counted for the Championship trophy.',
      'Standard Sudoku rules: each row, column, and 3x3 box must contain digits 1 through 9 exactly once.',
      'No digital calculators or mobile phone solvers permitted.'
    ],
    equipmentKit: [
      'Printed puzzle sheets and stationery provided by host.'
    ],
    scheduleHighlights: [
      { day: 'Day 2 (9 Jan)', time: '4:00 – 5:00 PM', stage: 'Informal Activity: Sudoku (Between Fixtures)' }
    ]
  },

  'marathon': {
    id: 'marathon',
    name: 'Heritage Marathon / Walk',
    shortName: 'Marathon',
    category: 'Informal Events',
    badge: 'Day 1 Morning Run',
    badgeColor: 'bg-rose-600',
    heroImage: sportMarathon,
    ballType: 'Bibs & Refreshments',
    format: 'Morning Run Following Mashal Run (Torch Relay)',
    squadSize: 'Open to All Participants',
    dates: '8th January 2027 (10:30 – 11:30 AM)',
    venue: 'Designated Route, Lucknow',
    governingRules: 'Informal Meet Event Guidelines',
    matchDuration: '10:30 – 11:30 AM (Followed by Refreshments)',
    bowlingQuota: 'Open Mass Participation',
    tagline: 'Morning fellowship run immediately following the Mashal Run (Torch Relay) on Day 1.',
    overview: 'Immediately following the Mashal Run (Torch Relay) and ceremonial lighting of the sports flame (10:00–10:20 AM), delegates join the Marathon on Day 1 morning followed by refreshments.',
    ageComposition: [
      { category: 'Open Participation', count: 'All Participants', detail: 'Open to all registered ITPI delegates across state contingents.' }
    ],
    rules: [
      'Scheduled on Day 1 (10:30 – 11:30 AM) immediately after the Mashal Run (Torch Relay), followed by refreshments.',
      'Informal event: points do not count toward the overall Championship team trophy.',
      'Participants must follow official route marshals and safety instructions.'
    ],
    equipmentKit: [
      'Comfortable running attire and running shoes.'
    ],
    scheduleHighlights: [
      { day: 'Day 1 (8 Jan)', time: '10:00 – 10:20 AM', stage: 'Mashal Run (Torch Relay) & Ceremonial Flame Lighting' },
      { day: 'Day 1 (8 Jan)', time: '10:30 – 11:30 AM', stage: 'Marathon, Followed by Refreshments' }
    ]
  }
};

export const TOURNAMENTS_LIST = Object.values(TOURNAMENTS_DATA);
