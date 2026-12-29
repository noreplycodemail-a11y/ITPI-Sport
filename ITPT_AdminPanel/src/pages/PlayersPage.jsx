import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Plus,
  Eye,
  Pencil,
  Search,
  Filter,
  UserCheck,
  Loader2,
  ChevronDown,
  Check,
} from "lucide-react";
import { showSuccess, showError } from "../utils/sweetAlert";
import { fetchPlayersPaginated, updatePlayer } from "../api/player.api";
import { fetchGames } from "../api/game.api";
import { fetchTeamLeaders } from "../api/user.api";
import { getUser } from "../api/auth";
import { API_BASE_URL } from "../api/axios";
import useDebounce from "../hooks/useDebounce";
import usePagination from "../hooks/usePagination";
import TablePagination from "../components/common/TablePagination";
import StatusToggle from "../components/common/StatusToggle";
import { useBusyLock } from "../context/BusyContext";

const toImageUrl = (path) => {
  if (!path) return "";
  return path.startsWith("http") ? path : `${API_BASE_URL}${path}`;
};

export default function PlayersPage() {
  const navigate = useNavigate();
  const currentUser = getUser();
  const isAdmin = currentUser?.role === "Admin";
  const myGame = currentUser?.game;

  const [players, setPlayers] = useState([]);
  const [games, setGames] = useState([]);
  const [teamLeaders, setTeamLeaders] = useState([]);
  const [search, setSearch] = useState("");
  const [filterGame, setFilterGame] = useState("all");
  const [filterLeader, setFilterLeader] = useState("all");
  const [leaderDropdownOpen, setLeaderDropdownOpen] = useState(false);
  const [leaderSearch, setLeaderSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState(null);
  useBusyLock(Boolean(togglingId));
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const leaderDropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (leaderDropdownRef.current && !leaderDropdownRef.current.contains(e.target)) {
        setLeaderDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setLeaderDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const debouncedSearch = useDebounce(search, 400);
  const {
    page,
    pageSize,
    totalItems,
    startIndex,
    setPage,
    setPageSize,
    setTotalItems,
    resetPage,
  } = usePagination();

  useEffect(() => {
    if (!isAdmin) return;
    const loadFilters = async () => {
      try {
        const [gamesList, leadersList] = await Promise.all([
          fetchGames(),
          fetchTeamLeaders(),
        ]);
        setGames(gamesList);
        setTeamLeaders(leadersList);
      } catch (err) {
        showError("Error", err.response?.data?.message || "Failed to load filters");
      }
    };
    loadFilters();
  }, [isAdmin]);

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        setLoading(true);
        const params = { page, limit: pageSize };
        if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
        if (isAdmin && filterGame !== "all") params.game = filterGame;
        if (isAdmin && filterLeader !== "all") params.teamLeader = filterLeader;

        const res = await fetchPlayersPaginated(params);
        setPlayers(res.items);
        setTotalItems(res.totalCount);
      } catch (err) {
        showError("Error", err.response?.data?.message || "Failed to load players");
      } finally {
        setLoading(false);
      }
    };
    loadPlayers();
  }, [isAdmin, debouncedSearch, filterGame, filterLeader, page, pageSize]);

  const activeLeader = isAdmin
    ? teamLeaders.find((l) => l._id === filterLeader)
    : null;

  const filteredLeaderOptions = teamLeaders.filter((l) => {
    const q = leaderSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      l.name?.toLowerCase().includes(q) ||
      l.game?.name?.toLowerCase().includes(q)
    );
  });

  const handleToggleStatus = async (player) => {
    if (togglingId) return;
    const nextStatus = player.isActive === false;
    try {
      setTogglingId(player._id);
      const updated = await updatePlayer(player._id, { isActive: nextStatus });
      setPlayers((prev) => prev.map((p) => (p._id === player._id ? updated : p)));
      showSuccess(
        "Status Updated",
        `${updated.name} is now ${updated.isActive !== false ? "Active" : "Inactive"}.`
      );
    } catch (err) {
      showError("Error", err.response?.data?.message || "Failed to update status");
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="font-serif text-lg sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f3d8c]" />
            <span>{isAdmin ? "Manage Players" : "My Team Players"}</span>
          </h1>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">
            {isAdmin
              ? "View and manage all tournament team members."
              : `Add and manage team members for ${myGame?.name || "your assigned game"}.`}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          <div className="text-[11px] sm:text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 w-fit inline-flex items-center gap-1.5">
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0f3d8c]" />
                <span>Loading...</span>
              </>
            ) : (
              `Showing ${totalItems} Players`
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate("/players/add")}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider cursor-pointer transition"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Add Player</span>
          </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm space-y-2.5 sm:space-y-3">
        <div className="flex flex-col lg:flex-row gap-2.5 sm:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                resetPage();
              }}
              placeholder="Search player, game, leader, region..."
              className="w-full pl-9 sm:pl-10 pr-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
            />
          </div>

          {isAdmin && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex gap-2 sm:gap-3">
              {/* Custom Team Leader Dropdown */}
              <div ref={leaderDropdownRef} className="relative lg:w-72">
                <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0f3d8c] pointer-events-none z-10" />
                <button
                  type="button"
                  onClick={() => setLeaderDropdownOpen((prev) => !prev)}
                  className={`w-full pl-8 sm:pl-9 pr-8 py-2 sm:py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold text-slate-800 transition cursor-pointer flex items-center ${
                    leaderDropdownOpen
                      ? "bg-white border-[#0f3d8c] ring-2 ring-[#0f3d8c]/15"
                      : "bg-slate-50 border-slate-300 hover:bg-white"
                  }`}
                >
                  <span className="truncate block">
                    {activeLeader
                      ? `${activeLeader.name}${activeLeader.game?.name ? ` (${activeLeader.game.name})` : ""}`
                      : "All Team Leaders"}
                  </span>
                </button>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200 ${
                    leaderDropdownOpen ? "rotate-180 text-[#0f3d8c]" : ""
                  }`}
                />

                {leaderDropdownOpen && (
                  <div className="absolute left-0 right-0 mt-1.5 z-30 rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden">
                    <div className="p-2 border-b border-slate-100 bg-slate-50/70">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={leaderSearch}
                          onChange={(e) => setLeaderSearch(e.target.value)}
                          placeholder="Search leader or game..."
                          autoFocus
                          className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#0f3d8c]"
                        />
                      </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto divide-y divide-slate-100">
                      <button
                        type="button"
                        onClick={() => {
                          setFilterLeader("all");
                          setLeaderDropdownOpen(false);
                          setLeaderSearch("");
                          resetPage();
                        }}
                        className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between cursor-pointer transition ${
                          filterLeader === "all"
                            ? "bg-[#0f3d8c] text-white"
                            : "text-slate-800 hover:bg-blue-50"
                        }`}
                      >
                        <span>All Team Leaders</span>
                        {filterLeader === "all" && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>

                      {filteredLeaderOptions.length === 0 ? (
                        <p className="px-3 py-3 text-xs text-slate-400 text-center">
                          No matching team leader
                        </p>
                      ) : (
                        filteredLeaderOptions.map((l) => {
                          const isSelected = filterLeader === l._id;
                          return (
                            <button
                              key={l._id}
                              type="button"
                              onClick={() => {
                                setFilterLeader(l._id);
                                setLeaderDropdownOpen(false);
                                setLeaderSearch("");
                                resetPage();
                              }}
                              className={`w-full px-3 py-2 text-left cursor-pointer transition flex items-center justify-between gap-2 ${
                                isSelected
                                  ? "bg-[#0f3d8c] text-white"
                                  : "text-slate-800 hover:bg-blue-50/70"
                              }`}
                            >
                              <span className="text-xs font-bold truncate">{l.name}</span>
                              {l.game?.name && (
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                                    isSelected
                                      ? "bg-white/20 text-white"
                                      : "bg-blue-50 text-[#0f3d8c] border border-blue-200"
                                  }`}
                                >
                                  {l.game.name}
                                </span>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Games Filter */}
              <div className="relative lg:w-52">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0f3d8c] pointer-events-none" />
                <select
                  value={filterGame}
                  onChange={(e) => {
                    setFilterGame(e.target.value);
                    resetPage();
                  }}
                  className="w-full appearance-none pl-8 sm:pl-9 pr-8 py-2 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:border-[#0f3d8c] focus:outline-none cursor-pointer"
                >
                  <option value="all">All Games</option>
                  {games.map((g) => (
                    <option key={g._id} value={g._id}>
                      {g.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          )}
        </div>

        {activeLeader && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0f3d8c] font-bold border border-blue-200">
                Leader: {activeLeader.name}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                Registered Game: {activeLeader.game?.name || "N/A"}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 inline-flex items-center gap-1.5">
                {loading ? (
                  <>
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Loading...</span>
                  </>
                ) : (
                  `Total Members: ${totalItems}`
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setFilterLeader("all");
                resetPage();
              }}
              className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
            >
              Clear Leader Filter
            </button>
          </div>
        )}
      </div>

      {/* Players Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] sm:text-xs">
            <thead>
              <tr className="bg-[#0c2251] border-b border-blue-950 text-white uppercase tracking-wider text-[10px] sm:text-[11px]">
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">SR. NO.</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">ACTIONS</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">PLAYER NAME</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">GAME</th>
                {isAdmin && <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">TEAM LEADER</th>}
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">ADDED BY</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">ADDED ON</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    Loading players...
                  </td>
                </tr>
              ) : players.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    No players found.
                  </td>
                </tr>
              ) : (
                players.map((player, idx) => (
                  <tr
                    key={player._id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-bold text-slate-700 whitespace-nowrap">
                      {startIndex + idx + 1}
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 sm:gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedPlayer(player)}
                          title="View Player"
                          className="p-1.5 sm:p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0f3d8c] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/players/edit/${player._id}`, { state: { player } })
                          }
                          title="Edit Player"
                          className="p-1.5 sm:p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>

                        <StatusToggle
                          checked={player.isActive !== false}
                          disabled={togglingId === player._id}
                          onChange={() => handleToggleStatus(player)}
                        />
                      </div>
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-bold text-xs sm:text-sm text-slate-900 whitespace-nowrap">
                      {player.name}
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-semibold text-slate-700 whitespace-nowrap">
                      {player.game?.name || "N/A"}
                    </td>
                    {isAdmin && (
                      <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-slate-700 whitespace-nowrap">
                        {player.teamLeader?.name || "N/A"}
                      </td>
                    )}
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-slate-600 whitespace-nowrap">
                      {player.addedBy?.name || "N/A"}
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-slate-600 whitespace-nowrap">
                      {new Date(player.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {!loading && (
          <TablePagination
            page={page}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            itemLabel="players"
          />
        )}
      </div>

      {/* View Modal */}
      {selectedPlayer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedPlayer(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#081A3A] to-[#0F3D8C] px-5 py-4 flex justify-between items-center">
              <h3 className="text-white font-bold">Player Registration Details</h3>
              <button
                onClick={() => setSelectedPlayer(null)}
                className="text-white text-xl leading-none cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm overflow-y-auto">
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {selectedPlayer.photo && (
                  <img
                    src={toImageUrl(selectedPlayer.photo)}
                    alt={selectedPlayer.name}
                    className="w-24 h-28 object-cover rounded-xl border border-slate-200 shrink-0"
                  />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 w-full">
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase font-bold">Player Name</p>
                    <p className="text-slate-900 font-bold">{selectedPlayer.name}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase font-bold">ITPI Membership No.</p>
                    <p className="text-slate-800 font-semibold">{selectedPlayer.membershipNo || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase font-bold">Chapter</p>
                    <p className="text-slate-800 font-semibold">{selectedPlayer.region?.name || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase font-bold">Sport</p>
                    <p className="text-slate-800 font-semibold">{selectedPlayer.game?.name || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase font-bold">Team Leader</p>
                    <p className="text-slate-800 font-semibold">{selectedPlayer.teamLeader?.name || "N/A"}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Date of Birth</p>
                  <p className="text-slate-800">{selectedPlayer.dob || "N/A"}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Aadhar No.</p>
                  <p className="text-slate-800 font-mono">{selectedPlayer.aadharNo || "N/A"}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Mobile No.</p>
                  <p className="text-slate-800 font-mono">{selectedPlayer.mobile || "N/A"}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Email Id</p>
                  <p className="text-slate-800">{selectedPlayer.email || "N/A"}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Mailing Address</p>
                  <p className="text-slate-800">{selectedPlayer.mailingAddress || "N/A"}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Chairman Endorsement</p>
                  <p className="text-slate-800">{selectedPlayer.chairmanEndorsement || "N/A"}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 uppercase font-bold">Added By / On</p>
                  <p className="text-slate-800">
                    {selectedPlayer.addedBy?.name || "N/A"} •{" "}
                    {new Date(selectedPlayer.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {selectedPlayer.playerSignature && (
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-[11px] text-slate-500 uppercase font-bold mb-1.5">
                    Signature of Player
                  </p>
                  <img
                    src={toImageUrl(selectedPlayer.playerSignature)}
                    alt="Player Signature"
                    className="h-16 object-contain border border-slate-200 rounded-lg p-1 bg-slate-50"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
