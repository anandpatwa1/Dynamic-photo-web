import { useEffect, useSyncExternalStore } from 'react';
import { portfolioUploads } from '@/services/portfolioUploads';

export function PortfolioUploadStatus() {
  const jobs = useSyncExternalStore(portfolioUploads.subscribe, portfolioUploads.getSnapshot);
  const active = jobs.some(job => ['queued', 'uploading'].includes(job.status));
  useEffect(() => {
    if (!active) return;
    const warn = event => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [active]);
  if (!jobs.length) return null;
  return (
    <aside aria-label="Portfolio uploads" className="fixed bottom-4 right-4 z-[70] max-h-[40vh] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-ink-200 bg-white p-4 shadow-xl">
      <p className="text-sm font-semibold">Photo uploads</p>
      {active && <p className="mt-1 text-xs text-ink-500">You can work in other sections. Keep this browser tab open.</p>}
      {jobs.map(job => (
        <div key={job.id} className="mt-3 space-y-1 border-t border-ink-100 pt-2">
          <p className="truncate text-sm font-medium">{job.title}</p>
          <p role="status" className="text-xs text-ink-600">{job.done} / {job.total} saved{job.status === 'queued' ? ' · Waiting' : job.status === 'complete' ? ' · Complete' : job.status === 'failed' ? ` · ${job.failed.length} failed` : ' · Uploading…'}</p>
          <progress className="h-2 w-full accent-amber-600" value={job.done + job.failed.length} max={job.total} aria-label={`${job.title} upload progress`} />
          {job.filename && <p className="truncate text-xs text-ink-500">{job.filename}</p>}
          {job.status === 'failed' && <><p className="text-xs text-red-600">{job.failed[0].entry.file.name}: {job.failed[0].message}</p><button className="text-xs underline" onClick={() => portfolioUploads.retry(job.id)}>Retry failed photos</button></>}
          {['complete', 'failed'].includes(job.status) && <button className="ml-3 text-xs underline" onClick={() => portfolioUploads.dismiss(job.id)}>Dismiss</button>}
        </div>
      ))}
    </aside>
  );
}
