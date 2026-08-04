import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getClinicalNotes, createClinicalNote, updateClinicalNote, deleteClinicalNote } from '../services/clinicalNotes.service';
import { getAppointments } from '../services/appointment.service';
import { FileText, Plus, Search, Edit2, Trash2, ShieldAlert, CheckCircle2, X } from 'lucide-react';

export const ClinicalNotes = () => {
  const [notes, setNotes] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState({
    appointment_id: '',
    observations: '',
    recommendations: '',
    consultation_notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  // Delete State
  const [deletingId, setDeletingId] = useState(null);

  const fetchAppointmentsList = async () => {
    try {
      const res = await getAppointments({ limit: 100 });
      setAppointments(res.data || []);
    } catch (e) {
      console.warn('[ClinicalNotes] Could not fetch appointments dropdown:', e.message);
    }
  };

  const fetchClinicalNotes = useCallback(async (page = 1, searchQuery = '') => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getClinicalNotes({ page, limit: 10, search: searchQuery });
      setNotes(res.data || []);
      if (res.pagination) {
        setPagination(res.pagination);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to fetch clinical notes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointmentsList();
    fetchClinicalNotes(1, search);
  }, [fetchClinicalNotes, search]);

  const handleOpenAddModal = () => {
    setEditingRecord(null);
    setFormData({
      appointment_id: appointments[0]?.appointment_id || '',
      observations: '',
      recommendations: '',
      consultation_notes: ''
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingRecord(item);
    setFormData({
      appointment_id: item.appointment_id || '',
      observations: item.observations || '',
      recommendations: item.recommendations || '',
      consultation_notes: item.consultation_notes || ''
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.appointment_id) {
      setFormError('Please select a valid appointment.');
      return;
    }
    setSubmitting(true);
    setFormError(null);

    try {
      if (editingRecord) {
        await updateClinicalNote(editingRecord.note_id, formData);
        setSuccessMsg('Clinical note updated successfully!');
      } else {
        await createClinicalNote(formData);
        setSuccessMsg('Clinical note recorded successfully!');
      }
      setIsModalOpen(false);
      fetchClinicalNotes(pagination.page, search);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      const msgs = err.response?.data?.errors;
      setFormError(serverMsg || (msgs ? msgs.join(', ') : 'Operation failed'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingId) return;
    try {
      await deleteClinicalNote(deletingId);
      setSuccessMsg('Clinical note soft-deleted successfully!');
      setDeletingId(null);
      fetchClinicalNotes(pagination.page, search);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to delete clinical note');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <FileText className="w-6 h-6 text-teal-400" />
            Clinical Notes
          </h1>
          <p className="text-sm text-slate-400 mt-1">Doctor observations, consultation notes, and therapeutic recommendations</p>
        </div>
        <Button onClick={handleOpenAddModal} variant="primary" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Clinical Note
        </Button>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Datatable Card */}
      <Card>
        <div className="mb-4 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by observations, recommendations, or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {loading ? (
          <Loader message="Loading clinical notes..." />
        ) : notes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-sm font-medium">No clinical notes recorded.</p>
            <p className="text-slate-500 text-xs mt-1">Click 'Add Clinical Note' after completing an assessment.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-[#0b0f19] text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">Attending Doctor</th>
                  <th className="p-3">Observations</th>
                  <th className="p-3">Recommendations</th>
                  <th className="p-3">Summary</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {notes.map((n) => (
                  <tr key={n.note_id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-semibold text-slate-100">{n.patient_name}</td>
                    <td className="p-3">
                      <div className="font-medium text-slate-200">{n.doctor_name}</div>
                      <div className="text-xs text-slate-400">{n.doctor_specialization}</div>
                    </td>
                    <td className="p-3 text-xs text-slate-300 max-w-xs truncate">{n.observations}</td>
                    <td className="p-3 text-xs text-slate-300 max-w-xs truncate">{n.recommendations}</td>
                    <td className="p-3 text-xs text-slate-400 max-w-xs truncate">{n.consultation_notes}</td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(n)}
                          className="p-1.5 text-slate-400 hover:text-blue-400 rounded hover:bg-slate-800"
                          title="Edit Note"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingId(n.note_id)}
                          className="p-1.5 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800"
                          title="Delete Note"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination Controls */}
            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Page {pagination.page} of {pagination.totalPages || 1} ({pagination.total} records)</span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page <= 1}
                  onClick={() => fetchClinicalNotes(pagination.page - 1, search)}
                >
                  Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => fetchClinicalNotes(pagination.page + 1, search)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-6 bg-[#131b2e] border-slate-800 relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-slate-100">
                {editingRecord ? 'Edit Clinical Note' : 'Record Clinical Note'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 mb-4 rounded bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Select Appointment *</label>
                <select
                  value={formData.appointment_id}
                  onChange={(e) => setFormData({ ...formData, appointment_id: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Appointment...</option>
                  {appointments.map(a => (
                    <option key={a.appointment_id} value={a.appointment_id}>
                      {a.patient_name} - {a.doctor_name} ({a.appointment_date})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Clinical Observations *</label>
                <textarea
                  rows="3"
                  placeholder="Detail physical, motor, and psychological observations during appointment..."
                  value={formData.observations}
                  onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Clinical Recommendations *</label>
                <textarea
                  rows="3"
                  placeholder="Detail proposed therapeutic interventions or lifestyle recommendations..."
                  value={formData.recommendations}
                  onChange={(e) => setFormData({ ...formData, recommendations: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Consultation Summary Notes *</label>
                <textarea
                  rows="2"
                  placeholder="Summary consultation notes..."
                  value={formData.consultation_notes}
                  onChange={(e) => setFormData({ ...formData, consultation_notes: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  {editingRecord ? 'Save Changes' : 'Record Clinical Note'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Soft Delete Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-sm p-6 text-center">
            <ShieldAlert className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-100 mb-1">Confirm Soft Delete</h3>
            <p className="text-xs text-slate-400 mb-6">
              This clinical note will be soft-deleted (`is_deleted = true`).
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => setDeletingId(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDeleteConfirm}>
                Soft Delete
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
