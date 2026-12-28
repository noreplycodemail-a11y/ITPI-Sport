import React, { useState, useEffect } from "react";
import { Eye, CalendarCheck, Filter, Loader2 } from "lucide-react";
import { confirmAction, showSuccess, showInfo } from "../utils/sweetAlert";
import { fetchTeamLeaders, verifyUser } from "../api/user.api";
import { fetchGames } from "../api/game.api";
import useDebounce from "../hooks/useDebounce";
import usePagination from "../hooks/usePagination";
import TablePagination from "../components/common/TablePagination";

export default function RegisteredLeaders() {
  const [leaders, setLeaders] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterGame, setFilterGame] = useState("all");
  const [selectedLeader, setSelectedLeader] = useState(null);

  const debouncedSearch = useDebounce(search, 400);
  const {
    page,
    pageSize,
    totalItems,
    startIndex,
    paginatedItems: paginatedLeaders,
    setPage,
    setPageSize,
  } = usePagination(leaders, [debouncedSearch, filterGame]);

  useEffect(() => {
    const loadGames = async () => {
      try {
        const list = await fetchGames();
        setGames(list);
      } catch {
        // Keep page usable even if games dropdown fails to load
      }
    };
    loadGames();
  }, []);

  useEffect(() => {
    const loadLeaders = async () => {
      try {
        setLoading(true);
        const params = {};
        if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
        if (filterGame !== "all") params.game = filterGame;

        const list = await fetchTeamLeaders(params);
        setLeaders(list);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load team leaders");
      } finally {
        setLoading(false);
      }
    };
    loadLeaders();
  }, [debouncedSearch, filterGame]);

  const handleVerify = async (leader) => {
    if (verifyingId) return;

    const confirmed = await confirmAction({
      title: leader.isVerified ? "Unverify Leader?" : "Verify Leader?",
      text: leader.isVerified
        ? `Are you sure you want to unverify ${leader.name}?`
        : `Are you sure you want to verify ${leader.name}?`,
    });

    if (!confirmed) return;

    try {
      setVerifyingId(leader._id);
      const data = await verifyUser(leader._id);

      setLeaders((prev) =>
        prev.map((l) =>
          l._id === leader._id
            ? { ...l, isVerified: data.isVerified }
            : l
        )
      );

      showSuccess("Success!", data.message);
    } catch (error) {
      showInfo(
        "Error",
        error.response?.data?.message || "Failed to update verification status"
      );
    } finally {
      setVerifyingId(null);
    }
  };

  const getRegionName = (region) =>
    region?.name || (typeof region === "string" ? region : "") || "N/A";

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Registered Leaders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5">
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0f3d8c]" />
                <span>Loading team leaders...</span>
              </>
            ) : (
              `Total ${leaders.length} team leader${leaders.length !== 1 ? "s" : ""}`
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative sm:w-52">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0f3d8c] pointer-events-none" />
            <select
              value={filterGame}
              onChange={(e) => setFilterGame(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-semibold text-slate-800 focus:border-[#0F3D8C] focus:outline-none cursor-pointer"
            >
              <option value="all">All Games</option>
              {games.map((g) => (
                <option key={g._id} value={g._id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, tournament..."
            className="w-full sm:w-64 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:border-[#0F3D8C] focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm">
          Loading team leaders...
        </div>
      ) : leaders.length === 0 ? (
        <div className="text-center py-12 text-slate-500 text-sm">
          No team leaders found
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#0c2251] border-b border-blue-950">
                <tr className="text-left text-[11px] uppercase tracking-wider text-white">
                  <th className="px-3 py-3 font-bold whitespace-nowrap">Sr. No.</th>
                  <th className="px-3 py-3 font-bold">Name</th>
                  <th className="px-3 py-3 font-bold">Email</th>
                  <th className="px-3 py-3 font-bold">Tournament</th>
                  <th className="px-3 py-3 font-bold">Region</th>
                  <th className="px-3 py-3 font-bold">Registered</th>
                  <th className="px-3 py-3 font-bold text-right w-44">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedLeaders.map((l, idx) => (
                  <tr key={l._id} className="hover:bg-slate-50/60 transition">
                    <td className="px-3 py-2.5 font-semibold text-slate-500">
                      {startIndex + idx + 1}
                    </td>
                    <td className="px-3 py-2.5 font-bold text-slate-900">
                      {l.name}
                    </td>
                    <td className="px-3 py-2.5 text-slate-600">{l.email}</td>
                    <td className="px-3 py-2.5 text-slate-700">{l.game?.name || "N/A"}</td>
                    <td className="px-3 py-2.5 text-slate-700">{getRegionName(l.region)}</td>
                    <td className="px-3 py-2.5 text-slate-500 text-[11px]">
                      {new Date(l.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-3 py-2.5 text-right w-44">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* View — Eye */}
                        <button
                          onClick={() => setSelectedLeader(l)}
                          title="View"
                          aria-label="View"
                          className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-[#0f3d8c] transition cursor-pointer"
                        >
                          <Eye size={14} strokeWidth={2} />
                        </button>

                        {/* Verify — CalendarCheck */}
                        <button
                          onClick={() => handleVerify(l)}
                          disabled={verifyingId === l._id}
                          title={l.isVerified ? "Unverify" : "Verify"}
                          aria-label={l.isVerified ? "Unverify" : "Verify"}
                          className={`p-1.5 rounded-md transition cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${
                            l.isVerified
                              ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                              : "bg-amber-50 text-amber-600 hover:bg-amber-100"
                          }`}
                        >
                          {verifyingId === l._id ? (
                            <Loader2 size={14} strokeWidth={2} className="animate-spin" />
                          ) : (
                            <CalendarCheck size={14} strokeWidth={2} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination
            page={page}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            itemLabel="team leaders"
          />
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
                <p className="text-slate-700">{selectedLeader.game?.name || "N/A"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Region</p>
                <p className="text-slate-700">{getRegionName(selectedLeader.region)}</p>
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