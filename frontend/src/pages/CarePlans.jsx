import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { getCarePlans, createCarePlan, updateCarePlan, deleteCarePlan } from '../services/carePlan.service';
import { getAppointments } from '../services/appointment.service';
import { HeartPulse, Plus, Search, Edit2, Trash2, ShieldAlert, CheckCircle2, X } from 'lucide-react';

export const CarePlans = () => {
  const [plans, setPlans] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState({
    appointment_id: '',
    treatment_plan: '',
    therapy_recommendation: '',
    lifestyle_recommendation: '',
    care_status: 'Active'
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
      console.warn('[CarePlans] Could not fetch appointments dropdown:', e.message);
    }
  };

  const fetchCarePlans = useCallback(async (page = 1, searchQuery = '', status = '') => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getCarePlans({ page, limit: 10, search: searchQuery, status });
      setPlans(res.data || []);
      if (res.pagination) {
        setPagination(res.pagination);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to fetch care plans');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointmentsList();
    fetchCarePlans(1, search, statusFilter);
  }, [fetchCarePlans, search, statusFilter]);

  const handleOpenAddModal = () => {
    setEditingRecord(null);
    setFormData({
      appointment_id: appointments[0]?.appointment_id || '',
      treatment_plan: '',
      therapy_recommendation: '',
      lifestyle_recommendation: '',
      care_status: 'Active'
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingRecord(item);
    setFormData({
      appointment_id: item.appointment_id || '',
      treatment_plan: item.treatment_plan || '',
      therapy_recommendation: item.therapy_recommendation || '',
      lifestyle_recommendation: item.lifestyle_recommendation || '',
      care_status: item.care_status || 'Active'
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
        await updateCarePlan(editingRecord.care_plan_id, formData);
        setSuccessMsg('Care plan updated successfully!');
      } else {
        await createCarePlan(formData);
        setSuccessMsg('Care plan created successfully!');
      }
      setIsModalOpen(false);
      fetchCarePlans(pagination.page, search, statusFilter);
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
      await deleteCarePlan(deletingId);
      setSuccessMsg('Care plan soft-deleted successfully!');
      setDeletingId(null);
      fetchCarePlans(pagination.page, search, statusFilter);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to delete care plan');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active</span>;
      case 'Completed':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">Completed</span>;
      case 'Discontinued':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700">Discontinued</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-400">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-rose-400" />
            Care Plans
          </h1>
          <p className="text-sm text-slate-400 mt-1">Long-term mental health treatment strategies, psychotherapy regimens, and lifestyle modifications</p>
        </div>
        <Button onClick={handleOpenAddModal} variant="primary" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Care Plan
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
        <div className="mb-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by treatment plan or therapy recommendation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 w-full md:w-auto"
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Discontinued">Discontinued</option>
          </select>
        </div>

        {loading ? (
          <Loader message="Loading care plans..." />
        ) : plans.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-sm font-medium">No care plans recorded.</p>
            <p className="text-slate-500 text-xs mt-1">Click 'Create Care Plan' after completing clinical notes.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-[#0b0f19] text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">Attending Doctor</th>
                  <th className="p-3">Treatment Plan</th>
                  <th className="p-3">Therapy Regimen</th>
                  <th className="p-3">Lifestyle</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {plans.map((p) => (
                  <tr key={p.care_plan_id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-semibold text-slate-100">{p.patient_name}</td>
                    <td className="p-3">
                      <div className="font-medium text-slate-200">{p.doctor_name}</div>
                      <div className="text-xs text-slate-400">{p.doctor_specialization}</div>
                    </td>
                    <td className="p-3 text-xs text-slate-300 max-w-xs truncate">{p.treatment_plan}</td>
                    <td className="p-3 text-xs text-slate-300 max-w-xs truncate">{p.therapy_recommendation}</td>
                    <td className="p-3 text-xs text-slate-400 max-w-xs truncate">{p.lifestyle_recommendation || 'N/A'}</td>
                    <td className="p-3">{getStatusBadge(p.care_status)}</td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 text-slate-400 hover:text-blue-400 rounded hover:bg-slate-800"
                          title="Edit Care Plan"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingId(p.care_plan_id)}
                          className="p-1.5 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800"
                          title="Delete Care Plan"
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
                  onClick={() => fetchCarePlans(pagination.page - 1, search, statusFilter)}
                >
                  Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => fetchCarePlans(pagination.page + 1, search, statusFilter)}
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
                {editingRecord ? 'Edit Care Plan' : 'Create Care Plan'}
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
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Treatment Plan *</label>
                <textarea
                  rows="3"
                  placeholder="Detail primary clinical treatment plan..."
                  value={formData.treatment_plan}
                  onChange={(e) => setFormData({ ...formData, treatment_plan: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Therapy Recommendation *</label>
                <textarea
                  rows="2"
                  placeholder="Psychotherapy schedule, CBT, group therapy, etc..."
                  value={formData.therapy_recommendation}
                  onChange={(e) => setFormData({ ...formData, therapy_recommendation: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Care Plan Status *</label>
                  <select
                    value={formData.care_status}
                    onChange={(e) => setFormData({ ...formData, care_status: e.target.value })}
                    className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="Discontinued">Discontinued</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Lifestyle Recommendations</label>
                  <input
                    type="text"
                    placeholder="Diet, sleep, exercise advice..."
                    value={formData.lifestyle_recommendation}
                    onChange={(e) => setFormData({ ...formData, lifestyle_recommendation: e.target.value })}
                    className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  {editingRecord ? 'Save Changes' : 'Create Care Plan'}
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
              This care plan will be soft-deleted (`is_deleted = true`).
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
