'use client';

import { useState, useTransition } from 'react';
import { addSermon } from '@/app/actions/addSermon';
import { CheckCircle2, AlertCircle, Loader2, Upload } from 'lucide-react';

export const revalidate = 180; // Refreshes automatically every 3 minutes (180 seconds)

export default function SermonAdminApp() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const result = await addSermon(formData);
      if (result.success) {
        setStatus({ type: 'success', message: 'Sermon published! It will appear on the website shortly.' });
        form.reset();
      } else {
        setStatus({ type: 'error', message: result.error || 'Something went wrong.' });
      }
    });
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
          Publish Sermon
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          All Saints&apos; Church Admin App
        </p>

        {status && (
          <div
            className={`mb-5 p-4 rounded-xl text-sm flex items-center gap-2 border ${
              status.type === 'success'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800'
                : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-400 dark:border-red-800'
            }`}
          >
            {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{status.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              Sermon Title *
            </label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g. Walking in Grace"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                Speaker *
              </label>
              <input
                type="text"
                name="speaker"
                required
                placeholder="e.g. Pastor Name"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                Date *
              </label>
              <input
                type="date"
                name="date"
                required
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              YouTube / Audio Link
            </label>
            <input
              type="url"
              name="videoUrl"
              placeholder="https://youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              Short Summary / Notes
            </label>
            <textarea
              name="notes"
              rows={3}
              placeholder="Optional Bible passage or summary..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
              Admin Password *
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-700 hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Upload size={18} />
                Publish Sermon
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}