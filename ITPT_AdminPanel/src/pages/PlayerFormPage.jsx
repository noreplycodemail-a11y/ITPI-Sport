import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { ArrowLeft, Upload, RotateCcw, Send, X, Lock, Loader2 } from "lucide-react";
import { fetchPlayers, createPlayer, updatePlayer } from "../api/player.api";
import { fetchGames } from "../api/game.api";
import { fetchRegions } from "../api/region.api";
import { fetchTeamLeaders } from "../api/user.api";
import { getUser } from "../api/auth";
import { API_BASE_URL } from "../api/axios";
import { showSuccess, showError } from "../utils/sweetAlert";
import FormLoader from "../components/common/FormLoader";
import { useBusyLock } from "../context/BusyContext";

const MAX_FILE_SIZE = 2 * 1024 * 1024;

const toImageUrl = (path) => {
  if (!path) return "";
  return path.startsWith("http") || path.startsWith("blob:")
    ? path
    : `${API_BASE_URL}${path}`;
};

export default function PlayerFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEdit = Boolean(id);

  const currentUser = getUser();
  const isAdmin = currentUser?.role === "Admin";
  const myGame = currentUser?.game;
  const myRegion = currentUser?.region;

  const initialForm = {
    teamLeader: "",
    region: !isAdmin && myRegion?._id ? myRegion._id : "",
    game: !isAdmin && myGame?._id ? myGame._id : "",
    name: "",
    membershipNo: "",
    dob: "",
    aadharNo: "",
    mailingAddress: "",
    mobile: "",
    email: "",
    chairmanEndorsement: "",
  };

  const [form, setForm] = useState(initialForm);
  const [teamLeaders, setTeamLeaders] = useState([]);
  const [regions, setRegions] = useState([]);
  const [games, setGames] = useState([]);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [signFile, setSignFile] = useState(null);
  const [signPreview, setSignPreview] = useState("");
  const [loading, setLoading] = useState(isEdit && !location.state?.player);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  useBusyLock(saving);

  useEffect(() => {
    const loadDropdowns = async () => {
      try {
        const [regionList, gameList, leaderList] = await Promise.all([
          fetchRegions(),
          fetchGames(),
          isAdmin ? fetchTeamLeaders() : Promise.resolve([]),
        ]);
        const activeRegions = regionList.filter((r) => r.isActive !== false);
        const activeGames = gameList.filter((g) => g.isActive !== false);
        setRegions(activeRegions);
        setGames(activeGames);
        setTeamLeaders(leaderList);

        if (!isEdit && !isAdmin) {
          setForm((prev) => ({
            ...prev,
            region: prev.region || activeRegions[0]?._id || "",
            game: prev.game || activeGames[0]?._id || "",
          }));
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load chapters and sports");
      }
    };
    loadDropdowns();
  }, [isAdmin, isEdit]);

  useEffect(() => {
    if (!isEdit) return;

    const fillForm = (player) => {
      setForm({
        teamLeader: player.teamLeader?._id || player.teamLeader || "",
        region: player.region?._id || player.region || "",
        game: player.game?._id || player.game || "",
        name: player.name || "",
        membershipNo: player.membershipNo || "",
        dob: player.dob || "",
        aadharNo: player.aadharNo || "",
        mailingAddress: player.mailingAddress || "",
        mobile: player.mobile || "",
        email: player.email || "",
        chairmanEndorsement: player.chairmanEndorsement || "",
      });
      setPhotoPreview(toImageUrl(player.photo));
      setSignPreview(toImageUrl(player.playerSignature));
    };

    if (location.state?.player) {
      fillForm(location.state.player);
      return;
    }

    const loadPlayer = async () => {
      try {
        setLoading(true);
        const list = await fetchPlayers();
        const found = list.find((p) => p._id === id);
        if (!found) {
          setError("Player not found");
          return;
        }
        fillForm(found);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load player");
      } finally {
        setLoading(false);
      }
    };
    loadPlayer();
  }, [id, isEdit, location.state]);

  const clearFieldError = (field) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const handleTeamLeaderChange = (e) => {
    const leaderId = e.target.value;
    const selected = teamLeaders.find((l) => l._id === leaderId);

    setForm((prev) => ({
      ...prev,
      teamLeader: leaderId,
      region: leaderId ? selected?.region?._id || selected?.region || "" : "",
      game: leaderId ? selected?.game?._id || selected?.game || "" : "",
    }));
    clearFieldError("teamLeader");
    clearFieldError("region");
    clearFieldError("game");
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
      showError("Invalid File", "Only JPG, PNG, or WEBP images are allowed.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      showError("File Too Large", "Image size must be 2MB or less.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    if (type === "photo") {
      setPhotoFile(file);
      setPhotoPreview(previewUrl);
    } else {
      setSignFile(file);
      setSignPreview(previewUrl);
    }
  };

  const handleReset = () => {
    setError("");
    setFieldErrors({});
    setForm({
      ...initialForm,
      teamLeader: "",
      region: !isAdmin ? myRegion?._id || regions[0]?._id || "" : "",
      game: !isAdmin ? myGame?._id || games[0]?._id || "" : "",
    });
    setPhotoFile(null);
    setPhotoPreview("");
    setSignFile(null);
    setSignPreview("");
  };

  const selectedLeader = teamLeaders.find((l) => l._id === form.teamLeader);
  const isChapterLocked =
    (!isAdmin && Boolean(myRegion?._id)) ||
    (isAdmin && Boolean(form.teamLeader && (selectedLeader?.region?._id || selectedLeader?.region || form.region)));
  const isSportLocked =
    (!isAdmin && Boolean(myGame?._id)) ||
    (isAdmin && Boolean(form.teamLeader && (selectedLeader?.game?._id || selectedLeader?.game || form.game)));

  const validateForm = () => {
    const errors = {};
    if (isAdmin && !form.teamLeader) errors.teamLeader = "Team Leader is required";
    if (!form.region) errors.region = "Chapter is required";
    if (!form.game) errors.game = "Sport is required";
    if (!form.name.trim()) errors.name = "Name (As on ITPI Certificate) is required";
    if (!form.membershipNo.trim()) errors.membershipNo = "ITPI Membership No. is required";
    if (!form.dob) errors.dob = "Date of Birth is required";
    if (!/^\d{12}$/.test(form.aadharNo.trim())) {
      errors.aadharNo = "Aadhar No. must be a valid 12-digit number";
    }
    if (!form.mailingAddress.trim()) errors.mailingAddress = "Mailing Address is required";
    if (!/^\d{10}$/.test(form.mobile.trim())) {
      errors.mobile = "Mobile No. must be a valid 10-digit number";
    }
    if (!form.email.trim()) errors.email = "Email Id is required";

    setFieldErrors(errors);
    const firstKey = Object.keys(errors)[0];
    if (firstKey) {
      const el = document.querySelector(`[name="${firstKey}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
      return false;
    }
    return true;
  };

  const inputBorder = (field) =>
    fieldErrors[field]
      ? "border-rose-500 focus:border-rose-600"
      : "border-slate-300 focus:border-[#0f3d8c]";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;

    const formData = new FormData();
    if (isAdmin) formData.append("teamLeader", form.teamLeader);
    formData.append("region", form.region);
    formData.append("game", form.game);
    formData.append("name", form.name.trim());
    formData.append("membershipNo", form.membershipNo.trim());
    formData.append("dob", form.dob);
    formData.append("aadharNo", form.aadharNo.trim());
    formData.append("mailingAddress", form.mailingAddress.trim());
    formData.append("mobile", form.mobile.trim());
    formData.append("email", form.email.trim());
    formData.append("chairmanEndorsement", form.chairmanEndorsement.trim());

    if (photoFile) formData.append("photo", photoFile);
    if (signFile) formData.append("signature", signFile);

    try {
      setSaving(true);
      if (isEdit) {
        const updated = await updatePlayer(id, formData);
        showSuccess("Player Updated!", `${updated.name} has been updated.`);
      } else {
        const created = await createPlayer(formData);
        showSuccess("Player Registered!", `${created.name} added successfully.`);
      }
      navigate("/players");
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to save player";
      setError(msg);
      showError("Error", msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans w-full max-w-4xl mx-auto py-2">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => navigate("/players")}
          disabled={saving}
          title="Back to Players"
          aria-label="Back to Players"
          className="mt-0.5 p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed text-[#0f3d8c] cursor-pointer transition shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div>
          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight">
            {isEdit ? "Edit Player Details" : "Add New Player"}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isEdit
              ? "Update player registration particulars and documents."
              : "Fill in the ITPI Sports player registration form."}
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-10 text-center text-sm text-slate-400">
          Loading player details...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="relative bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5"
        >
          <FormLoader show={saving} text={isEdit ? "Updating Player..." : "Submitting Player..."} />
          {/* Top Section: Chapter/Sport/Name/Membership + Photograph */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-start">
            <div className="md:col-span-3 space-y-4">
              {isAdmin && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Team Leader *
                  </label>
                  <select
                    name="teamLeader"
                    value={form.teamLeader}
                    onChange={handleTeamLeaderChange}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("teamLeader")}`}
                  >
                    <option value="">Select Team Leader</option>
                    {teamLeaders.map((leader) => (
                      <option key={leader._id} value={leader._id}>
                        {leader.name}
                        {leader.region?.name ? ` • ${leader.region.name}` : ""}
                        {leader.game?.name ? ` (${leader.game.name})` : ""}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.teamLeader && (
                    <p className="text-[11px] font-semibold text-rose-600 mt-1">
                      {fieldErrors.teamLeader}
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                    <span>Chapter *</span>
                    {isChapterLocked && <Lock className="w-3 h-3 text-slate-400" />}
                  </label>
                  <select
                    name="region"
                    value={form.region}
                    onChange={handleChange}
                    disabled={isChapterLocked}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed ${inputBorder("region")}`}
                  >
                    <option value="">Select Chapter</option>
                    {regions.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.region && (
                    <p className="text-[11px] font-semibold text-rose-600 mt-1">
                      {fieldErrors.region}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                    <span>Sport *</span>
                    {isSportLocked && <Lock className="w-3 h-3 text-slate-400" />}
                  </label>
                  <select
                    name="game"
                    value={form.game}
                    onChange={handleChange}
                    disabled={isSportLocked}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed ${inputBorder("game")}`}
                  >
                    <option value="">Select Sport</option>
                    {games.map((g) => (
                      <option key={g._id} value={g._id}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.game && (
                    <p className="text-[11px] font-semibold text-rose-600 mt-1">
                      {fieldErrors.game}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Name (As on ITPI Certificate) *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name as on ITPI certificate"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("name")}`}
                />
                {fieldErrors.name && (
                  <p className="text-[11px] font-semibold text-rose-600 mt-1">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  ITPI Membership No. *
                </label>
                <input
                  type="text"
                  name="membershipNo"
                  value={form.membershipNo}
                  onChange={handleChange}
                  placeholder="AITP / FITP Registration Number"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("membershipNo")}`}
                />
                {fieldErrors.membershipNo && (
                  <p className="text-[11px] font-semibold text-rose-600 mt-1">
                    {fieldErrors.membershipNo}
                  </p>
                )}
              </div>
            </div>

            {/* Photograph Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 text-center">
                Photograph
              </label>
              <label className="relative flex flex-col items-center justify-center w-full h-52 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-100/70 cursor-pointer overflow-hidden transition p-2">
                {photoPreview ? (
                  <>
                    <img
                      src={photoPreview}
                      alt="Player Preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setPhotoFile(null);
                        setPhotoPreview("");
                      }}
                      className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className="text-center space-y-1.5">
                    <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-400">
                      <Upload className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">Upload Photo</p>
                    <p className="text-[10px] text-slate-400">JPG/PNG (Max 2MB)</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleFileChange(e, "photo")}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* DOB & Aadhar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Date of Birth *
              </label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("dob")}`}
              />
              {fieldErrors.dob && (
                <p className="text-[11px] font-semibold text-rose-600 mt-1">
                  {fieldErrors.dob}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Aadhar No. *
              </label>
              <input
                type="text"
                name="aadharNo"
                maxLength={12}
                value={form.aadharNo}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    aadharNo: e.target.value.replace(/\D/g, ""),
                  }));
                  clearFieldError("aadharNo");
                }}
                placeholder="12-digit Aadhar Number"
                className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("aadharNo")}`}
              />
              {fieldErrors.aadharNo && (
                <p className="text-[11px] font-semibold text-rose-600 mt-1">
                  {fieldErrors.aadharNo}
                </p>
              )}
            </div>
          </div>

          {/* Mailing Address */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Mailing Address *
            </label>
            <textarea
              name="mailingAddress"
              rows={2}
              value={form.mailingAddress}
              onChange={handleChange}
              placeholder="Complete postal address with PIN code"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none resize-y ${inputBorder("mailingAddress")}`}
            />
            {fieldErrors.mailingAddress && (
              <p className="text-[11px] font-semibold text-rose-600 mt-1">
                {fieldErrors.mailingAddress}
              </p>
            )}
          </div>

          {/* Mobile & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Mobile No. *
              </label>
              <input
                type="text"
                name="mobile"
                maxLength={10}
                value={form.mobile}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    mobile: e.target.value.replace(/\D/g, ""),
                  }));
                  clearFieldError("mobile");
                }}
                placeholder="10-digit mobile number"
                className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("mobile")}`}
              />
              {fieldErrors.mobile && (
                <p className="text-[11px] font-semibold text-rose-600 mt-1">
                  {fieldErrors.mobile}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email Id *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@domain.com"
                className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm text-slate-900 focus:outline-none ${inputBorder("email")}`}
              />
              {fieldErrors.email && (
                <p className="text-[11px] font-semibold text-rose-600 mt-1">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          {/* Signature Upload + Chapter Chairman Endorsement */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-xl p-4 space-y-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800">
                Signature of Player
              </label>
              <label className="relative flex items-center justify-center h-20 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-100/70 cursor-pointer overflow-hidden transition px-3">
                {signPreview ? (
                  <>
                    <img
                      src={signPreview}
                      alt="Player Signature"
                      className="h-full object-contain py-1"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setSignFile(null);
                        setSignPreview("");
                      }}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-slate-500">
                    <Upload className="w-4 h-4" />
                    <span className="text-xs font-semibold">
                      Upload Signature (JPG/PNG, Max 2MB)
                    </span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleFileChange(e, "signature")}
                  className="hidden"
                />
              </label>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between space-y-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800">
                Chapter Chairman Endorsement
              </label>
              <input
                type="text"
                name="chairmanEndorsement"
                value={form.chairmanEndorsement}
                onChange={handleChange}
                placeholder="Forwarding Chapter Chairman Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <p className="text-[11px] text-slate-500">
              Note: Print copy requires physical signature & seal of Chapter Chairman for final verification.
            </p>

            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              {!isEdit && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-xs font-bold text-slate-700 cursor-pointer transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#d91c24] hover:bg-[#b7151c] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition shadow-sm"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>
                  {saving
                    ? "Submitting..."
                    : isEdit
                    ? "Update Player"
                    : "Submit Player Form"}
                </span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
