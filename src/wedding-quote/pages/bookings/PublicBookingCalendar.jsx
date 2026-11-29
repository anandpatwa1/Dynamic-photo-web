import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar } from '../../components/Calendar';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatBookingDate(key) {
  if (!key) return '';
  const [y, m, d] = key.split('-').map(Number);
  return `${d} ${MONTH_NAMES[m - 1]} ${y}`;
}

export default function PublicBookingCalendar() {
  const { slug } = useParams();
  const now = new Date();
  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() + 1 });
  const [listMode, setListMode] = useState(false);
  const [pin, setPin] = useState('');
  const [credential, setCredential] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    setCredential('');
    setPin('');
    setData(null);
    setSelected([]);
  }, [slug]);

  useEffect(() => {
    if (!credential) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setData(null);

    const base = (
      import.meta.env.VITE_API_BASE_URL ||
      (import.meta.env.DEV ? 'http://localhost:5100/api/v1' : 'https://apinew.duckdns.org/api/v1')
    ).replace(/\/$/, '');

    fetch(`${base}/booking-calendar/${encodeURIComponent(slug)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        year: view.year,
        month: view.month,
        pin: credential,
        scope: 'all',
      }),
      signal: controller.signal,
    })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (!r.ok) {
          throw new Error(
            body.message ||
              (r.status === 429
                ? 'Too many attempts. Try again later.'
                : 'Could not open calendar')
          );
        }
        return body.data;
      })
      .then(setData)
      .catch((e) => {
        if (e.name !== 'AbortError') {
          setError(e.message);
          setCredential('');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [slug, credential, view.year, view.month]);

  const selectedKey = selected[0]
    ? `${selected[0].year}-${String(selected[0].month).padStart(2, '0')}-${String(selected[0].day).padStart(2, '0')}`
    : null;

  // Show selected date or all future/upcoming dates from today onwards
  const rows = (data?.bookings || [])
    .filter((b) => (selectedKey ? b.dateKey === selectedKey : b.dateKey >= todayKey))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  const sectionTitle = selectedKey
    ? `Bookings for ${formatBookingDate(selectedKey)}`
    : listMode
    ? 'All Upcoming Booked Dates'
    : 'Upcoming Booked Dates';

  return (
    <main className="min-h-screen bg-ink-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-ink-900">
          {data?.type?.name || 'Booking calendar'}
        </h1>
        <p className="mt-2 mb-6 text-sm text-ink-500">
          View booking dates and the date-wise list.
        </p>

        {!credential && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCredential(pin);
            }}
            className="max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow"
          >
            <label className="block text-sm font-semibold">
              4-digit PIN
              <input
                aria-label="4-digit PIN"
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4}"
                required
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                className="mt-2 block w-full rounded-lg border p-3 text-base"
              />
            </label>
            <button className="rounded-lg bg-brand-500 px-4 py-3 font-semibold text-white">
              Open calendar
            </button>
          </form>
        )}

        {error && (
          <p role="alert" className="mt-4 text-red-700">
            {error}
          </p>
        )}
        {loading && <p role="status">Loading calendar…</p>}

        {credential && (
          <>
            <button
              className="mb-4 text-sm underline text-ink-600 hover:text-ink-900"
              onClick={() => {
                setCredential('');
                setPin('');
                setData(null);
                setSelected([]);
              }}
            >
              Lock calendar
            </button>

            <div className="mb-4 flex gap-3">
              <button
                className="rounded-lg border bg-white px-3 py-2 text-sm font-medium"
                aria-pressed={!listMode}
                onClick={() => {
                  setListMode(false);
                  setSelected([]);
                }}
              >
                Calendar view
              </button>
              <button
                className="rounded-lg border bg-white px-3 py-2 text-sm font-medium"
                aria-pressed={listMode}
                onClick={() => {
                  setListMode(true);
                  setSelected([]);
                }}
              >
                List view — all upcoming
              </button>
            </div>

            <div className={listMode ? 'space-y-5' : 'grid gap-5 md:grid-cols-2'}>
              {!listMode && (
                <section className="rounded-2xl bg-white p-4 shadow">
                  <Calendar
                    view={view}
                    onViewChange={(v) => {
                      setView(v);
                      setSelected([]);
                    }}
                    selected={selected}
                    onToggle={(d) => setSelected((s) => (s[0]?.day === d.day ? [] : [d]))}
                    bookings={data?.bookings || []}
                    showSelectionOrder={false}
                  />
                </section>
              )}

              <section className="rounded-2xl bg-white p-5 shadow">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-ink-900">
                    {sectionTitle}
                  </h2>
                  {rows.length > 0 && !selectedKey && (
                    <span className="text-xs font-medium text-ink-500 bg-ink-100 px-2.5 py-0.5 rounded-full">
                      {rows.length} {rows.length === 1 ? 'date' : 'dates'}
                    </span>
                  )}
                </div>

                {selectedKey && (
                  <button
                    type="button"
                    className="mb-4 text-xs font-semibold text-brand-600 underline hover:text-brand-700 block"
                    onClick={() => setSelected([])}
                  >
                    ← Show all upcoming dates
                  </button>
                )}

                {!loading && !rows.length && (
                  <p className="text-sm text-ink-500 py-4">
                    {selectedKey
                      ? 'No bookings found on this date.'
                      : 'No upcoming bookings found after today.'}
                  </p>
                )}

                <ul className="space-y-2.5 max-h-[550px] overflow-y-auto pr-1">
                  {rows.map((b, idx) => (
                    <li
                      key={b._id || `${b.dateKey}-${idx}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-ink-100 bg-white p-3 hover:border-brand-300 transition-colors shadow-2xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full"
                          style={{ background: b.resolvedColor || '#3B82F6' }}
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-ink-900 text-sm">
                            {formatBookingDate(b.dateKey)}
                          </p>
                          {b.title && (
                            <p className="text-2xs text-ink-500 font-medium truncate mt-0.5">
                              {b.title}
                            </p>
                          )}
                        </div>
                      </div>
                      {b.typeName && (
                        <span className="text-3xs text-ink-500 font-medium bg-ink-50 px-2 py-0.5 rounded border border-ink-100 shrink-0">
                          {b.typeName}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
