# 2nd ITPI National Sports Meet 2027 (Lucknow) - Official Admin Portal

Official Tournament & Secretariat Admin Portal for the **Second National Sports Meet for Urban Planners of India (2027)**, hosted by the **Institute of Town Planners, India – Uttar Pradesh Regional Chapter (ITPI UPRC)** in Lucknow.

---

## 🚀 Quick Start

### 1. Run Development Server
```bash
cd ITPT_AdminPanel
npm run dev
```
The Admin Panel runs on: **http://localhost:5174** (configured to avoid conflict with frontend on 5173).

### 2. Build for Production
```bash
npm run build
```

---

## 🔑 Default Committee Credentials (Demo)

* **Email:** `admin.sports27@itpi.org.in`
* **Password:** `sports2027lucknow`
* *(A "Fill Demo" shortcut button is provided directly on the login screen for quick access).*

---

## 📋 Core Modules & Pages

1. **Dashboard Overview (`/`):**
   * Key KPI metrics: Total registrations, athlete headcount, 16 state chapter activations, fee collections.
   * Real-time registration activity feed.
   * State chapter status overview and match fixtures tracker.

2. **Registrations & Contingents Manager (`/registrations`):**
   * Filterable tables (All, Chapter Teams, Individual Delegates, Pending, Approved, Rejected).
   * Multi-criteria search (Name, Ref ID, ITPI Number, State, Sport).
   * **Inspect Dossier Modal:** Review delegate info, sports disciplines, bank transaction/UTR, and remarks.
   * Instant **Approve** and **Reject** actions with persistent localStorage state.
   * **One-Click Export to CSV** for offline spreadsheets.

3. **Sports & Fixtures Manager (`/sports-fixtures`):**
   * Covers all 9 disciplines (Cricket, Badminton, Table Tennis, Chess, Carrom, Golf, Tug of War, 5K Heritage Marathon, Sudoku).
   * Schedule match fixtures with dates, timing, grounds/courts, and teams.
   * Score and result updates.

4. **State Contingents Directory (`/contingents`):**
   * Complete directory of all 16 ITPI State Chapters across India.
   * Squad rosters, team managers, and participation status.

5. **Finance & Remittance Reconciliation (`/finance`):**
   * Direct tracking of Bank of Baroda account (`08700100002579`, IFSC `BARB0NARHIX`).
   * Verify NEFT / RTGS payment slips and reconcile accounts.

6. **Circulars & Notices (`/notices`):**
   * Broadcast urgent notices and advisories to athletes, chapter secretaries, and match officials.

7. **System & Event Settings (`/settings`):**
   * Tournament parameters, fee breakdowns, and secretariat contact routing.
"# admin_ITPI" 
