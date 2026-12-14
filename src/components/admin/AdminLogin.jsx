import { useState } from 'react';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function AdminLogin({ expectedPin, onSuccess, onCancel }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (pin.trim() === String(expectedPin)) {
      onSuccess();
    } else {
      setError('गलत पिन! कृपया सही एडमिन पिन डालें। (Incorrect PIN)');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-lg p-8 space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#0e1d5b] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            वेबसाइट पर वापस जाएं
          </button>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0f7b43] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin
          </span>
        </div>

        <div className="text-center space-y-2">
          <div className="h-14 w-14 rounded-2xl bg-[#0e1d5b] text-emerald-300 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#0e1d5b]">
            हिल्टन हॉस्पिटल — एडमिन पैनल
          </h1>
          <p className="text-xs text-slate-500">
            रिसेप्शन और डेटा प्रबंधन के लिए पिन दर्ज करें (Default PIN: 1234)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              एडमिन पिन (Admin PIN)
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              autoFocus
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-center text-lg tracking-widest font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white font-bold text-sm transition-colors cursor-pointer"
          >
            एडमिन पैनल खोलें (Unlock)
          </button>
        </form>
      </div>
    </div>
  );
}
