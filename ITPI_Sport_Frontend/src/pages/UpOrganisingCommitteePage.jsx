import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ChevronRight,
  Building2,
  Landmark,
  Trophy,
  Award,
} from 'lucide-react';
import heroBanner from '../assets/images/lucknow_landmarks_banner.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

// Images directly from ITPI Org commitee folder
import rajKumarUdayanImg from '../assets/ITPI Org commitee/Raj Kumar Udayan (Co-convener.jpg';
import sanjeevKashyapImg from '../assets/ITPI Org commitee/Sanjeev Kashyap.jpg';
import deveshManiTripathiImg from '../assets/ITPI Org commitee/Devesh Mani Tripathi.jpg';
import vaibhavImg from '../assets/ITPI Org commitee/Vaibhav Prateek Srivastava.jpg';
import anshuSinghImg from '../assets/ITPI Org commitee/Anshu Singh.jpg';
import sandeepNegiImg from '../assets/ITPI Org commitee/Sandeep Negi.webp';
import mayankSinghImg from '../assets/ITPI Org commitee/Mayank Singh.jpg';
import radhaKrishanImg from '../assets/ITPI Org commitee/Radha Krishan.jpg';
import hiteshKumarImg from '../assets/ITPI Org commitee/Hitesh Kumar.jpg';
import manojYadavImg from '../assets/ITPI Org commitee/Manoj Kumar Yadav.jpg';
import vijaySinghImg from '../assets/ITPI Org commitee/Vijay Singh.webp';
import varshaImg from '../assets/ITPI Org commitee/Varsha.jpg';
import alokVermaImg from '../assets/ITPI Org commitee/Alok Verma.jpg';
import vinayVishwakarmaImg from '../assets/ITPI Org commitee/Vinay Vishwakarma.jpg';
import ghanshyamYadavImg from '../assets/ITPI Org commitee/Ghanshyam Yadav.jpg';
import sumitWadheraImg from '../assets/ITPI Org commitee/Prof Sumit wadhera.jpg';
import arbabAhamadImg from '../assets/ITPI Org commitee/Arbab Ahamad.webp';
import rajarshiImg from '../assets/ITPI Org commitee/Rajarshi.jpg';
import rajeshPandeyImg from '../assets/ITPI Org commitee/Rajesh Pandey.jpg';

const LEADERSHIP_ROSTER = [
  {
    name: 'Dr. R. K. Udayan',
    role: 'CONVENOR',
    chapter: 'UP Regional Chapter',
    initials: 'RU',
    image: rajKumarUdayanImg,
  },
  {
    name: 'Sanjeev Kashyap',
    role: 'CO-CONVENOR',
    chapter: 'UP Regional Chapter',
    initials: 'SK',
    image: sanjeevKashyapImg,
  },
  {
    name: 'Devesh Mani Tripathi',
    role: 'CO-CONVENOR',
    chapter: 'UP Regional Chapter',
    initials: 'DT',
    image: deveshManiTripathiImg,
  },
];

const COMMITTEE_MEMBERS = [
  { name: 'Anshu Singh', initials: 'AS', image: anshuSinghImg },
  { name: 'Sandeep Negi', initials: 'SN', image: sandeepNegiImg, imageScale: 1.12, imagePosition: 'center' },
  { name: 'Hitesh Kumar', initials: 'HK', image: hiteshKumarImg },
  { name: 'Alok Verma', initials: 'AV', image: alokVermaImg },
  { name: 'Manoj Kumar Yadav', initials: 'MY', image: manojYadavImg },
  { name: 'Vijay Singh', initials: 'VS', image: vijaySinghImg },
  { name: 'Prof. Sumit Wadhera', initials: 'SW', image: sumitWadheraImg },
  { name: 'Varsha Singh', initials: 'VS', image: varshaImg, imageScale: 1.5 },
  { name: 'Rajesh Pandey', initials: 'RP', image: rajeshPandeyImg },
  { name: 'Vinay Vishwakarma', initials: 'VV', image: vinayVishwakarmaImg },
  { name: 'Radha Krishan', initials: 'RK', image: radhaKrishanImg, imageScale: 0.94, imageFit: 'contain' },
  { name: 'Mayank Singh', initials: 'MS', image: mayankSinghImg },
  { name: 'Vaibhav Prateek Srivastava', initials: 'VS', image: vaibhavImg },
  { name: 'Arbab Ahamad', initials: 'AA', image: arbabAhamadImg },
  { name: 'Ghanshyam', initials: 'G', image: ghanshyamYadavImg },
  { name: 'Rajarshi', initials: 'R', image: rajarshiImg },
];

function PortraitAvatar({
  name,
  image,
  initials,
  size = 'md',
  imageScale = 1,
  imagePosition = 'top',
  imageFit = 'cover',
}) {
  const sizeClass =
    size === 'lg'
      ? 'w-28 h-28 sm:w-32 sm:h-32'
      : 'w-24 h-24 sm:w-28 sm:h-28';

  if (image) {
    return (
      <div
        className={`${sizeClass} rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mx-auto shrink-0`}
      >
        <div className="w-full h-full overflow-hidden rounded-full bg-white">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className={`w-full h-full object-cover rounded-full transition-transform duration-300 ${
              imageScale === 1 ? 'group-hover:scale-105' : ''
            }`}
            style={{
              objectFit: imageFit,
              objectPosition: imagePosition,
              ...(imageScale === 1 ? {} : { transform: `scale(${imageScale})` }),
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full p-1 bg-gradient-to-tr from-[#08295E] to-blue-500 shadow-lg mx-auto flex items-center justify-center bg-white shrink-0`}
    >
      <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
        <span
          className={`${
            size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          } font-black text-[#08295E]`}
        >
          {initials}
        </span>
      </div>
    </div>
  );
}

export default function UpOrganisingCommitteePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-16 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={heroBanner}
            alt="Lucknow ITPI Sports Meet"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/95 via-[#081A3A]/85 to-[#081A3A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/70 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm flex-wrap">
            <Link to="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-blue-200">Team ITPI</span>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold truncate">
              Organising Committee UP Chapter
            </span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
              <Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>UP Regional Chapter &bull; Host Team 2027</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Organising Committee{' '}
              <span className="text-amber-400">UP Chapter</span>
            </h1>

            <p className="hidden sm:block text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              Convenor, Co-Convenors, and Organising Committee Members of the Institute of Town Planners, India — Uttar Pradesh Regional Chapter hosting Lucknow 2027.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          COMMITTEE DIRECTORY BOARD (MATCHING NATIONAL COMMITTEE STYLE)
      ======================================================== */}
      <section className="py-6 sm:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FCFBF7] rounded-xl border-2 border-slate-300/80 shadow-2xl p-6 sm:p-10 lg:p-12 space-y-8">
            {/* Top Crimson Pill Header */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2.5 bg-[#A00B18] text-white px-6 sm:px-10 py-3 rounded-lg font-black uppercase tracking-wider text-sm sm:text-xl shadow-md border border-red-700">
                <Award className="w-5 h-5 text-amber-300 shrink-0 hidden sm:block" />
                <span>ITPI Organising Committee UP Regional Chapter</span>
              </div>
            </div>

            {/* Tier 1: Convenor & Co-Convenors (3 centered items matching brochure Page 26) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-10 max-w-4xl mx-auto pt-2">
              {LEADERSHIP_ROSTER.map((person, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col items-center text-center space-y-2.5 sm:px-4"
                >
                  <PortraitAvatar
                    name={person.name}
                    image={person.image}
                    initials={person.initials}
                    size="lg"
                  />
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-black text-[#08295E] tracking-tight leading-snug">
                      {person.name}
                    </h3>
                    <div className="inline-block bg-[#A00B18] text-white px-4 py-0.5 rounded-md text-[11px] font-black uppercase tracking-widest shadow-xs">
                      {person.role}
                    </div>
                    <p className="text-xs font-semibold text-slate-600 pt-0.5">
                      {person.chapter}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Horizontal Divider + MEMBERS Pill */}
            <div className="relative flex items-center justify-center my-4">
              <div
                className="w-full h-[1.5px] bg-slate-300"
                aria-hidden="true"
              />
              <span className="absolute z-10 inline-flex items-center gap-2 bg-[#08295E] text-white px-7 py-1.5 rounded-md text-xs sm:text-sm font-black uppercase tracking-widest shadow-sm">
                <Users className="w-3.5 h-3.5 text-amber-300" />
                <span>Members</span>
              </span>
            </div>

            {/* Tier 2: Members 4-Column Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7 pt-2">
              {COMMITTEE_MEMBERS.map((member, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col items-center text-center space-y-2.5 p-3 sm:p-4 rounded-xl bg-white/80 border border-slate-200/70 hover:bg-white hover:border-red-200 hover:shadow-md transition-all"
                >
                  <PortraitAvatar
                    name={member.name}
                    image={member.image}
                    initials={member.initials}
                    size="md"
                    imageScale={member.imageScale}
                    imagePosition={member.imagePosition}
                    imageFit={member.imageFit}
                  />
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-sm font-black text-[#A00B18] tracking-tight leading-snug">
                      {member.name}
                    </h4>
                    <p className="text-[11px] font-bold text-slate-700">
                      UP Regional Chapter
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Companion Team ITPI Navigation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 sm:mt-8">
            <Link
              to="/team-itpi/national-office-bearers"
              className="flex items-center justify-between p-4 sm:p-5 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-md transition-all group"
            >
              <div>
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Apex Leadership
                </div>
                <div className="text-sm sm:text-base font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors">
                  National Office Bearers &rarr;
                </div>
              </div>
              <Landmark className="w-5 h-5 sm:w-6 sm:h-6 text-[#0F3D8C] shrink-0" />
            </Link>

            <Link
              to="/team-itpi/national-sports-committee"
              className="flex items-center justify-between p-4 sm:p-5 bg-white rounded-lg border border-slate-200 hover:border-[#DC2626] hover:shadow-md transition-all group"
            >
              <div>
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  National Board
                </div>
                <div className="text-sm sm:text-base font-black text-slate-900 group-hover:text-[#DC2626] transition-colors">
                  National Sports Committee &rarr;
                </div>
              </div>
              <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-[#DC2626] shrink-0" />
            </Link>

            <Link
              to="/team-itpi/organising-committee-uprc"
              className="flex items-center justify-between p-4 sm:p-5 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-md transition-all group"
            >
              <div>
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Working Cells
                </div>
                <div className="text-sm sm:text-base font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors">
                  UPRC Working Committees &rarr;
                </div>
              </div>
              <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0F3D8C] shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <HeritageCtaSection />
    </div>
  );
}
