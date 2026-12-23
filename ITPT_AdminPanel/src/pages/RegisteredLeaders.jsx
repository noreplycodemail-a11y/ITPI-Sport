import React, { useState } from "react";
import { CircleCheck, CalendarCheck, CalendarX, CircleX } from "lucide-react";

const DUMMY_LEADERS = [
  {
    _id: "1",
    name: "TPr. Rahul sdsjdhsk",
    email: "rahul@itpi.org.in",
    tournament: "Cricket (Men)",
    region: "Uttar Pradesh Regional Chapter (Host)",
    createdAt: "2026-12-20T10:30:00.000Z",
  },
  {
    _id: "2",
    name: "TPr. Priya Verma",
    email: "priya@itpi.org.in",
    tournament: "Badminton",
    region: "Maharashtra Regional Chapter (Mumbai & Nagpur)",
    createdAt: "2026-12-19T14:15:00.000Z",
  },
  {
    _id: "3",
    name: "TPr. Amit Patel",
    email: "amit@itpi.org.in",
    tournament: "Chess",
    region: "Gujarat Regional Chapter",
    createdAt: "2026-12-18T09:00:00.000Z",
  },
];

export default function RegisteredLeaders() {
  const [leaders, setLeaders] = useState(DUMMY_LEADERS);
  const [search, setSearch] = useState("");
  const [selectedLeader, setSelectedLeader] = useState(null);

  const handleDelete = (id) => {
    if (!window.confirm("Pakka delete karna hai?")) return;
    setLeaders((prev) => prev.filter((l) => l._id !== id));
  };

  const handleVerify = (leader) => {
    console.log("Verify clicked for:", leader.name, leader._id);
    alert(`${leader.name} to be verified (future implementation)`);
  };

  const filtered = leaders.filter((l) => {
    const q = search.toLowerCase();
    return (
      (l.name || "").toLowerCase().includes(q) ||
      (l.email || "").toLowerCase().includes(q) ||
      (l.tournament || "").toLowerCase().includes(q) ||
      (l.region || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Registered Leaders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Total {leaders.length} team leader{leaders.length !== 1 ? "s" : ""}
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, tournament..."
          className="w-full sm:w-72 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:border-[#0F3D8C] focus:outline-none"
        />
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-500 text-sm">
          No team leaders found
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-3 py-2 font-bold">Sr. No.</th>
                  <th className="px-3 py-2 font-bold">Name</th>
                  <th className="px-3 py-2 font-bold">Email</th>
                  <th className="px-3 py-2 font-bold">Tournament</th>
                  <th className="px-3 py-2 font-bold">Region</th>
                  <th className="px-3 py-2 font-bold">Registered</th>
                  <th className="px-3 py-2 font-bold text-right w-44">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((l, idx) => (
                  <tr key={l._id} className="hover:bg-slate-50/60 transition">
                    <td className="px-3 py-2.5 font-semibold text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="px-3 py-2.5 font-bold text-slate-900">
                      {l.name}
                    </td>
                    <td className="px-3 py-2.5 text-slate-600">{l.email}</td>
                    <td className="px-3 py-2.5 text-slate-700">{l.tournament}</td>
                    <td className="px-3 py-2.5 text-slate-700">{l.region}</td>
                    <td className="px-3 py-2.5 text-slate-500 text-[11px]">
                      {new Date(l.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-3 py-2.5 text-right w-44">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* View — CircleCheck */}
                        <button
                          onClick={() => setSelectedLeader(l)}
                          title="View"
                          aria-label="View"
                          className="p-1.5 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition cursor-pointer"
                        >
                          <CircleCheck size={14} strokeWidth={2} />
                        </button>

                        {/* Verify — CalendarCheck */}
                        <button
                          onClick={() => handleVerify(l)}
                          title="Verify"
                          aria-label="Verify"
                          className="p-1.5 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-600 transition cursor-pointer"
                        >
                          <CalendarCheck size={14} strokeWidth={2} />
                        </button>

                        {/* Reject / Cancel — CalendarX */}
                        <button
                          onClick={() => handleVerify(l)}
                          title="Reject"
                          aria-label="Reject"
                          className="p-1.5 rounded-md bg-red-50 hover:bg-red-100 text-red-500 transition cursor-pointer"
                        >
                          <CalendarX size={14} strokeWidth={2} />
                        </button>

                        {/* Delete — CircleX */}
                        <button
                          onClick={() => handleDelete(l._id)}
                          title="Delete"
                          aria-label="Delete"
                          className="p-1.5 rounded-md bg-red-50 hover:bg-red-100 text-red-600 transition cursor-pointer"
                        >
                          <CircleX size={14} strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Modal */}
      {selectedLeader && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#081A3A] to-[#0F3D8C] px-5 py-4 flex items-center justify-between">
              <h3 className="text-white font-bold">Leader Details</h3>
              <button
                onClick={() => setSelectedLeader(null)}
                className="text-white/80 hover:text-white text-xl leading-none cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Name</p>
                <p className="font-bold text-slate-900">{selectedLeader.name}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Email</p>
                <p className="text-slate-700">{selectedLeader.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Tournament</p>
                <p className="text-slate-700">{selectedLeader.tournament}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Region</p>
                <p className="text-slate-700">{selectedLeader.region}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Registered On</p>
                <p className="text-slate-700">
                  {new Date(selectedLeader.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                onClick={() => setSelectedLeader(null)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}