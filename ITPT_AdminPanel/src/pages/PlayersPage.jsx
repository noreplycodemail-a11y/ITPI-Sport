import React, { useState, useEffect } from "react";
import { Users, Plus, Eye, Pencil, Trash2, Search, Trophy, Filter } from "lucide-react";
import { confirmAction, showSuccess, showError } from "../utils/sweetAlert";
import {
  fetchPlayers,
  createPlayer,
  updatePlayer,
  deletePlayer,
} from "../api/player.api";
import { fetchGames } from "../api/game.api";
import { getUser } from "../api/auth";

export default function PlayersPage() {
  const currentUser = getUser();
  const isAdmin = currentUser?.role === "Admin";
  const myGame = currentUser?.game;

  const [players, setPlayers] = useState([]);
  const [games, setGames] = useState([]);
  const [name, setName] = useState("");
  const [gameId, setGameId] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterGame, setFilterGame] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const playersList = await fetchPlayers();
        setPlayers(playersList);

        if (isAdmin) {
          const gamesList = await fetchGames();
          setGames(gamesList);
          if (gamesList.length > 0) setGameId(gamesList[0]._id);
        }
      } catch (err) {
        showError("Error", err.response?.data?.message || "Failed to load players");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [isAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      showError("Required", "Player name is required.");
      return;
    }

    const selectedGameId = isAdmin ? gameId : myGame?._id;
    if (!selectedGameId) {
      showError("Required", "Please select a game.");
      return;
    }

    try {
      setSaving(true);
      if (editId) {
        const payload = isAdmin ? { name: trimmed, game: selectedGameId } : { name: trimmed };
        const updated = await updatePlayer(editId, payload);
        setPlayers((prev) => prev.map((p) => (p._id === editId ? updated : p)));
        setEditId(null);
        showSuccess("Updated!", `${updated.name} updated.`);
      } else {
        const created = await createPlayer({ name: trimmed, game: selectedGameId });
        setPlayers((prev) => [created, ...prev]);
        showSuccess("Player Added!", `${created.name} added successfully.`);
      }
      setName("");
    } catch (err) {
      showError("Error", err.response?.data?.message || "Failed to save player");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (player) => {
    setEditId(player._id);
    setName(player.name);
    if (isAdmin && player.game?._id) {
      setGameId(player.game._id);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = await confirmAction({
      title: "Delete Player?",
      text: "This player will be permanently removed.",
    });
    if (!confirmed) return;

    try {
      await deletePlayer(id);
      setPlayers((prev) => prev.filter((p) => p._id !== id));
      if (editId === id) {
        setEditId(null);
        setName("");
      }
      showSuccess("Deleted!", "Player deleted successfully.");
    } catch (err) {
      showError("Error", err.response?.data?.message || "Failed to delete player");
    }
  };

  const filteredPlayers = players.filter((p) => {
    if (isAdmin && filterGame !== "all" && p.game?._id !== filterGame) {
      return false;
    }
    const q = search.toLowerCase();
    return (
      (p.name || "").toLowerCase().includes(q) ||
      (p.game?.name || "").toLowerCase().includes(q) ||
      (p.addedBy?.name || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-[#0f3d8c]" />
            <span>{isAdmin ? "Manage Players" : "My Team Players"}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isAdmin
              ? "View and manage all tournament team members."
              : `Add and manage team members for ${myGame?.name || "your assigned game"}.`}
          </p>
        </div>

        <div className="text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl px-4 py-2.5 w-fit">
          Showing {filteredPlayers.length} of {players.length} Players
        </div>
      </div>

      {/* Add / Edit Player Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter player name (e.g. Rahul Sharma)"
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
        />

        {isAdmin ? (
          <select
            value={gameId}
            onChange={(e) => setGameId(e.target.value)}
            className="sm:w-56 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm font-semibold text-slate-800 focus:bg-white focus:border-[#0f3d8c] focus:outline-none cursor-pointer"
          >
            {games.length === 0 ? (
              <option value="">No games found</option>
            ) : (
              games.map((g) => (
                <option key={g._id} value={g._id}>
                  {g.name}
                </option>
              ))
            )}
          </select>
        ) : (
          <div className="sm:w-56 px-4 py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-sm font-bold text-[#0f3d8c] flex items-center gap-2">
            <Trophy className="w-4 h-4 shrink-0" />
            <span className="truncate">{myGame?.name || "No Game Assigned"}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? "Saving..." : editId ? "Update Player" : "Add Player"}</span>
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName("");
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider cursor-pointer transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Search & Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search player name, game or added by..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
          />
        </div>

        {isAdmin && (
          <div className="relative sm:w-60">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0f3d8c] pointer-events-none" />
            <select
              value={filterGame}
              onChange={(e) => setFilterGame(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm font-semibold text-slate-800 focus:bg-white focus:border-[#0f3d8c] focus:outline-none cursor-pointer"
            >
              <option value="all">All Games</option>
              {games.map((g) => (
                <option key={g._id} value={g._id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Players Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-bold w-16">SR. NO.</th>
                <th className="py-3.5 px-4 font-bold">PLAYER NAME</th>
                <th className="py-3.5 px-4 font-bold">GAME</th>
                <th className="py-3.5 px-4 font-bold">ADDED BY</th>
                <th className="py-3.5 px-4 font-bold">ADDED ON</th>
                <th className="py-3.5 px-4 font-bold text-right">ACTIONS</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 text-sm">
                    Loading players...
                  </td>
                </tr>
              ) : filteredPlayers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 text-sm">
                    No players found.
                  </td>
                </tr>
              ) : (
                filteredPlayers.map((player, idx) => (
                  <tr
                    key={player._id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-700">
                      {idx + 1}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-sm text-slate-900">
                      {player.name}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">
                      {player.game?.name || "N/A"}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {player.addedBy?.name || "N/A"}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {new Date(player.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedPlayer(player)}
                          title="View Player"
                          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0f3d8c] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEdit(player)}
                          title="Edit Player"
                          className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(player._id)}
                          title="Delete Player"
                          className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {selectedPlayer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedPlayer(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#081A3A] to-[#0F3D8C] px-5 py-4 flex justify-between items-center">
              <h3 className="text-white font-bold">Player Details</h3>
              <button
                onClick={() => setSelectedPlayer(null)}
                className="text-white text-xl leading-none cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="p-5 space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Player Name</p>
                <p className="text-slate-900 font-bold">{selectedPlayer.name}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Game</p>
                <p className="text-slate-800 font-semibold">{selectedPlayer.game?.name || "N/A"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Added By</p>
                <p className="text-slate-800 font-semibold">{selectedPlayer.addedBy?.name || "N/A"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Added On</p>
                <p className="text-slate-700">
                  {new Date(selectedPlayer.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
