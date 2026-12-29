import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { fetchRegions, createRegion, updateRegion } from '../api/region.api';
import { showSuccess, showError } from '../utils/sweetAlert';
import FormLoader from '../components/common/FormLoader';
import { useBusyLock } from '../context/BusyContext';

export default function RegionFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    regionId: '',
    name: '',
    code: '',
    representative: '',
    role: '',
    isHost: false,
    isActive: true,
  });
  const [loading, setLoading] = useState(isEdit && !location.state?.region);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useBusyLock(saving);

  useEffect(() => {
    if (!isEdit) return;

    const fillForm = (region) => {
      setForm({
        regionId: region.regionId || '',
        name: region.name || '',
        code: region.code || '',
        representative: region.representative || '',
        role: region.role || '',
        isHost: Boolean(region.isHost),
        isActive: region.isActive !== undefined ? Boolean(region.isActive) : true,
      });
    };

    if (location.state?.region) {
      fillForm(location.state.region);
      return;
    }

    const loadRegion = async () => {
      try {
        setLoading(true);
        const list = await fetchRegions();
        const found = list.find((r) => r._id === id);
        if (!found) {
          setError('Region not found');
          return;
        }
        fillForm(found);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load region');
      } finally {
        setLoading(false);
      }
    };

    loadRegion();
  }, [id, isEdit, location.state]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.regionId.trim()) {
      setError('Region ID is required');
      return;
    }
    if (!form.name.trim()) {
      setError('Region name is required');
      return;
    }
    if (!form.code.trim()) {
      setError('Region code is required');
      return;
    }

    const payload = {
      regionId: form.regionId.trim().toUpperCase(),
      name: form.name.trim(),
      code: form.code.trim(),
      representative: form.representative.trim(),
      role: form.role.trim(),
      isHost: form.isHost,
      isActive: form.isActive,
    };

    try {
      setSaving(true);
      if (isEdit) {
        await updateRegion(id, payload);
        showSuccess('Region Updated!', `${payload.name} has been updated.`);
      } else {
        await createRegion(payload);
        showSuccess('Region Added!', `${payload.name} is now live.`);
      }
      navigate('/regions');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save region';
      setError(msg);
      showError('Error', msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans w-full max-w-3xl mx-auto py-2">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => navigate('/regions')}
          disabled={saving}
          title="Back to Regions"
          aria-label="Back to Regions"
          className="mt-0.5 p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed text-[#0f3d8c] cursor-pointer transition shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div>
          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight">
            {isEdit ? 'Edit Region' : 'Add New Region'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isEdit
              ? 'Update regional chapter details.'
              : ''}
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
          Loading region details...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="relative bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5"
        >
          <FormLoader show={saving} text={isEdit ? 'Updating Region...' : 'Saving Region...'} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Region ID *
              </label>
              <input
                type="text"
                name="regionId"
                value={form.regionId}
                onChange={handleChange}
                placeholder="e.g. UP, PB, OTHER"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm uppercase text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Chapter Code *
              </label>
              <input
                type="text"
                name="code"
                value={form.code}
                onChange={handleChange}
                placeholder="e.g. ITPI-UP"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Region / Chapter Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Uttar Pradesh Regional Chapter (Host)"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Role / Designation
              </label>
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Sports Committee Member"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Representative(s)
              </label>
              <input
                type="text"
                name="representative"
                value={form.representative}
                onChange={handleChange}
                placeholder="e.g. TPr. Anoop Kumar Srivastava / TPr. Pushpendra Kumar"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="isHost"
                checked={form.isHost}
                onChange={handleChange}
                className="w-4 h-4 accent-[#0f3d8c] rounded cursor-pointer"
              />
              <span>Host Chapter</span>
            </label>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="isActive"
                checked={form.isActive}
                onChange={handleChange}
                className="w-4 h-4 accent-[#0f3d8c] rounded cursor-pointer"
              />
              <span>Active (Show in Registration Form)</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/regions')}
              disabled={saving}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Saving...' : isEdit ? 'Update Region' : 'Save Region'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
