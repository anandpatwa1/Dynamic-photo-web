import { useState, useEffect, useCallback } from 'react';
import {
  Eye,
  Users,
  Download,
  Clock,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  Share2,
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  MapPin,
  Maximize2,
  Calendar,
  Layers,
  MessageCircle,
  Instagram,
  Compass,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { driveGalleryApi } from '@/api/driveGalleryApi';

function formatDuration(seconds = 0) {
  const s = Math.round(Number(seconds) || 0);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const remSec = s % 60;
  if (m < 60) {
    return remSec > 0 ? `${m}m ${remSec}s` : `${m}m`;
  }
  const h = Math.floor(m / 60);
  const remMin = m % 60;
  return `${h}h ${remMin}m`;
}

function timeAgo(dateString) {
  if (!dateString) return 'Just now';
  const diffMs = Date.now() - new Date(dateString).getTime();
  const diffSec = Math.max(0, Math.floor(diffMs / 1000));
  if (diffSec < 45) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}h ago`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  return new Date(dateString).toLocaleDateString();
}

function getDeviceIcon(deviceType = '') {
  const d = String(deviceType).toLowerCase();
  if (d === 'desktop') return <Monitor className="w-4 h-4 text-blue-500" />;
  if (d === 'tablet') return <Tablet className="w-4 h-4 text-amber-500" />;
  return <Smartphone className="w-4 h-4 text-emerald-500" />;
}

function getAppBadge(appSource = '') {
  const a = String(appSource).toLowerCase();
  if (a.includes('whatsapp')) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-3xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
        <MessageCircle className="w-3 h-3" /> WhatsApp
      </span>
    );
  }
  if (a.includes('instagram')) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-3xs font-medium bg-pink-50 text-pink-700 border border-pink-200">
        <Instagram className="w-3 h-3" /> Instagram
      </span>
    );
  }
  if (a.includes('facebook')) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-3xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
        Facebook
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-3xs font-medium bg-ink-100 text-ink-700">
      <Globe className="w-3 h-3" /> Browser
    </span>
  );
}

export function DriveGalleryAnalyticsModal({ open, onClose, gallery }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const galleryId = gallery?._id;

  const fetchAnalytics = useCallback(async () => {
    if (!galleryId) return;
    try {
      setLoading(true);
      const res = await driveGalleryApi.getAnalytics(galleryId);
      setData(res);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load gallery analytics');
    } finally {
      setLoading(false);
    }
  }, [galleryId]);

  useEffect(() => {
    if (open && galleryId) {
      fetchAnalytics();
    } else {
      setData(null);
    }
  }, [open, galleryId, fetchAnalytics]);

  const handleCopyLink = () => {
    if (!gallery?.slug) return;
    const url = `${window.location.origin}/gallery/${gallery.slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success('Gallery link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const summary = data?.summary || {
    totalViews: gallery?.analytics?.views || 0,
    uniqueViewers: gallery?.analytics?.uniqueViews || 0,
    downloads: gallery?.analytics?.downloads || 0,
    avgDurationSeconds: 0,
    totalLightboxOpens: 0,
    lastViewedAt: gallery?.analytics?.lastViewedAt || null,
  };

  const breakdowns = data?.breakdowns || {};
  const recentViewers = data?.recentViewers || [];

  const publicUrl = gallery?.slug ? `/gallery/${gallery.slug}` : null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="2xl"
      title={
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-ink-900 truncate">
            {gallery?.title || 'Gallery'} Analytics
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-normal shrink-0">
            Live Insights
          </span>
        </div>
      }
      description={
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500 mt-1">
          {gallery?.clientNames && <span>Client: {gallery.clientNames}</span>}
          {gallery?.clientNames && <span>•</span>}
          <span className="font-mono text-ink-600">/gallery/{gallery?.slug}</span>
        </div>
      }
      headerActions={
        <div className="flex items-center gap-1.5 mr-2">
          <Button
            variant="ghost"
            size="xs"
            icon={RefreshCw}
            onClick={fetchAnalytics}
            disabled={loading}
            className={loading ? 'animate-spin' : ''}
            title="Refresh analytics data"
          />
          {publicUrl && (
            <>
              <Button
                variant="outline"
                size="xs"
                icon={copied ? Check : Copy}
                onClick={handleCopyLink}
              >
                {copied ? 'Copied' : 'Copy Link'}
              </Button>
              <Button
                as="a"
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="xs"
                icon={ExternalLink}
              >
                View
              </Button>
            </>
          )}
        </div>
      }
    >
      <div className="p-4 sm:p-6 space-y-6 overflow-y-auto max-h-[75vh]">
        {/* Top 4 KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-blue-50/70 to-blue-100/30 border border-blue-100">
            <div className="flex items-center justify-between text-blue-600 mb-1.5">
              <span className="text-2xs font-semibold uppercase tracking-wider text-blue-700">Total Views</span>
              <Eye className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-ink-900">{summary.totalViews}</div>
            <p className="text-3xs text-ink-500 mt-0.5">Overall gallery openings</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-emerald-50/70 to-emerald-100/30 border border-emerald-100">
            <div className="flex items-center justify-between text-emerald-600 mb-1.5">
              <span className="text-2xs font-semibold uppercase tracking-wider text-emerald-700">Unique Viewers</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-ink-900">{summary.uniqueViewers}</div>
            <p className="text-3xs text-ink-500 mt-0.5">Distinct devices / guests</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-purple-50/70 to-purple-100/30 border border-purple-100">
            <div className="flex items-center justify-between text-purple-600 mb-1.5">
              <span className="text-2xs font-semibold uppercase tracking-wider text-purple-700">Downloads</span>
              <Download className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-ink-900">{summary.downloads}</div>
            <p className="text-3xs text-ink-500 mt-0.5">High-res photos saved</p>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-amber-50/70 to-amber-100/30 border border-amber-100">
            <div className="flex items-center justify-between text-amber-600 mb-1.5">
              <span className="text-2xs font-semibold uppercase tracking-wider text-amber-700">Avg Time Spent</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-ink-900">{formatDuration(summary.avgDurationSeconds)}</div>
            <p className="text-3xs text-ink-500 mt-0.5">
              {summary.totalLightboxOpens > 0 ? `${summary.totalLightboxOpens} photo clicks` : 'Per guest session'}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-ink-200">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            Audience & Tech Breakdown
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('viewers')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'viewers'
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            <span>Recent Viewers Log</span>
            <span className="px-1.5 py-0.2 rounded-full text-3xs bg-ink-100 text-ink-600 font-mono">
              {recentViewers.length}
            </span>
          </button>
        </div>

        {/* Tab 1: Overview Breakdown */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Devices Card */}
              <div className="p-4 rounded-xl border border-ink-100 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-ink-900 flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-brand-600" /> Devices Used
                  </h4>
                  <span className="text-3xs text-ink-400">Visitor Hardware</span>
                </div>
                <div className="space-y-2.5">
                  {(breakdowns.devices || []).length > 0 ? (
                    breakdowns.devices.map((d) => {
                      const total = summary.uniqueViewers || 1;
                      const pct = Math.min(100, Math.round((d.count / total) * 100));
                      return (
                        <div key={d.name} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="capitalize font-medium text-ink-700 flex items-center gap-1.5">
                              {getDeviceIcon(d.name)} {d.name}
                            </span>
                            <span className="text-ink-500 font-mono text-3xs">
                              {d.count} ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-ink-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-brand-500 rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-xs text-ink-400 py-2">No device logs available yet.</p>
                  )}
                </div>
              </div>

              {/* Traffic / App Source Card */}
              <div className="p-4 rounded-xl border border-ink-100 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-ink-900 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-brand-600" /> Traffic & Sharing App
                  </h4>
                  <span className="text-3xs text-ink-400">Where they came from</span>
                </div>
                <div className="space-y-2">
                  {(breakdowns.appSources || []).length > 0 ? (
                    breakdowns.appSources.map((app) => (
                      <div
                        key={app.name}
                        className="flex items-center justify-between p-2 rounded-lg bg-ink-50/60 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          {getAppBadge(app.name)}
                          <span className="text-ink-800 font-medium text-2xs">{app.name}</span>
                        </div>
                        <span className="font-mono font-semibold text-ink-900 text-xs">{app.count} views</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-ink-400 py-2">No traffic source recorded yet.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Top Geographic Locations */}
              <div className="p-4 rounded-xl border border-ink-100 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-ink-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-brand-600" /> Top Visitor Cities
                  </h4>
                  <span className="text-3xs text-ink-400">Location Estimate</span>
                </div>
                <div className="space-y-2">
                  {(breakdowns.cities || []).length > 0 ? (
                    breakdowns.cities.slice(0, 5).map((c) => (
                      <div
                        key={c.name}
                        className="flex items-center justify-between py-1 border-b border-ink-100 last:border-0 text-xs"
                      >
                        <span className="text-ink-700 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {c.name}
                        </span>
                        <span className="font-mono text-ink-900 font-semibold text-2xs">{c.count} visitors</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-ink-400 py-2">No location data captured yet.</p>
                  )}
                </div>
              </div>

              {/* Operating Systems & Browsers */}
              <div className="p-4 rounded-xl border border-ink-100 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-ink-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-brand-600" /> Operating Systems & Browsers
                  </h4>
                  <span className="text-3xs text-ink-400">Software Environment</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {(breakdowns.operatingSystems || []).map((os) => (
                    <span
                      key={os.name}
                      className="px-2.5 py-1 rounded-lg bg-ink-50 border border-ink-200 text-ink-800 text-xs flex items-center gap-1.5"
                    >
                      <span className="font-semibold">{os.name}:</span> {os.count}
                    </span>
                  ))}
                  {(breakdowns.browsers || []).map((b) => (
                    <span
                      key={b.name}
                      className="px-2.5 py-1 rounded-lg bg-ink-50 border border-ink-200 text-ink-600 text-2xs flex items-center gap-1.5"
                    >
                      <span>{b.name}:</span> {b.count}
                    </span>
                  ))}
                  {(!breakdowns.operatingSystems || breakdowns.operatingSystems.length === 0) && (
                    <p className="text-xs text-ink-400">No OS or browser data captured yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Recent Viewers Activity Table */}
        {activeTab === 'viewers' && (
          <div className="border border-ink-200 rounded-xl overflow-hidden bg-white">
            {recentViewers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-ink-50 border-b border-ink-200 text-3xs font-semibold text-ink-500 uppercase tracking-wider">
                      <th className="py-2.5 px-3">Last Active</th>
                      <th className="py-2.5 px-3">Device & App</th>
                      <th className="py-2.5 px-3">Location</th>
                      <th className="py-2.5 px-3 text-center">Visits</th>
                      <th className="py-2.5 px-3 text-center">Duration</th>
                      <th className="py-2.5 px-3 text-right">Downloads</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100 text-xs">
                    {recentViewers.map((viewer, idx) => {
                      const dev = viewer.device || {};
                      const loc = viewer.location || {};
                      const eng = viewer.engagement || {};
                      const locationStr = loc.city
                        ? `${loc.city}, ${loc.region || loc.country || ''}`
                        : 'Indore, MP';

                      return (
                        <tr key={viewer._id || viewer.viewerId || idx} className="hover:bg-ink-50/50 transition-colors">
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <span className="font-medium text-ink-900 block text-2xs">
                              {timeAgo(viewer.lastViewedAt)}
                            </span>
                            <span className="text-3xs text-ink-400">
                              {viewer.lastViewedAt ? new Date(viewer.lastViewedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                            </span>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center gap-2">
                              {getDeviceIcon(dev.type)}
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-semibold text-ink-800 text-2xs">
                                    {dev.os || 'Unknown OS'}
                                  </span>
                                  {dev.appSource && dev.appSource !== 'Direct / Browser' && (
                                    getAppBadge(dev.appSource)
                                  )}
                                </div>
                                <span className="text-3xs text-ink-400 block font-mono">
                                  {dev.browser || 'Browser'} {dev.screenResolution ? `• ${dev.screenResolution}` : ''}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-2xs text-ink-700 whitespace-nowrap">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-ink-400 shrink-0" />
                              <span className="truncate max-w-[140px]">{locationStr}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-center">
                            <span className="inline-block px-2 py-0.5 rounded-full text-3xs font-mono font-bold bg-ink-100 text-ink-800">
                              {eng.visitCount || 1}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-2xs text-ink-700">
                            {formatDuration(eng.durationSeconds || 0)}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            {eng.photosDownloaded > 0 ? (
                              <span className="inline-flex items-center gap-1 text-2xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                                <Download className="w-3 h-3" /> {eng.photosDownloaded}
                              </span>
                            ) : (
                              <span className="text-3xs text-ink-400">-</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-ink-500 space-y-2">
                <Users className="w-8 h-8 text-ink-300 mx-auto" />
                <p className="text-xs font-semibold text-ink-700">No visitor records yet</p>
                <p className="text-3xs text-ink-400 max-w-sm mx-auto">
                  When clients or guests open the gallery or view photos, their anonymous visit stats and download actions will appear here in real time.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
