import { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function AdminLogin({ expectedPin, onSuccess, onCancel }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (pin.trim() === String(expectedPin)) {
      onSuccess();
    } else {
      setError('Incorrect PIN. Please enter the valid admin PIN.');
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-sm p-8 space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0e1d5b] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Website
          </button>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f7b43] bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Portal
          </span>
        </div>

        <div className="text-center space-y-2">
          <img
            src="/images/healton-logo.jpg"
            alt="Healton Hospital"
            className="h-16 w-auto object-contain mx-auto mb-2"
          />
          <h1 className="font-display text-2xl font-bold text-[#0e1d5b]">
            Healton Hospital Admin
          </h1>
          <p className="text-xs text-slate-500">
            Enter your PIN to access reception &amp; hospital records (Default PIN: 1234)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-[#b91c1c] text-xs font-semibold text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Admin PIN
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              autoFocus
              className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-center text-lg tracking-widest font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0e1d5b]/15 focus:border-[#0e1d5b]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white font-semibold text-sm transition-colors cursor-pointer min-h-11"
          >
            Unlock Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
