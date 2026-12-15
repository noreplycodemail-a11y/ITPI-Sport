import React, { useState, useEffect, useRef } from 'react';
import {
  ClipboardList,
  UserCheck,
  Users,
  Printer,
  CheckCircle2,
  RotateCcw,
  Upload,
  X,
  AlertCircle,
  ShieldCheck,
  Send,
  FileCheck2,
  ChevronDown
} from 'lucide-react';
import { CONTINGENTS_LIST } from '../../data/eventData';
import { TOURNAMENTS_LIST } from '../../data/tournamentsData';
import itpiLogo from '../../assets/images/logo.webp';

/**
 * Official Sport Roster Configurations matching the 2nd ITPI National Sports Meet 2027 Brochure Forms
 */
const SPORT_ROSTER_CONFIGS = {
  'cricket-men': {
    title: 'Cricket Men',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: 'Mandatory: 15 Players per Chapter (Minimum 1 Above 50 yrs, 4 Above 40 yrs, 6 Below 40 yrs in Playing XI).',
    groups: [
      {
        label: 'Above 50 Age Category',
        bannerBg: 'bg-amber-100/90 text-[#08295E]',
        badgeBg: 'bg-amber-50/90',
        slots: ['01', '02'],
      },
      {
        label: 'Above 40 Age Category',
        bannerBg: 'bg-sky-100/90 text-[#08295E]',
        badgeBg: 'bg-sky-50/90',
        slots: ['03', '04', '05', '06'],
      },
      {
        label: 'Below 40 Age Category',
        bannerBg: 'bg-amber-100/90 text-[#08295E]',
        badgeBg: 'bg-amber-50/90',
        slots: ['07', '08', '09', '10', '11', '12', '13', '14', '15'],
      },
    ],
  },
  'cricket-women': {
    title: 'Cricket Women',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#DC2626]',
    hasAgeColumn: false,
    hasTeamForm: true,
    note: 'Total 12 Members per Team (11 Playing Players); 2–3 Regional Chapters can combine to form one team.',
    groups: [
      {
        label: null,
        bannerBg: '',
        badgeBg: 'bg-rose-100/80',
        slots: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'],
      },
    ],
  },
  'badminton': {
    title: 'Badminton',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: 'Maximum 8 Players per Regional Chapter (Up to 4 Male & 4 Female Players across all 7 events).',
    groups: [
      {
        label: 'Men Contingent (Up to 4 Male Players)',
        bannerBg: 'bg-sky-100/90 text-[#08295E]',
        badgeBg: 'bg-sky-50/90',
        slots: ['01', '02', '03', '04'],
      },
      {
        label: 'Women Contingent (Up to 4 Female Players)',
        bannerBg: 'bg-rose-100/90 text-[#08295E]',
        badgeBg: 'bg-rose-50/90',
        slots: ['05', '06', '07', '08'],
      },
    ],
  },
  'table-tennis': {
    title: 'Table Tennis',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: 'Maximum 8 Players per Regional Chapter (Up to 4 Male & 4 Female Players across all 7 events).',
    groups: [
      {
        label: 'Men Contingent (Up to 4 Male Players)',
        bannerBg: 'bg-sky-100/90 text-[#08295E]',
        badgeBg: 'bg-sky-50/90',
        slots: ['01', '02', '03', '04'],
      },
      {
        label: 'Women Contingent (Up to 4 Female Players)',
        bannerBg: 'bg-rose-100/90 text-[#08295E]',
        badgeBg: 'bg-rose-50/90',
        slots: ['05', '06', '07', '08'],
      },
    ],
  },
  'carrom': {
    title: 'Carom',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: 'Maximum 3 Players per Regional Chapter.',
    groups: [
      {
        label: 'Carom Squad (Up to 3 Players)',
        bannerBg: 'bg-amber-100/90 text-[#08295E]',
        badgeBg: 'bg-amber-50/90',
        slots: ['01', '02', '03'],
      },
    ],
  },
  'chess': {
    title: 'Chess',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: 'Maximum 3 Players per Regional Chapter under FIDE Laws of Chess.',
    groups: [
      {
        label: 'Chess Squad (Up to 3 Players)',
        bannerBg: 'bg-amber-100/90 text-[#08295E]',
        badgeBg: 'bg-amber-50/90',
        slots: ['01', '02', '03'],
      },
    ],
  },
  'golf': {
    title: 'Golf',
    headerBg: 'bg-[#0F5132]',
    accentColor: 'text-[#0F5132]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: 'Individual Events (Men & Women — No entry limit) & Team Event (Min 4 Players per RC). Independent event.',
    groups: [
      {
        label: 'Individual & Team Entries (Min 4 Players required for Team Event)',
        bannerBg: 'bg-lime-100/90 text-[#0F5132]',
        badgeBg: 'bg-lime-50/90',
        slots: ['01', '02', '03', '04', '05', '06', '07', '08'],
      },
    ],
  },
  'tug-of-war': {
    title: 'Tug of War',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: true,
    note: '8 Active Pullers + 2 Reserves per State Chapter (Informal Inter-Chapter Event).',
    groups: [
      {
        label: 'Active Pulling Squad (01–08) & Reserves (09–10)',
        bannerBg: 'bg-orange-100/90 text-[#08295E]',
        badgeBg: 'bg-orange-50/90',
        slots: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'],
      },
    ],
  },
  'sudoku': {
    title: 'Sudoku & Logic',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: false,
    note: 'Individual Analytical Event — Submit your Individual Player Form below.',
    groups: [],
  },
  'marathon': {
    title: '5K Heritage Marathon / Walk',
    headerBg: 'bg-[#08295E]',
    accentColor: 'text-[#08295E]',
    hasAgeColumn: true,
    hasTeamForm: false,
    note: 'Open Individual Participation — Submit your Individual Player Form below.',
    groups: [],
  },
};

function createEmptyRosterState(config) {
  const rows = {};
  if (!config || !config.groups) return rows;
  config.groups.forEach((group) => {
    group.slots.forEach((sl) => {
      rows[sl] = { name: '', membershipNo: '', city: '', age: '' };
    });
  });
  return rows;
}

export default function SportRegistrationForms({ sport }) {
  const config = SPORT_ROSTER_CONFIGS[sport.id] || SPORT_ROSTER_CONFIGS['cricket-men'];
  const [activeTab, setActiveTab] = useState(config.hasTeamForm ? 'team' : 'player');

  // Team Form State
  const [teamChapter, setTeamChapter] = useState('Uttar Pradesh Regional Chapter (Host)');
  const [captainName, setCaptainName] = useState('');
  const [coordinatorMobile, setCoordinatorMobile] = useState('');
  const [rosterRows, setRosterRows] = useState(() => createEmptyRosterState(config));
  const [teamError, setTeamError] = useState('');
  const [teamSuccessRef, setTeamSuccessRef] = useState('');

  // Individual Player Form State (Matches Official "Player Form" Brochure Sheet)
  const [playerForm, setPlayerForm] = useState({
    chapter: 'Uttar Pradesh Regional Chapter (Host)',
    sportName: sport.shortName,
    name: '',
    membershipNo: '',
    dob: '',
    aadharNo: '',
    mailingAddress: '',
    mobileNo: '',
    emailId: '',
    playerSignature: '',
    chairmanName: '',
    photoPreview: '',
  });
  const [playerErrors, setPlayerErrors] = useState({});
  const [playerSuccessRef, setPlayerSuccessRef] = useState('');
  const fileInputRef = useRef(null);

  // Reset cleanly when user switches between sports
  useEffect(() => {
    const nextConfig = SPORT_ROSTER_CONFIGS[sport.id] || SPORT_ROSTER_CONFIGS['cricket-men'];
    setActiveTab(nextConfig.hasTeamForm ? 'team' : 'player');
    setRosterRows(createEmptyRosterState(nextConfig));
    setTeamError('');
    setTeamSuccessRef('');
    setPlayerForm((prev) => ({
      ...prev,
      sportName: sport.shortName,
    }));
    setPlayerErrors({});
    setPlayerSuccessRef('');
  }, [sport.id, sport.shortName]);

  // Handle Team Table Row Input
  const handleRosterCellChange = (slot, field, value) => {
    setRosterRows((prev) => ({
      ...prev,
      [slot]: {
        ...prev[slot],
        [field]: value,
      },
    }));
    if (teamError) setTeamError('');
  };

  // Handle Photo Upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setPlayerErrors((prev) => ({ ...prev, photo: 'Photograph must be smaller than 2 MB.' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPlayerForm((prev) => ({ ...prev, photoPreview: reader.result }));
      setPlayerErrors((prev) => ({ ...prev, photo: '' }));
    };
    reader.readAsDataURL(file);
  };

  // Submit Team Roster Form
  const handleTeamSubmit = (e) => {
    e.preventDefault();
    const filledSlots = Object.entries(rosterRows).filter(
      ([, row]) => row.name.trim() || row.membershipNo.trim() || row.city.trim()
    );

    if (filledSlots.length === 0) {
      setTeamError(`Please fill at least 1 planner entry in the ${config.title} table before submitting.`);
      return;
    }

    const incompleteSlot = filledSlots.find(([, row]) => !row.name.trim());
    if (incompleteSlot) {
      setTeamError(`Sl. No. ${incompleteSlot[0]} is missing "Name of the Planner". Please complete or clear it.`);
      return;
    }

    if (coordinatorMobile.trim() && !/^[6-9]\d{9}$/.test(coordinatorMobile.replace(/\D/g, '').slice(-10))) {
      setTeamError('Please enter a valid 10-digit Captain / Coordinator mobile number.');
      return;
    }

    const ref = `ITPI-${sport.id.toUpperCase().slice(0, 4)}-${Math.floor(100000 + Math.random() * 900000)}`;
    setTeamError('');
    setTeamSuccessRef(ref);
    document.getElementById('sport-nomination-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Validate & Submit Player Form
  const handlePlayerSubmit = (e) => {
    e.preventDefault();
    const errs = {};

    if (!playerForm.name.trim() || playerForm.name.trim().length < 3) {
      errs.name = 'Full name (as on ITPI Certificate) is required.';
    }
    if (!playerForm.membershipNo.trim()) {
      errs.membershipNo = 'ITPI Membership No. is required.';
    }
    if (!playerForm.dob) {
      errs.dob = 'Date of Birth is required.';
    }
    const aadharClean = playerForm.aadharNo.replace(/\s+/g, '');
    if (!aadharClean || !/^\d{12}$/.test(aadharClean)) {
      errs.aadharNo = 'Please enter a valid 12-digit Aadhar number.';
    }
    if (!playerForm.mailingAddress.trim()) {
      errs.mailingAddress = 'Mailing address is required.';
    }
    const mobileClean = playerForm.mobileNo.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(mobileClean)) {
      errs.mobileNo = 'Valid 10-digit mobile number is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(playerForm.emailId.trim())) {
      errs.emailId = 'Valid Email Id is required.';
    }

    setPlayerErrors(errs);
    if (Object.keys(errs).length > 0) {
      document.getElementById('sport-nomination-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const ref = `ITPI-PLR-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlayerSuccessRef(ref);
    document.getElementById('sport-nomination-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Printable Brochure-Matched Sheet Generator
  const handlePrintForm = (type) => {
    const printWin = window.open('', '_blank', 'width=900,height=950');
    if (!printWin) return;

    const esc = (str) =>
      String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const headerHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #08295E;padding-bottom:12px;margin-bottom:18px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${itpiLogo}" style="width:58px;height:58px;object-fit:contain;" />
          <div>
            <div style="font-weight:900;font-size:13px;color:#08295E;letter-spacing:0.5px;">INSTITUTE OF TOWN PLANNERS, INDIA</div>
            <div style="font-weight:700;font-size:11px;color:#475569;">UTTAR PRADESH REGIONAL CHAPTER</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;font-weight:800;color:#DC2626;letter-spacing:1px;">SECOND ITPI NATIONAL</div>
          <div style="font-size:16px;font-weight:900;color:#08295E;">SPORTS MEET 2027</div>
          <div style="font-size:11px;font-weight:700;color:#334155;">8th – 10th January 2027 | LUCKNOW</div>
        </div>
      </div>
    `;

    let bodyHtml = '';

    if (type === 'team') {
      const tableRowsHtml = config.groups
        .map((group) => {
          return group.slots
            .map((sl) => {
              const r = rosterRows[sl] || {};
              return `
                <tr>
                  <td style="text-align:center;font-weight:800;background:#f8fafc;border:1px solid #1e3a8a;padding:6px;">${sl}</td>
                  <td style="border:1px solid #1e3a8a;padding:6px 8px;">${esc(r.name)}</td>
                  <td style="border:1px solid #1e3a8a;padding:6px 8px;">${esc(r.membershipNo)}</td>
                  <td style="border:1px solid #1e3a8a;padding:6px 8px;">${esc(r.city)}</td>
                  ${config.hasAgeColumn ? `<td style="text-align:center;border:1px solid #1e3a8a;padding:6px;">${esc(r.age)}</td>` : ''}
                </tr>
              `;
            })
            .join('');
        })
        .join('');

      bodyHtml = `
        <div style="background:#08295E;color:#fff;text-align:center;padding:8px 16px;font-size:20px;font-weight:900;border-radius:8px;margin-bottom:14px;">
          ${esc(config.title)} — Chapter Team Nomination Form
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-size:13px;">
          <div><strong>Chapter:</strong> ${esc(teamChapter)}</div>
          <div><strong>Captain / Coordinator:</strong> ${esc(captainName || '____________________')}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead>
            <tr style="background:${sport.id === 'golf' ? '#0F5132' : '#08295E'};color:#fff;">
              <th style="border:1px solid #1e3a8a;padding:8px;width:55px;">Sl. No.</th>
              <th style="border:1px solid #1e3a8a;padding:8px;text-align:left;">Name of the Planner</th>
              <th style="border:1px solid #1e3a8a;padding:8px;width:130px;">Membership No.</th>
              <th style="border:1px solid #1e3a8a;padding:8px;width:120px;">City</th>
              ${config.hasAgeColumn ? '<th style="border:1px solid #1e3a8a;padding:8px;width:60px;">Age</th>' : ''}
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>
        <div style="display:flex;justify-content:space-between;margin-top:48px;font-size:12px;font-weight:700;color:#08295E;">
          <div style="text-align:center;width:210px;border-top:1.5px solid #08295E;padding-top:6px;">Signature of Captain</div>
          <div style="text-align:center;width:260px;border-top:1.5px solid #08295E;padding-top:6px;">Signature of the Chapter Chairman with seal</div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div style="background:#08295E;color:#fff;text-align:center;padding:8px 16px;font-size:20px;font-weight:900;border-radius:8px;margin-bottom:20px;">
          Player Form
        </div>
        <div style="display:flex;justify-content:space-between;gap:24px;margin-bottom:18px;">
          <div style="flex:1;font-size:13px;line-height:2.2;">
            <div><strong>Chapter:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:260px;">${esc(playerForm.chapter)}</span></div>
            <div><strong>Sport:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:275px;">${esc(playerForm.sportName)}</span></div>
          </div>
          <div style="width:120px;height:145px;border:1.5px solid #334155;display:flex;align-items:center;justify-content:center;font-size:11px;color:#64748b;overflow:hidden;">
            ${playerForm.photoPreview ? `<img src="${playerForm.photoPreview}" style="width:100%;height:100%;object-fit:cover;" />` : 'Photograph'}
          </div>
        </div>
        <div style="font-size:13px;line-height:2.4;">
          <div><strong>Name (As on ITPI Certificate):</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:420px;">${esc(playerForm.name)}</span></div>
          <div><strong>ITPI Membership No.:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:460px;">${esc(playerForm.membershipNo)}</span></div>
          <div style="display:flex;justify-content:space-between;gap:20px;">
            <div><strong>Date of Birth:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:180px;">${esc(playerForm.dob)}</span></div>
            <div><strong>Aadhar No.:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:200px;">${esc(playerForm.aadharNo)}</span></div>
          </div>
          <div><strong>Mailing Address:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:500px;">${esc(playerForm.mailingAddress)}</span></div>
          <div><strong>Mobile No.:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:520px;">${esc(playerForm.mobileNo)}</span></div>
          <div><strong>Email Id:</strong> <span style="border-bottom:1px solid #334155;display:inline-block;min-width:540px;">${esc(playerForm.emailId)}</span></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:64px;font-size:12px;font-weight:700;color:#08295E;">
          <div style="text-align:center;width:220px;border-top:1.5px solid #08295E;padding-top:6px;">
            ${playerForm.playerSignature ? `<div style="margin-bottom:4px;font-style:italic;color:#0f172a;">${esc(playerForm.playerSignature)}</div>` : ''}
            Signature of Player
          </div>
          <div style="text-align:center;width:270px;border-top:1.5px solid #08295E;padding-top:6px;">
            ${playerForm.chairmanName ? `<div style="margin-bottom:4px;color:#0f172a;">${esc(playerForm.chairmanName)}</div>` : ''}
            Signature of the Chapter Chairman with seal
          </div>
        </div>
      `;
    }

    printWin.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${esc(config.title)} — ITPI Sports Meet 2027 Form</title>
          <style>
            @page { size: A4; margin: 14mm; }
            body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; color: #0f172a; margin: 0; padding: 12px; }
          </style>
        </head>
        <body>
          ${headerHtml}
          ${bodyHtml}
          <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); }</script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  return (
    <section
      id="sport-nomination-form"
      className="bg-white rounded-md sm:rounded-lg border border-slate-300 shadow-lg overflow-hidden scroll-mt-24"
    >
      {/* Top Official Banner Bar */}
      <div className={`${config.headerBg} text-white px-3.5 py-3 sm:px-8 sm:py-5 border-b-4 border-[#DC2626]`}>
        <div className="flex flex-row items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white p-1 sm:p-1.5 shrink-0 shadow-sm flex items-center justify-center">
              <img src={itpiLogo} alt="ITPI Seal" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-amber-300">
                <ClipboardList className="w-3.5 h-3.5" />
                <span>Official Brochure Proforma &bull; 2027</span>
              </div>
              <h2 className="text-sm sm:text-2xl font-black text-white tracking-tight leading-snug truncate">
                {config.title} &mdash; Form
              </h2>
            </div>
          </div>

          {/* Print Action (Appears only after submitting the active form) */}
          {((activeTab === 'team' && teamSuccessRef) || (activeTab === 'player' && playerSuccessRef)) && (
            <button
              type="button"
              onClick={() => handlePrintForm(activeTab)}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-md sm:rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-400/50 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer shrink-0 shadow-md"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="sm:hidden">Save PDF</span>
              <span className="hidden sm:inline">Print / Save as PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* Form Mode Switcher Bar */}
      <div className="bg-slate-100/90 px-3 py-2.5 sm:px-8 sm:py-3 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className={`grid ${config.hasTeamForm ? 'grid-cols-2' : 'grid-cols-1'} sm:flex items-center gap-2 w-full sm:w-auto`}>
          {config.hasTeamForm && (
            <button
              type="button"
              onClick={() => setActiveTab('team')}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-md sm:rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'team'
                  ? 'bg-[#081A3A] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">Team Roster</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveTab('player')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-md sm:rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'player'
                ? 'bg-[#DC2626] text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Player Form</span>
          </button>
        </div>

        <span className="hidden sm:flex text-[11px] font-semibold text-slate-600 items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>{config.note}</span>
        </span>
      </div>

      {/* ========================================================
          TAB 1: SPORT-SPECIFIC TEAM ROSTER FORM (FROM BROCHURE)
      ======================================================== */}
      {activeTab === 'team' && config.hasTeamForm && (
        <form onSubmit={handleTeamSubmit} className="p-3 sm:p-8 space-y-4 sm:space-y-6">
          
          {teamSuccessRef && (
            <div className="p-3.5 sm:p-5 rounded-lg sm:rounded-xl bg-emerald-50 border border-emerald-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-emerald-900 text-xs sm:text-base">
                    {config.title} Roster Recorded Successfully!
                  </h4>
                  <p className="text-[11px] sm:text-xs text-emerald-800 mt-0.5">
                    Ref ID: <strong className="font-mono">{teamSuccessRef}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handlePrintForm('team')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-md sm:rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shrink-0 cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          )}

          {teamError && (
            <div className="p-3 rounded-md sm:rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-bold text-[#DC2626]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{teamError}</span>
            </div>
          )}

          {/* Chapter & Coordinator Header Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4 bg-slate-50 p-3 sm:p-4 rounded-md sm:rounded-xl border border-slate-200">
            <div>
              <label className="block text-[10px] sm:text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                Chapter *
              </label>
              <div className="relative">
                <select
                  value={teamChapter}
                  onChange={(e) => setTeamChapter(e.target.value)}
                  className="w-full appearance-none pl-2.5 pr-9 py-2 rounded-md sm:rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-900 truncate cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F3D8C]"
                >
                  {CONTINGENTS_LIST.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5 md:col-span-2 md:grid-cols-subgrid">
              <div>
                <label className="block text-[10px] sm:text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                  Captain Name
                </label>
                <input
                  type="text"
                  placeholder="Captain Name"
                  value={captainName}
                  onChange={(e) => setCaptainName(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-md sm:rounded-lg bg-white border border-slate-300 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C]"
                />
              </div>

              <div>
                <label className="block text-[10px] sm:text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile No.
                </label>
                <input
                  type="tel"
                  placeholder="10-digit Mobile"
                  value={coordinatorMobile}
                  onChange={(e) => setCoordinatorMobile(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-md sm:rounded-lg bg-white border border-slate-300 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C]"
                />
              </div>
            </div>
          </div>

          {/* Brochure Roster Table (Minimal Rounded Borders) */}
          <div className="overflow-x-auto rounded-[4px] border border-[#08295E] shadow-xs">
            <table className="w-full border-collapse min-w-[560px] sm:min-w-[680px]">
              <thead>
                <tr className={`${config.headerBg} text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wider`}>
                  <th className="py-2 px-2 sm:py-3 sm:px-3 border-r border-white/20 w-12 sm:w-16 text-center">Sl.</th>
                  <th className="py-2 px-2.5 sm:py-3 sm:px-4 border-r border-white/20 text-left">Name of the Planner</th>
                  <th className="py-2 px-2.5 sm:py-3 sm:px-4 border-r border-white/20 w-32 sm:w-44 text-left">Membership No.</th>
                  <th className="py-2 px-2.5 sm:py-3 sm:px-4 border-r border-white/20 w-28 sm:w-40 text-left">City</th>
                  {config.hasAgeColumn && (
                    <th className="py-2 px-2 sm:py-3 sm:px-3 w-16 sm:w-24 text-center">Age</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-900/20 text-xs">
                {config.groups.map((group, gIdx) => (
                  <React.Fragment key={gIdx}>
                    {group.slots.map((sl) => {
                      const row = rosterRows[sl] || { name: '', membershipNo: '', city: '', age: '' };
                      return (
                        <tr key={sl} className="hover:bg-blue-50/40 transition-colors">
                          <td className={`py-1.5 px-2 sm:py-2 sm:px-3 text-center font-black text-[#08295E] border-r border-blue-900/20 ${group.badgeBg}`}>
                            {sl}
                          </td>
                          <td className="p-1 sm:p-1.5 border-r border-blue-900/20">
                            <input
                              type="text"
                              placeholder="Planner full name"
                              value={row.name}
                              onChange={(e) => handleRosterCellChange(sl, 'name', e.target.value)}
                              className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-[3px] bg-white border border-transparent hover:border-slate-300 focus:border-[#0F3D8C] focus:outline-none text-xs font-semibold text-slate-900 placeholder-slate-300"
                            />
                          </td>
                          <td className="p-1 sm:p-1.5 border-r border-blue-900/20">
                            <input
                              type="text"
                              placeholder="AITP / FITP No."
                              value={row.membershipNo}
                              onChange={(e) => handleRosterCellChange(sl, 'membershipNo', e.target.value)}
                              className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-[3px] bg-white border border-transparent hover:border-slate-300 focus:border-[#0F3D8C] focus:outline-none text-xs font-medium text-slate-800 placeholder-slate-300"
                            />
                          </td>
                          <td className={`p-1 sm:p-1.5 ${config.hasAgeColumn ? 'border-r border-blue-900/20' : ''}`}>
                            <input
                              type="text"
                              placeholder="City"
                              value={row.city}
                              onChange={(e) => handleRosterCellChange(sl, 'city', e.target.value)}
                              className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-[3px] bg-white border border-transparent hover:border-slate-300 focus:border-[#0F3D8C] focus:outline-none text-xs font-medium text-slate-800 placeholder-slate-300"
                            />
                          </td>
                          {config.hasAgeColumn && (
                            <td className="p-1 sm:p-1.5">
                              <input
                                type="number"
                                min="18"
                                max="99"
                                placeholder="Age"
                                value={row.age}
                                onChange={(e) => handleRosterCellChange(sl, 'age', e.target.value)}
                                className="w-full px-1.5 py-1 sm:px-2 sm:py-1.5 rounded-[3px] bg-white border border-transparent hover:border-slate-300 focus:border-[#0F3D8C] focus:outline-none text-xs font-bold text-center text-slate-900 placeholder-slate-300"
                              />
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          {/* Official Signature Preview & Actions */}
          <div className="pt-3 sm:pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* <div className="hidden sm:flex items-center gap-6 text-[11px] font-bold text-slate-500">
              <span>Signature of Captain</span>
              <span>&bull;</span>
              <span>Signature of the Chapter Chairman with seal</span>
            </div> */}

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  setRosterRows(createEmptyRosterState(config));
                  setTeamError('');
                  setTeamSuccessRef('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer transition shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>

              {teamSuccessRef && (
                <button
                  type="button"
                  onClick={() => handlePrintForm('team')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold uppercase tracking-wider shadow-md cursor-pointer transition-all"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Print / Save as PDF</span>
                </button>
              )}

              <button
                type="submit"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-md sm:rounded-lg bg-gradient-to-r from-[#081A3A] to-[#0F3D8C] hover:from-[#DC2626] hover:to-[#B70D2B] text-white text-xs font-black uppercase tracking-wider shadow-md cursor-pointer transition-all"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">Submit Roster</span>
                <span className="hidden sm:inline">Submit {config.title} Roster</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* ========================================================
          TAB 2: INDIVIDUAL PLAYER FORM (MATCHES BROCHURE PAGE 24)
      ======================================================== */}
      {activeTab === 'player' && (
        <form onSubmit={handlePlayerSubmit} noValidate className="p-3.5 sm:p-8 space-y-4 sm:space-y-6">
          
          {Object.keys(playerErrors).length > 0 && (
            <div className="p-3 rounded-md sm:rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-bold text-[#DC2626]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Please fix the highlighted fields below before submitting.</span>
            </div>
          )}

          {playerSuccessRef && (
            <div className="p-3.5 sm:p-5 rounded-lg sm:rounded-xl bg-emerald-50 border border-emerald-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <FileCheck2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-emerald-900 text-xs sm:text-base">
                    Individual Player Form Submitted Successfully!
                  </h4>
                  <p className="text-[11px] sm:text-xs text-emerald-800 mt-0.5">
                    Ref ID: <strong className="font-mono">{playerSuccessRef}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handlePrintForm('player')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-md sm:rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shrink-0 cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          )}

          {/* Top Section: Chapter/Sport + Passport Photograph Box */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
            
            {/* Left 9 Cols: Chapter, Sport, Name, Membership */}
            <div className="md:col-span-9 space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                    Chapter *
                  </label>
                  <div className="relative">
                    <select
                      value={playerForm.chapter}
                      onChange={(e) => setPlayerForm((p) => ({ ...p, chapter: e.target.value }))}
                      className="w-full appearance-none pl-3 pr-9 py-2 sm:pl-3.5 sm:pr-9 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-slate-900 truncate cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white"
                    >
                      {CONTINGENTS_LIST.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                    Sport *
                  </label>
                  <div className="relative">
                    <select
                      value={playerForm.sportName}
                      onChange={(e) => setPlayerForm((p) => ({ ...p, sportName: e.target.value }))}
                      className="w-full appearance-none pl-3 pr-9 py-2 sm:pl-3.5 sm:pr-9 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-slate-900 truncate cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white"
                    >
                      {TOURNAMENTS_LIST.map((t) => (
                        <option key={t.id} value={t.shortName}>
                          {t.shortName}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                  Name (As on ITPI Certificate) *
                </label>
                <input
                  type="text"
                  placeholder="Enter full name as on ITPI certificate"
                  value={playerForm.name}
                  onChange={(e) => {
                    setPlayerForm((p) => ({ ...p, name: e.target.value }));
                    if (playerErrors.name) setPlayerErrors((err) => ({ ...err, name: '' }));
                  }}
                  className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                    playerErrors.name ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {playerErrors.name && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                  ITPI Membership No. *
                </label>
                <input
                  type="text"
                  placeholder="AITP / FITP Registration Number"
                  value={playerForm.membershipNo}
                  onChange={(e) => {
                    setPlayerForm((p) => ({ ...p, membershipNo: e.target.value }));
                    if (playerErrors.membershipNo) setPlayerErrors((err) => ({ ...err, membershipNo: '' }));
                  }}
                  className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                    playerErrors.membershipNo ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {playerErrors.membershipNo && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.membershipNo}</p>}
              </div>
            </div>

            {/* Right 3 Cols: Photograph Box */}
            <div className="md:col-span-3 flex flex-col items-center">
              <label className="block text-xs font-extrabold text-[#08295E] mb-1.5 text-center w-full">
                Photograph
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative w-28 h-36 sm:w-36 sm:h-44 rounded-lg sm:rounded-xl border-2 border-dashed border-slate-400 bg-slate-50 hover:bg-blue-50/50 hover:border-[#0F3D8C] transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden group shadow-inner"
              >
                {playerForm.photoPreview ? (
                  <>
                    <img
                      src={playerForm.photoPreview}
                      alt="Player Passport Preview"
                      className="w-full h-full object-cover object-top"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlayerForm((p) => ({ ...p, photoPreview: '' }));
                      }}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-red-600 text-white shadow-md hover:bg-red-700"
                      title="Remove photo"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <div className="text-center p-2.5 space-y-1.5">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-500 group-hover:text-[#0F3D8C]">
                      <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="block text-[10px] sm:text-[11px] font-bold text-slate-600">Upload Photo</span>
                    <span className="hidden sm:block text-[10px] text-slate-400">JPG/PNG (Max 2MB)</span>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
              {playerErrors.photo && <p className="text-[10px] font-bold text-[#DC2626] mt-1">{playerErrors.photo}</p>}
            </div>

          </div>

          {/* DOB & Aadhar Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                Date of Birth *
              </label>
              <input
                type="date"
                value={playerForm.dob}
                onChange={(e) => {
                  setPlayerForm((p) => ({ ...p, dob: e.target.value }));
                  if (playerErrors.dob) setPlayerErrors((err) => ({ ...err, dob: '' }));
                }}
                className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                  playerErrors.dob ? 'border-red-500' : 'border-slate-300'
                }`}
              />
              {playerErrors.dob && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.dob}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                Aadhar No. *
              </label>
              <input
                type="text"
                maxLength={14}
                placeholder="12-digit Aadhar Number"
                value={playerForm.aadharNo}
                onChange={(e) => {
                  setPlayerForm((p) => ({ ...p, aadharNo: e.target.value }));
                  if (playerErrors.aadharNo) setPlayerErrors((err) => ({ ...err, aadharNo: '' }));
                }}
                className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                  playerErrors.aadharNo ? 'border-red-500' : 'border-slate-300'
                }`}
              />
              {playerErrors.aadharNo && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.aadharNo}</p>}
            </div>
          </div>

          {/* Mailing Address */}
          <div>
            <label className="block text-xs font-extrabold text-[#08295E] mb-1">
              Mailing Address *
            </label>
            <textarea
              rows={2}
              placeholder="Complete postal address with PIN code"
              value={playerForm.mailingAddress}
              onChange={(e) => {
                setPlayerForm((p) => ({ ...p, mailingAddress: e.target.value }));
                if (playerErrors.mailingAddress) setPlayerErrors((err) => ({ ...err, mailingAddress: '' }));
              }}
              className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                playerErrors.mailingAddress ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {playerErrors.mailingAddress && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.mailingAddress}</p>}
          </div>

          {/* Mobile & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                Mobile No. *
              </label>
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={playerForm.mobileNo}
                onChange={(e) => {
                  setPlayerForm((p) => ({ ...p, mobileNo: e.target.value }));
                  if (playerErrors.mobileNo) setPlayerErrors((err) => ({ ...err, mobileNo: '' }));
                }}
                className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                  playerErrors.mobileNo ? 'border-red-500' : 'border-slate-300'
                }`}
              />
              {playerErrors.mobileNo && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.mobileNo}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#08295E] mb-1">
                Email Id *
              </label>
              <input
                type="email"
                placeholder="example@domain.com"
                value={playerForm.emailId}
                onChange={(e) => {
                  setPlayerForm((p) => ({ ...p, emailId: e.target.value }));
                  if (playerErrors.emailId) setPlayerErrors((err) => ({ ...err, emailId: '' }));
                }}
                className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-50 border text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white ${
                  playerErrors.emailId ? 'border-red-500' : 'border-slate-300'
                }`}
              />
              {playerErrors.emailId && <p className="text-[11px] font-bold text-[#DC2626] mt-1">{playerErrors.emailId}</p>}
            </div>
          </div>

          {/* Signature Fields (Brochure Bottom Lines) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
            <div className="p-3 sm:p-4 rounded-md sm:rounded-xl bg-slate-50 border border-slate-200">
              <label className="block text-[10px] sm:text-[11px] font-extrabold text-[#08295E] uppercase tracking-wider mb-1">
                Signature of Player
              </label>
              <input
                type="text"
                placeholder="Type full name as declaration"
                value={playerForm.playerSignature}
                onChange={(e) => setPlayerForm((p) => ({ ...p, playerSignature: e.target.value }))}
                className="w-full px-3 py-2 rounded-md sm:rounded-lg bg-white border border-slate-300 text-xs font-semibold italic text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C]"
              />
            </div>

            <div className="p-3 sm:p-4 rounded-md sm:rounded-xl bg-slate-50 border border-slate-200">
              <label className="block text-[10px] sm:text-[11px] font-extrabold text-[#08295E] uppercase tracking-wider mb-1">
                Chapter Chairman Endorsement
              </label>
              <input
                type="text"
                placeholder="Forwarding Chapter Chairman Name"
                value={playerForm.chairmanName}
                onChange={(e) => setPlayerForm((p) => ({ ...p, chairmanName: e.target.value }))}
                className="w-full px-3 py-2 rounded-md sm:rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C]"
              />
            </div>
          </div>

          {/* Submit Row */}
          <div className="pt-3 sm:pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="hidden sm:inline text-[11px] text-slate-500 font-medium">
              Note: Print copy requires physical signature &amp; seal of Chapter Chairman for final verification.
            </span>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  setPlayerForm({
                    chapter: 'Uttar Pradesh Regional Chapter (Host)',
                    sportName: sport.shortName,
                    name: '',
                    membershipNo: '',
                    dob: '',
                    aadharNo: '',
                    mailingAddress: '',
                    mobileNo: '',
                    emailId: '',
                    playerSignature: '',
                    chairmanName: '',
                    photoPreview: '',
                  });
                  setPlayerErrors({});
                  setPlayerSuccessRef('');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-md sm:rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer transition shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              {playerSuccessRef && (
                <button
                  type="button"
                  onClick={() => handlePrintForm('player')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md sm:rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold uppercase tracking-wider shadow-md cursor-pointer transition-all"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Print / Save as PDF</span>
                </button>
              )}

              <button
                type="submit"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-md sm:rounded-lg bg-gradient-to-r from-[#DC2626] to-[#B70D2B] hover:from-red-600 hover:to-red-800 text-white text-xs font-black uppercase tracking-wider shadow-md cursor-pointer transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Player Form</span>
              </button>
            </div>
          </div>

        </form>
      )}
    </section>
  );
}
