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
  const [walkInDept, setWalkInDept] = useState(SPECIALTIES_LIST[0].titleHi);

  // New doctor form state
  const [docNameHi, setDocNameHi] = useState('');
  const [docNameEn, setDocNameEn] = useState('');
  const [docDegree, setDocDegree] = useState('');
  const [docSpecHi, setDocSpecHi] = useState('');
  const [docTimingHi] = useState('सुबह 9:00 – शाम 7:00');

  async function handleLinkLocalFile() {
    try {
      const name = await linkLocalJsonFile(data);
      setLinkedName(name);
      setFileStatusMsg(`कंप्यूटर फाइल "${name}" जुड़ गई है — अब हर बदलाव अपने आप सेव होगा।`);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setFileStatusMsg(err?.message || 'फाइल लिंक नहीं हो सकी।');
      }
    }
  }

  async function handleImportJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importJsonFile(file);
      onUpdateData(imported);
      setFileStatusMsg(`"${file.name}" से सारा डेटा सफलतापूर्वक लोड हो गया।`);
    } catch (err) {
      setFileStatusMsg(err?.message || 'गलत फाइल फॉर्मेट।');
    }
    e.target.value = '';
  }

  function handleWalkInSubmit(e) {
    e.preventDefault();
    if (!walkInName.trim() || !walkInPhone.trim()) return;
    onCreateAppointment({
      patientName: walkInName.trim(),
      phone: walkInPhone.trim(),
      village: walkInVillage.trim() || 'झंझारपुर',
      department: walkInDept,
      preferredDate: new Date().toISOString().split('T')[0],
      notes: 'रिसेप्शन एंट्री (Walk-in)',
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
    if (!docNameHi.trim() || !docDegree.trim()) return;
    const newDoc = {
      id: `doc-${Date.now()}`,
      nameHi: docNameHi.trim(),
      nameEn: docNameEn.trim() || docNameHi.trim(),
      degree: docDegree.trim(),
      specialtyHi: docSpecHi.trim() || 'विशेषज्ञ चिकित्सक',
      specialtyEn: docSpecHi.trim() || 'Specialist Physician',
      timingHi: docTimingHi.trim(),
      timingEn: docTimingHi.trim(),
      available: true,
      pointsHi: [],
      pointsEn: [],
    };
    onUpdateData({ ...data, doctors: [...data.doctors, newDoc] });
    setDocNameHi('');
    setDocNameEn('');
    setDocDegree('');
    setDocSpecHi('');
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Admin Top Header */}
      <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              वेबसाइट देखें
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#0e1d5b]">
                हिल्टन हॉस्पिटल — एडमिन एवं रिसेप्शन पैनल
              </h1>
              <p className="text-xs text-[#0f7b43] font-semibold">
                {linkedName
                  ? `🟢 ऑटो-सेव चालू: ${linkedName}`
                  : 'लोकल स्टोरेज चालू (बैकअप के लिए नीचे फाइल सेव करें)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="px-3.5 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold cursor-pointer"
          >
            लॉग आउट (Lock)
          </button>
        </div>

        {/* Local File Save / Load Controls Bar */}
        <div className="bg-emerald-50/70 border-t border-emerald-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center gap-2.5">
            {isFileSystemAccessSupported() && (
              <button
                type="button"
                onClick={handleLinkLocalFile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs font-bold cursor-pointer"
              >
                <FolderSync className="w-4 h-4" />
                {linkedName ? `फाइल जुड़ी है: ${linkedName}` : 'कंप्यूटर फाइल से जोड़ें (Auto-Save)'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                downloadJsonFile(data);
                setFileStatusMsg('JSON बैकअप फाइल डाउनलोड हो गई है।');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              डेटा फाइल सेव करें (.json)
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              पुरानी फाइल खोलें (.json)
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-[#0f7b43] border border-emerald-300 text-xs font-bold cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              मरीज लिस्ट डाउनलोड करें (Excel .csv)
            </button>

            {fileStatusMsg && (
              <span className="text-xs font-bold text-[#0e1d5b] ml-auto">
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
            { id: 'patients', label: `मरीज व पर्ची (${data.appointments.length})`, icon: Users },
            { id: 'doctors', label: `डॉक्टर (${data.doctors.length})`, icon: Stethoscope },
            { id: 'notice', label: 'सूचना बैनर', icon: Megaphone },
            { id: 'settings', label: 'अस्पताल सेटिंग्स व पिन', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer shrink-0 ${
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

        {/* TAB 1: PATIENTS */}
        {tab === 'patients' && (
          <div className="space-y-6">
            {/* Walk-in Quick Add */}
            <form
              onSubmit={handleWalkInSubmit}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4"
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#0e1d5b]">
                <UserPlus className="w-4 h-4 text-[#0f7b43]" />
                रिसेप्शन से नया मरीज जोड़ें (Walk-in / Phone Entry)
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  type="text"
                  value={walkInName}
                  onChange={(e) => setWalkInName(e.target.value)}
                  placeholder="मरीज का नाम *"
                  required
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <input
                  type="tel"
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  placeholder="मोबाइल नंबर *"
                  required
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <input
                  type="text"
                  value={walkInVillage}
                  onChange={(e) => setWalkInVillage(e.target.value)}
                  placeholder="गाँव / पता"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <select
                  value={walkInDept}
                  onChange={(e) => setWalkInDept(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                >
                  {SPECIALTIES_LIST.map((d) => (
                    <option key={d.id} value={d.titleHi}>
                      {d.titleHi}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-bold cursor-pointer"
                >
                  + मरीज जोड़ें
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
                  placeholder="नाम, मोबाइल, गाँव या टोकन नंबर खोजें..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-base sm:text-sm"
                />
              </div>
              <div className="flex overflow-x-auto no-scrollbar items-center gap-2 pb-1 sm:pb-0">
                {['all', 'pending', 'confirmed', 'completed'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer shrink-0 ${
                      statusFilter === st
                        ? 'bg-[#0e1d5b] text-white border-[#0e1d5b]'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {st === 'all'
                      ? 'सभी'
                      : st === 'pending'
                        ? 'नया (Pending)'
                        : st === 'confirmed'
                          ? 'पक्का (Confirmed)'
                          : 'पूरा (Completed)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Appointments List */}
            <div className="grid gap-3">
              {filteredAppointments.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 font-mono text-xs font-extrabold text-[#0e1d5b]">
                        {item.token}
                      </span>
                      <span className="font-bold text-base text-[#0e1d5b]">
                        {item.patientName}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          STATUS_STYLE[item.status] || STATUS_STYLE.pending
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">
                      📞 <strong>{item.phone}</strong> • 📍 {item.village} • 📅{' '}
                      {item.preferredDate}
                    </p>
                    <p className="text-xs font-semibold text-[#0f7b43]">{item.department}</p>
                    {item.notes && (
                      <p className="text-xs text-slate-500">नोट: {item.notes}</p>
                    )}
                  </div>

                  <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateApptStatus(item.id, 'confirmed')}
                      className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      पक्का करें
                    </button>
                    <button
                      type="button"
                      onClick={() => updateApptStatus(item.id, 'completed')}
                      className="inline-flex items-center justify-center px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0f7b43] text-xs font-bold cursor-pointer"
                    >
                      दिखा लिया
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteAppt(item.id)}
                      className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg hover:bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 shrink-0" />
                      हटाएं
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DOCTORS */}
        {tab === 'doctors' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddDoctor}
              className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4"
            >
              <h3 className="font-bold text-sm text-[#0e1d5b]">नए डॉक्टर जोड़ें</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  type="text"
                  value={docNameHi}
                  onChange={(e) => setDocNameHi(e.target.value)}
                  placeholder="डॉक्टर का नाम (हिंदी) *"
                  required
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <input
                  type="text"
                  value={docNameEn}
                  onChange={(e) => setDocNameEn(e.target.value)}
                  placeholder="Doctor Name (English)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <input
                  type="text"
                  value={docDegree}
                  onChange={(e) => setDocDegree(e.target.value)}
                  placeholder="डिग्री (जैसे M.B.B.S., M.D.) *"
                  required
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <input
                  type="text"
                  value={docSpecHi}
                  onChange={(e) => setDocSpecHi(e.target.value)}
                  placeholder="विभाग (जैसे स्त्री रोग)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#0f7b43] text-white text-sm font-bold cursor-pointer"
                >
                  + डॉक्टर जोड़ें
                </button>
              </div>
            </form>

            <div className="grid sm:grid-cols-2 gap-4">
              {data.doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-[#0e1d5b]">{doc.nameHi}</p>
                    <p className="text-xs font-semibold text-[#0f7b43]">{doc.degree}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{doc.specialtyHi}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDoctorAvailability(doc.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        doc.available
                          ? 'bg-emerald-50 text-[#0f7b43] border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {doc.available ? 'उपलब्ध (ON)' : 'अवकाश (OFF)'}
                    </button>
                    {doc.id !== 'doc-pawan' && (
                      <button
                        type="button"
                        onClick={() => deleteDoctor(doc.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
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

        {/* TAB 3: NOTICE BANNER */}
        {tab === 'notice' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 max-w-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#0e1d5b]">वेबसाइट के ऊपर चलने वाली सूचना पट्टी</h3>
              <button
                type="button"
                onClick={() => updateSetting('noticeActive', !data.settings.noticeActive)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  data.settings.noticeActive
                    ? 'bg-emerald-100 text-[#0f7b43]'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {data.settings.noticeActive ? 'चालू है (ON)' : 'बंद है (OFF)'}
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                सूचना (हिंदी में)
              </label>
              <textarea
                rows="2"
                value={data.settings.noticeHi}
                onChange={(e) => updateSetting('noticeHi', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Notice (in English)
              </label>
              <textarea
                rows="2"
                value={data.settings.noticeEn}
                onChange={(e) => updateSetting('noticeEn', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>
        )}

        {/* TAB 4: SETTINGS */}
        {tab === 'settings' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 max-w-2xl">
            <h3 className="font-bold text-[#0e1d5b]">अस्पताल संपर्क और एडमिन पिन</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">फ़ोन नंबर 1</label>
                <input
                  type="text"
                  value={data.settings.phone1}
                  onChange={(e) => updateSetting('phone1', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">फ़ोन नंबर 2</label>
                <input
                  type="text"
                  value={data.settings.phone2}
                  onChange={(e) => updateSetting('phone2', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ईमेल (Email)</label>
                <input
                  type="email"
                  value={data.settings.email}
                  onChange={(e) => updateSetting('email', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  नया एडमिन पिन (Admin PIN)
                </label>
                <input
                  type="text"
                  value={data.settings.adminPin}
                  onChange={(e) => updateSetting('adminPin', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
