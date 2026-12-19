import { useRef, useState } from 'react';
import {
  ArrowLeft,
  Download,
  FileSpreadsheet,
  FolderSync,
  Upload,
  UserPlus,
  CheckCircle,
  Trash2,
  Search,
  Stethoscope,
  Megaphone,
  Settings,
  Users,
  Phone,
  MapPin,
  Calendar,
} from 'lucide-react';
import { SPECIALTIES_LIST } from '../../data/initialHospitalData';
import {
  downloadJsonFile,
  exportAppointmentsCsv,
  getLinkedFileName,
  importJsonFile,
  isFileSystemAccessSupported,
  linkLocalJsonFile,
} from '../../utils/localFileStore';

const STATUS_STYLE = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

const STATUS_LABEL = {
  all: 'All',
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
};

export default function AdminDashboard({
  data,
  onUpdateData,
  onCreateAppointment,
  onBackToSite,
  onLogout,
}) {
  const [tab, setTab] = useState('patients');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [fileStatusMsg, setFileStatusMsg] = useState('');
  const [linkedName, setLinkedName] = useState(() => getLinkedFileName());
  const fileInputRef = useRef(null);

  // Walk-in patient form state
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInVillage, setWalkInVillage] = useState('');
  const [walkInDept, setWalkInDept] = useState(SPECIALTIES_LIST[0].titleEn);

  // New doctor form state
  const [docNameEn, setDocNameEn] = useState('');
  const [docNameHi, setDocNameHi] = useState('');
  const [docDegree, setDocDegree] = useState('');
  const [docSpecEn, setDocSpecEn] = useState('');
  const [docTimingEn] = useState('Daily: 9:00 AM – 7:00 PM');

  async function handleLinkLocalFile() {
    try {
      const name = await linkLocalJsonFile(data);
      setLinkedName(name);
      setFileStatusMsg(`Linked to local file "${name}". All changes auto-save to disk.`);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setFileStatusMsg(err?.message || 'Unable to link local file.');
      }
    }
  }

  async function handleImportJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importJsonFile(file);
      onUpdateData(imported);
      setFileStatusMsg(`Loaded backup data from "${file.name}".`);
    } catch (err) {
      setFileStatusMsg(err?.message || 'Invalid backup file format.');
    }
    e.target.value = '';
  }

  function handleWalkInSubmit(e) {
    e.preventDefault();
    if (!walkInName.trim() || !walkInPhone.trim()) return;
    onCreateAppointment({
      patientName: walkInName.trim(),
      phone: walkInPhone.trim(),
      village: walkInVillage.trim() || 'Jhanjharpur',
      department: walkInDept,
      preferredDate: new Date().toISOString().split('T')[0],
      notes: 'Reception walk-in entry',
      source: 'Reception',
    });
    setWalkInName('');
    setWalkInPhone('');
    setWalkInVillage('');
  }

  function updateApptStatus(id, status) {
    const next = {
      ...data,
      appointments: data.appointments.map((a) => (a.id === id ? { ...a, status } : a)),
    };
    onUpdateData(next);
  }

  function deleteAppt(id) {
    const next = {
      ...data,
      appointments: data.appointments.filter((a) => a.id !== id),
    };
    onUpdateData(next);
  }

  function toggleDoctorAvailability(id) {
    const next = {
      ...data,
      doctors: data.doctors.map((d) =>
        d.id === id ? { ...d, available: !d.available } : d
      ),
    };
    onUpdateData(next);
  }

  function handleAddDoctor(e) {
    e.preventDefault();
    if (!docNameEn.trim() || !docDegree.trim()) return;
    const newDoc = {
      id: `doc-${Date.now()}`,
      nameEn: docNameEn.trim(),
      nameHi: docNameHi.trim() || docNameEn.trim(),
      degree: docDegree.trim(),
      specialtyEn: docSpecEn.trim() || 'Specialist Physician',
      specialtyHi: docSpecEn.trim() || 'Specialist Physician',
      timingEn: docTimingEn,
      timingHi: docTimingEn,
      available: true,
      pointsHi: [],
      pointsEn: [],
    };
    onUpdateData({ ...data, doctors: [...data.doctors, newDoc] });
    setDocNameEn('');
    setDocNameHi('');
    setDocDegree('');
    setDocSpecEn('');
  }

  function deleteDoctor(id) {
    onUpdateData({
      ...data,
      doctors: data.doctors.filter((d) => d.id !== id),
    });
  }

  function updateSetting(key, value) {
    onUpdateData({
      ...data,
      settings: { ...data.settings, [key]: value },
    });
  }

  const filteredAppointments = data.appointments.filter((a) => {
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      a.patientName?.toLowerCase().includes(q) ||
      a.phone?.toLowerCase().includes(q) ||
      a.village?.toLowerCase().includes(q) ||
      a.token?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const inputClass =
    'px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0e1d5b]/15 focus:border-[#0e1d5b]';

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-slate-900">
      {/* Admin Top Header */}
      <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#f4f6f9] hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              View Website
            </button>
            <img
              src="/images/healton-logo.jpg"
              alt="Healton Hospital"
              className="h-10 sm:h-11 w-auto object-contain shrink-0"
            />
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-[#0e1d5b]">
                Healton Hospital — Admin &amp; Reception Panel
              </h1>
              <p className="text-xs text-[#0f7b43] font-medium">
                {linkedName
                  ? `Auto-save active: ${linkedName}`
                  : 'Local storage active (use backup controls below to save a .json file)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-[#b91c1c] text-xs font-semibold cursor-pointer"
          >
            Lock Panel
          </button>
        </div>

        {/* Local File Storage Controls */}
        <div className="bg-[#f4f6f9] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center gap-2.5">
            {isFileSystemAccessSupported() && (
              <button
                type="button"
                onClick={handleLinkLocalFile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs font-semibold cursor-pointer"
              >
                <FolderSync className="w-4 h-4" />
                {linkedName ? `Linked: ${linkedName}` : 'Link Local File (Auto-Save)'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                downloadJsonFile(data);
                setFileStatusMsg('JSON backup file downloaded.');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Save Backup (.json)
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Import Backup (.json)
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => exportAppointmentsCsv(data.appointments)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-emerald-50 text-[#0f7b43] border border-emerald-300 text-xs font-semibold cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Export Patients (CSV)
            </button>

            {fileStatusMsg && (
              <span className="text-xs font-semibold text-[#0e1d5b] ml-auto">
                {fileStatusMsg}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1">
          {[
            { id: 'patients', label: `Appointments (${data.appointments.length})`, icon: Users },
            { id: 'doctors', label: `Doctors (${data.doctors.length})`, icon: Stethoscope },
            { id: 'notice', label: 'Announcement Bar', icon: Megaphone },
            { id: 'settings', label: 'Hospital Settings & PIN', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#0e1d5b] text-white border-[#0e1d5b]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: APPOINTMENTS */}
        {tab === 'patients' && (
          <div className="space-y-6">
            <form
              onSubmit={handleWalkInSubmit}
              className="bg-white rounded-xl border border-slate-200 p-5 space-y-4"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#0e1d5b]">
                <UserPlus className="w-4 h-4 text-[#0f7b43]" />
                Add Walk-in / Phone Appointment
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  type="text"
                  value={walkInName}
                  onChange={(e) => setWalkInName(e.target.value)}
                  placeholder="Patient Name *"
                  required
                  className={inputClass}
                />
                <input
                  type="tel"
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  placeholder="Mobile Number *"
                  required
                  className={inputClass}
                />
                <input
                  type="text"
                  value={walkInVillage}
                  onChange={(e) => setWalkInVillage(e.target.value)}
                  placeholder="Village / City"
                  className={inputClass}
                />
                <select
                  value={walkInDept}
                  onChange={(e) => setWalkInDept(e.target.value)}
                  className={inputClass}
                >
                  {SPECIALTIES_LIST.map((d) => (
                    <option key={d.id} value={d.titleEn}>
                      {d.titleEn}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold cursor-pointer"
                >
                  + Add Patient
                </button>
              </div>
            </form>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 sm:top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, mobile, village, or token ID..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-base sm:text-sm"
                />
              </div>
              <div className="flex overflow-x-auto no-scrollbar items-center gap-2 pb-1 sm:pb-0">
                {['all', 'pending', 'confirmed', 'completed'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer shrink-0 ${
                      statusFilter === st
                        ? 'bg-[#0e1d5b] text-white border-[#0e1d5b]'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {STATUS_LABEL[st]}
                  </button>
                ))}
              </div>
            </div>

            {/* Appointments List */}
            <div className="grid gap-3">
              {filteredAppointments.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-sm text-slate-500">
                  No appointments match your current filter.
                </div>
              ) : (
                filteredAppointments.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#f4f6f9] border border-slate-200 font-mono text-xs font-bold text-[#0e1d5b]">
                          {item.token}
                        </span>
                        <span className="font-bold text-base text-[#0e1d5b]">
                          {item.patientName}
                        </span>
                        <span
                          className={`text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded border ${
                            STATUS_STYLE[item.status] || STATUS_STYLE.pending
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <strong className="text-slate-800">{item.phone}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {item.village}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {item.preferredDate}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#0f7b43]">{item.department}</p>
                      {item.notes && (
                        <p className="text-xs text-slate-500">Note: {item.notes}</p>
                      )}
                    </div>

                    <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateApptStatus(item.id, 'confirmed')}
                        className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold cursor-pointer"
                      >
                        <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => updateApptStatus(item.id, 'completed')}
                        className="inline-flex items-center justify-center px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0f7b43] text-xs font-semibold cursor-pointer"
                      >
                        Complete
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteAppt(item.id)}
                        className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg hover:bg-red-50 text-[#b91c1c] text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 shrink-0" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: DOCTORS */}
        {tab === 'doctors' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddDoctor}
              className="bg-white rounded-xl border border-slate-200 p-5 space-y-4"
            >
              <h3 className="font-bold text-sm text-[#0e1d5b]">Add New Doctor</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  type="text"
                  value={docNameEn}
                  onChange={(e) => setDocNameEn(e.target.value)}
                  placeholder="Doctor Name (English) *"
                  required
                  className={inputClass}
                />
                <input
                  type="text"
                  value={docNameHi}
                  onChange={(e) => setDocNameHi(e.target.value)}
                  placeholder="Doctor Name (Hindi, optional)"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={docDegree}
                  onChange={(e) => setDocDegree(e.target.value)}
                  placeholder="Degree (e.g. M.B.B.S., M.D.) *"
                  required
                  className={inputClass}
                />
                <input
                  type="text"
                  value={docSpecEn}
                  onChange={(e) => setDocSpecEn(e.target.value)}
                  placeholder="Speciality"
                  className={inputClass}
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold cursor-pointer"
                >
                  + Add Doctor
                </button>
              </div>
            </form>

            <div className="grid sm:grid-cols-2 gap-4">
              {data.doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-[#0e1d5b]">{doc.nameEn}</p>
                    <p className="text-xs font-semibold text-[#0f7b43]">{doc.degree}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{doc.specialtyEn}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDoctorAvailability(doc.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        doc.available
                          ? 'bg-emerald-50 text-[#0f7b43] border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {doc.available ? 'Available' : 'On Leave'}
                    </button>
                    {doc.id !== 'doc-pawan' && (
                      <button
                        type="button"
                        onClick={() => deleteDoctor(doc.id)}
                        className="p-2 text-[#b91c1c] hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Remove doctor"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ANNOUNCEMENT BAR */}
        {tab === 'notice' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 max-w-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#0e1d5b]">Top Website Announcement Bar</h3>
              <button
                type="button"
                onClick={() => updateSetting('noticeActive', !data.settings.noticeActive)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  data.settings.noticeActive
                    ? 'bg-emerald-50 text-[#0f7b43] border border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                {data.settings.noticeActive ? 'Enabled (ON)' : 'Disabled (OFF)'}
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Notice Text (English)
              </label>
              <textarea
                rows="2"
                value={data.settings.noticeEn}
                onChange={(e) => updateSetting('noticeEn', e.target.value)}
                className={`w-full ${inputClass}`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Notice Text (Hindi)
              </label>
              <textarea
                rows="2"
                value={data.settings.noticeHi}
                onChange={(e) => updateSetting('noticeHi', e.target.value)}
                className={`w-full ${inputClass}`}
              />
            </div>
          </div>
        )}

        {/* TAB 4: SETTINGS */}
        {tab === 'settings' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 max-w-2xl">
            <h3 className="font-bold text-[#0e1d5b]">Hospital Contact &amp; Admin PIN</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Phone
                </label>
                <input
                  type="text"
                  value={data.settings.phone1}
                  onChange={(e) => updateSetting('phone1', e.target.value)}
                  className={`w-full ${inputClass}`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Secondary Phone
                </label>
                <input
                  type="text"
                  value={data.settings.phone2}
                  onChange={(e) => updateSetting('phone2', e.target.value)}
                  className={`w-full ${inputClass}`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={data.settings.email}
                  onChange={(e) => updateSetting('email', e.target.value)}
                  className={`w-full ${inputClass}`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin PIN
                </label>
                <input
                  type="text"
                  value={data.settings.adminPin}
                  onChange={(e) => updateSetting('adminPin', e.target.value)}
                  className={`w-full ${inputClass} font-bold`}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
