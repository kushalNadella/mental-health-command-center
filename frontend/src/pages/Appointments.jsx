import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Loader } from '../components/Loader';
import { getAppointments, createAppointment, updateAppointment, deleteAppointment } from '../services/appointment.service';
import { getPatients } from '../services/patient.service';
import { getDoctors } from '../services/doctor.service';
import { Calendar, Plus, Search, Edit2, Trash2, ShieldAlert, CheckCircle2, X, Clock, AlertTriangle } from 'lucide-react';

export const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAppt, setEditingAppt] = useState(null);
  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    appointment_date: '',
    appointment_time: '10:00',
    status: 'Scheduled',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  // Delete / Cancel Dialog
  const [deletingId, setDeletingId] = useState(null);

  const fetchDependencies = async () => {
    try {
      const [pRes, dRes] = await Promise.all([
        getPatients({ limit: 100 }),
        getDoctors({ limit: 100 })
      ]);
      setPatients(pRes.data || []);
      setDoctors(dRes.data || []);
    } catch (err) {
      console.warn('[Appointments Dependencies Warning]', err.message);
    }
  };

  const fetchAppointments = useCallback(async (page = 1, searchQuery = '', status = '') => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getAppointments({ page, limit: 10, search: searchQuery, status });
      setAppointments(res.data || []);
      if (res.pagination) {
        setPagination(res.pagination);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to fetch appointments list');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDependencies();
    fetchAppointments(1, search, statusFilter);
  }, [fetchAppointments, search, statusFilter]);

  const handleOpenAddModal = async () => {
    setEditingAppt(null);
    let pList = patients;
    let dList = doctors;
    if (pList.length === 0 || dList.length === 0) {
      await fetchDependencies();
      pList = patients;
      dList = doctors;
    }
    setFormData({
      patient_id: pList[0]?.patient_id || '',
      doctor_id: dList[0]?.doctor_id || '',
      appointment_date: new Date().toISOString().split('T')[0],
      appointment_time: '10:00',
      status: 'Scheduled',
      notes: ''
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (appt) => {
    setEditingAppt(appt);
    setFormData({
      patient_id: appt.patient_id || '',
      doctor_id: appt.doctor_id || '',
      appointment_date: appt.appointment_date ? appt.appointment_date.split('T')[0] : '',
      appointment_time: appt.appointment_time || '10:00',
      status: appt.status || 'Scheduled',
      notes: appt.notes || ''
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.patient_id || !formData.doctor_id) {
      setFormError('Please select both a valid patient and attending doctor.');
      return;
    }
    setSubmitting(true);
    setFormError(null);

    try {
      if (editingAppt) {
        await updateAppointment(editingAppt.appointment_id, formData);
        setSuccessMsg('Appointment details updated successfully!');
      } else {
        await createAppointment(formData);
        setSuccessMsg('Appointment booked successfully!');
      }
      setIsModalOpen(false);
      fetchAppointments(pagination.page, search, statusFilter);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      if (err.response?.status === 409 || err.response?.data?.errorType === 'SCHEDULE_CONFLICT') {
        setFormError(`Schedule Conflict: ${err.response?.data?.message}`);
      } else {
        const msgs = err.response?.data?.errors;
        setFormError(msgs ? msgs.join(', ') : (err.response?.data?.message || 'Operation failed'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingId) return;
    try {
      await deleteAppointment(deletingId);
      setSuccessMsg('Appointment cancelled and soft-deleted successfully!');
      setDeletingId(null);
      fetchAppointments(pagination.page, search, statusFilter);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to cancel appointment');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Scheduled':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">Scheduled</span>;
      case 'In Progress':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">In Progress</span>;
      case 'Completed':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Completed</span>;
      case 'Cancelled':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">Cancelled</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-400">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-400" />
            Clinical Appointments
          </h1>
          <p className="text-sm text-slate-400 mt-1">Schedule and manage patient clinical consultations with doctor schedule conflict validation</p>
        </div>
        <Button onClick={handleOpenAddModal} variant="primary" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Book Appointment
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

      {/* Filters & Datatable */}
      <Card>
        <div className="mb-4 flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by notes or status..."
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
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {loading ? (
          <Loader message="Loading appointment schedule..." />
        ) : appointments.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-sm font-medium">No appointments scheduled.</p>
            <p className="text-slate-500 text-xs mt-1">Click 'Book Appointment' to schedule a consultation.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-[#0b0f19] text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Attending Doctor</th>
                  <th className="p-3">Date & Time</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Clinical Notes</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {appointments.map((a) => (
                  <tr key={a.appointment_id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-semibold text-slate-100">{a.patient_name}</td>
                    <td className="p-3">
                      <div className="font-medium text-slate-200">{a.doctor_name}</div>
                      <div className="text-xs text-slate-400">{a.doctor_specialization}</div>
                    </td>
                    <td className="p-3 font-mono text-xs">
                      <div className="text-slate-200">{a.appointment_date ? new Date(a.appointment_date).toLocaleDateString() : 'N/A'}</div>
                      <div className="text-slate-400">{a.appointment_time}</div>
                    </td>
                    <td className="p-3">{getStatusBadge(a.status)}</td>
                    <td className="p-3 text-xs text-slate-400 max-w-xs truncate">{a.notes || 'No notes provided'}</td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(a)}
                          className="p-1.5 text-slate-400 hover:text-blue-400 rounded hover:bg-slate-800"
                          title="Edit Appointment"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingId(a.appointment_id)}
                          className="p-1.5 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800"
                          title="Cancel Appointment"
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
              <span>Page {pagination.page} of {pagination.totalPages || 1} ({pagination.total} appointments)</span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page <= 1}
                  onClick={() => fetchAppointments(pagination.page - 1, search, statusFilter)}
                >
                  Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => fetchAppointments(pagination.page + 1, search, statusFilter)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Add / Edit Appointment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-6 bg-[#131b2e] border-slate-800 relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-slate-100">
                {editingAppt ? 'Edit Appointment Details' : 'Book Clinical Appointment'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 mb-4 rounded bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Select Patient *</label>
                <select
                  value={formData.patient_id}
                  onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Patient...</option>
                  {patients.map(p => (
                    <option key={p.patient_id} value={p.patient_id}>
                      {p.full_name} ({p.phone_number})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Select Doctor *</label>
                <select
                  value={formData.doctor_id}
                  onChange={(e) => setFormData({ ...formData, doctor_id: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Doctor...</option>
                  {doctors.map(d => (
                    <option key={d.doctor_id} value={d.doctor_id}>
                      {d.full_name} - {d.specialization} ({d.availability_status})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Appointment Date *"
                  type="date"
                  value={formData.appointment_date}
                  onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
                  required
                />
                <Input
                  label="Time Slot *"
                  type="time"
                  value={formData.appointment_time}
                  onChange={(e) => setFormData({ ...formData, appointment_time: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Appointment Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-300 uppercase tracking-wider">Clinical Intake Notes</label>
                <textarea
                  rows="3"
                  placeholder="Enter initial symptoms or consultation notes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-[#0b0f19] border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  {editingAppt ? 'Save Changes' : 'Confirm Booking'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-sm p-6 text-center">
            <ShieldAlert className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-100 mb-1">Confirm Cancellation</h3>
            <p className="text-xs text-slate-400 mb-6">
              This appointment will be marked as Cancelled and soft-deleted. Doctor's schedule slot will be freed.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => setDeletingId(null)}>
                Keep Appointment
              </Button>
              <Button variant="danger" onClick={handleDeleteConfirm}>
                Cancel & Soft Delete
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
