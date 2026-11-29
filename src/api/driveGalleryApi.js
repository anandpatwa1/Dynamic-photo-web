import { api } from './axios';
import axios from 'axios';

export const PUBLIC_API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:5100/api/v1' : 'https://apinew.duckdns.org/api/v1')
).replace(/\/$/, '');

/**
 * Public Axios instance (unauthenticated, never attaches auth token)
 */
const publicClient = axios.create({
  baseURL: `${PUBLIC_API_BASE}/public`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export const driveGalleryApi = {
  // ─── Protected Admin Endpoints ─────────────────────────────────────────────
  listGalleries: (params = {}) =>
    api.get('/drive-galleries', { params }).then((res) => res.data?.data || res.data),

  getGallery: (id) =>
    api.get(`/drive-galleries/${id}`).then((res) => res.data?.data || res.data),

  getAnalytics: (id) =>
    api.get(`/drive-galleries/${id}/analytics`).then((res) => res.data?.data || res.data),

  createGallery: (data) =>
    api.post('/drive-galleries', data).then((res) => res.data?.data || res.data),

  updateGallery: (id, data) =>
    api.put(`/drive-galleries/${id}`, data).then((res) => res.data?.data || res.data),

  deleteGallery: (id) =>
    api.delete(`/drive-galleries/${id}`).then((res) => res.data?.data || res.data),

  syncGallery: (id) =>
    api.post(`/drive-galleries/${id}/sync`).then((res) => res.data?.data || res.data),

  togglePublish: (id) =>
    api.patch(`/drive-galleries/${id}/publish`).then((res) => res.data?.data || res.data),

  duplicateGallery: (id) =>
    api.post(`/drive-galleries/${id}/duplicate`).then((res) => res.data?.data || res.data),

  validateFolder: (input) => {
    let payload = {};
    if (Array.isArray(input)) {
      payload = { driveFolderUrls: input };
    } else if (typeof input === 'object' && input !== null) {
      payload = input;
    } else {
      payload = { driveFolderUrl: input };
    }
    return api.post('/drive-galleries/validate-folder', payload).then((res) => res.data?.data || res.data);
  },

  checkSlug: (slug, excludeId = null) =>
    api.post('/drive-galleries/check-slug', { slug, excludeId }).then((res) => res.data?.data || res.data),

  // ─── Public Endpoints (No Auth Needed) ─────────────────────────────────────
  getPublicGallery: (slug, headers = {}) =>
    publicClient.get(`/drive-galleries/${slug}`, { headers }).then((res) => res.data?.data || res.data),

  trackDownload: (slug, payload = {}) =>
    publicClient.post(`/drive-galleries/${slug}/download-event`, payload).then((res) => res.data?.data || res.data).catch(() => {}),

  pingEngagement: (slug, payload = {}) =>
    publicClient.post(`/drive-galleries/${slug}/ping`, payload).then((res) => res.data?.data || res.data).catch(() => {}),
};

export function getOrCreateViewerId() {
  try {
    let viewerId = localStorage.getItem('dp_viewer_id');
    if (!viewerId) {
      viewerId = 'dp_v_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
      localStorage.setItem('dp_viewer_id', viewerId);
    }
    return viewerId;
  } catch {
    return 'dp_v_guest_' + Date.now().toString(36);
  }
}

export function getViewerAnalyticsHeaders() {
  const viewerId = getOrCreateViewerId();
  const screen = typeof window !== 'undefined' ? `${window.screen?.width || 0}x${window.screen?.height || 0}` : '';
  const referrer = typeof document !== 'undefined' ? document.referrer || '' : '';
  return {
    'x-viewer-id': viewerId,
    'x-viewer-screen': screen,
    'x-viewer-referrer': referrer,
  };
}

