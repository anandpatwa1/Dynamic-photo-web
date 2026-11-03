/** Page-independent queue. Each request saves one photo before the next starts. */
export function createPortfolioUploadQueue(upload) {
  let jobs = [];
  let running = false;
  let nextId = 0;
  const listeners = new Set();
  const savedListeners = new Set();
  const emit = () => { jobs = [...jobs]; listeners.forEach(listener => listener()); };

  async function run() {
    if (running) return;
    running = true;
    try {
      let job;
      while ((job = jobs.find(entry => entry.status === 'queued'))) {
        job.status = 'uploading';
        emit();
        while (job.pending.length) {
          const entry = job.pending.shift();
          job.filename = entry.file.name;
          emit();
          try {
            const { item } = await upload(job.portfolioId, entry);
            job.done += 1;
            savedListeners.forEach(listener => listener(item));
          } catch (error) {
            job.failed.push({ entry, message: error?.response?.data?.message || error.message || 'Upload failed' });
          }
          emit();
        }
        job.status = job.failed.length ? 'failed' : 'complete';
        job.filename = '';
        emit();
      }
    } finally { running = false; }
  }

  return {
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    onSaved(listener) { savedListeners.add(listener); return () => savedListeners.delete(listener); },
    getSnapshot: () => jobs,
    enqueue({ portfolioId, title, entries }) {
      if (!entries.length) return;
      jobs.push({ id: ++nextId, portfolioId, title, pending: [...entries], failed: [], total: entries.length, done: 0, status: 'queued' });
      emit();
      void run();
    },
    retry(id) {
      const job = jobs.find(entry => entry.id === id);
      if (job?.status !== 'failed') return;
      job.pending = job.failed.map(failure => failure.entry);
      job.failed = [];
      job.status = 'queued';
      emit();
      void run();
    },
    dismiss(id) {
      jobs = jobs.filter(job => job.id !== id || ['queued', 'uploading'].includes(job.status));
      emit();
    },
  };
}

// Keep unsaved form fields intact when background media arrives.
export function mergePortfolioGallery(current, saved) {
  if (!current || current._id !== saved._id) return current;
  return {
    ...current,
    gallery: saved.gallery,
    albums: (current.albums || []).map(album => {
      const updated = saved.albums?.find(entry => entry._id === album._id);
      return updated ? { ...album, gallery: updated.gallery } : album;
    }),
  };
}
