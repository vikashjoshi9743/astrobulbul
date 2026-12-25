import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useFestivalOffers } from '@/src/contexts/FestivalOffersContext';
import {
  getIstDateString,
  type FestivalPlacement,
} from '@/src/data/festivalOffersConfig';
import {
  adminLogin,
  adminLogout,
  checkAdminSession,
  createAdminFestival,
  deleteAdminFestival,
  fetchAdminFestivals,
  toggleFestivalPublish,
  updateAdminFestival,
  uploadFestivalImage,
  type AdminUserSummary,
  type ApiFestivalOffer,
  type FestivalOfferPayload,
} from '@/src/lib/festivalsApi';
import { useDialogAccessibility } from '@/src/hooks/useDialogAccessibility';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';

const ALL_PLACEMENTS: Array<{ id: FestivalPlacement; label: string }> = [
  { id: 'strip', label: 'Top Strip' },
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'services', label: 'Services' },
  { id: 'loveMatch', label: 'Love Match' },
  { id: 'panchang', label: 'Panchang' },
  { id: 'stories', label: 'Stories' },
  { id: 'guides', label: 'Guides' },
  { id: 'locations', label: 'Countries & Cities' },
  { id: 'introModal', label: 'Intro Popup' },
];

type CampaignStatus = 'live' | 'scheduled' | 'expired' | 'draft';

function getCampaignStatus(offer: ApiFestivalOffer, todayIst: string): CampaignStatus {
  if (!offer.is_published) return 'draft';
  if (todayIst < offer.start_date) return 'scheduled';
  if (todayIst > offer.end_date) return 'expired';
  return 'live';
}

const STATUS_BADGES: Record<CampaignStatus, { label: string; className: string }> = {
  live: {
    label: 'Live Now',
    className: 'bg-[#E6F4EC] text-[#1B6B46] border-[#1B6B46]/35',
  },
  scheduled: {
    label: 'Scheduled',
    className: 'bg-[#FBF2DF] text-[#9A6E1C] border-[#C89535]/45',
  },
  expired: {
    label: 'Expired',
    className: 'bg-[#F5ECEA] text-[#7A3E36] border-[#B85A14]/35',
  },
  draft: {
    label: 'Draft',
    className: 'bg-[#EFEAF5] text-[#4A3B63] border-[#5A4B75]/30',
  },
};

function createEmptyForm(todayIst: string): FestivalOfferPayload {
  return {
    festival_name_en: '',
    festival_name_hi: '',
    title_en: '',
    title_hi: '',
    subtitle_en: '',
    subtitle_hi: '',
    image_url: '',
    start_date: todayIst,
    end_date: todayIst,
    placements: ['strip', 'home', 'services'],
    priority: 0,
    is_published: false,
  };
}

function toFormPayload(row: ApiFestivalOffer): FestivalOfferPayload {
  return {
    festival_name_en: row.festival_name_en,
    festival_name_hi: row.festival_name_hi ?? '',
    title_en: row.title_en ?? '',
    title_hi: row.title_hi ?? '',
    subtitle_en: row.subtitle_en ?? '',
    subtitle_hi: row.subtitle_hi ?? '',
    image_url: row.image_url ?? '',
    start_date: row.start_date,
    end_date: row.end_date,
    placements: [...row.placements],
    priority: row.priority,
    is_published: row.is_published,
  };
}

function normalizePayloadForApi(form: FestivalOfferPayload): FestivalOfferPayload {
  const clean = (v: string | null) => (v && v.trim().length > 0 ? v.trim() : null);
  return {
    festival_name_en: form.festival_name_en.trim(),
    festival_name_hi: clean(form.festival_name_hi),
    title_en: clean(form.title_en),
    title_hi: clean(form.title_hi),
    subtitle_en: clean(form.subtitle_en),
    subtitle_hi: clean(form.subtitle_hi),
    image_url: clean(form.image_url),
    start_date: form.start_date.trim(),
    end_date: form.end_date.trim(),
    placements: form.placements,
    priority: Number.isFinite(Number(form.priority)) ? Math.round(Number(form.priority)) : 0,
    is_published: Boolean(form.is_published),
  };
}

export function AdminFestivalsPage() {
  const { refresh: refreshPublicOffers } = useFestivalOffers();

  useDocumentTitle(
    'Festival Manager | ASTRO AARADHYA',
    'Private festival campaign manager.',
    { lang: 'en', robots: 'noindex, nofollow' }
  );

  // Enforce noindex meta explicitly on mount/unmount as an extra guardrail.
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const prevContent = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
    return () => {
      if (meta && prevContent !== null) {
        meta.setAttribute('content', prevContent);
      }
    };
  }, []);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [admin, setAdmin] = useState<AdminUserSummary | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Festival list state
  const [festivals, setFestivals] = useState<ApiFestivalOffer[]>([]);
  const [todayIst, setTodayIst] = useState<string>(() => getIstDateString());
  const [listLoading, setListLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | CampaignStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Editor state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FestivalOfferPayload>(() =>
    createEmptyForm(getIstDateString())
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [togglingId, setTogglingId] = useState<number | null>(null);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<ApiFestivalOffer | null>(null);
  const [deleting, setDeleting] = useState(false);
  const deleteDialogRef = useRef<HTMLDivElement>(null);

  const handleCloseDelete = useCallback(() => {
    if (!deleting) setDeleteTarget(null);
  }, [deleting]);

  useDialogAccessibility(Boolean(deleteTarget), handleCloseDelete, deleteDialogRef);

  const loadAdminList = useCallback(async () => {
    setListLoading(true);
    try {
      const data = await fetchAdminFestivals();
      setFestivals(data.festivals);
      setTodayIst(data.todayIst);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdmin(null);
        setFestivals([]);
        setNotice({ type: 'error', text: 'Your session expired. Please sign in again.' });
      } else {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'Could not load festival offers.',
        });
      }
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const user = await checkAdminSession();
        if (!active) return;
        setAdmin(user);
        if (user) {
          await loadAdminList();
        }
      } finally {
        if (active) setCheckingAuth(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [loadAdminList]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError(null);
    if (!loginEmail.trim() || !loginPassword) {
      setLoginError('Please enter both email and password.');
      return;
    }
    setLoginLoading(true);
    try {
      const user = await adminLogin(loginEmail.trim(), loginPassword);
      setAdmin(user);
      setLoginPassword('');
      setNotice(null);
      await loadAdminList();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await adminLogout();
    } finally {
      setAdmin(null);
      setFestivals([]);
      setEditorOpen(false);
      setEditingId(null);
      setNotice(null);
    }
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm(createEmptyForm(todayIst));
    setEditorOpen(true);
    setNotice(null);
  };

  const openEditForm = (offer: ApiFestivalOffer) => {
    setEditingId(offer.id);
    setForm(toFormPayload(offer));
    setEditorOpen(true);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const togglePlacement = (placement: FestivalPlacement) => {
    setForm((prev) => {
      const exists = prev.placements.includes(placement);
      return {
        ...prev,
        placements: exists
          ? prev.placements.filter((p) => p !== placement)
          : [...prev.placements, placement],
      };
    });
  };

  const handleImageFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploading(true);
    setNotice(null);
    try {
      const uploaded = await uploadFestivalImage(file);
      setForm((prev) => ({ ...prev, image_url: uploaded.url }));
      setNotice({
        type: 'success',
        text: `Image uploaded (${Math.round(uploaded.size / 1024)} KB). Remember to click Save.`,
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdmin(null);
        setNotice({ type: 'error', text: 'Your session expired. Please sign in again.' });
      } else {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'Image upload failed.',
        });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(null);

    if (!form.festival_name_en.trim()) {
      setNotice({ type: 'error', text: 'English Festival Name is required.' });
      return;
    }
    if (!form.start_date || !form.end_date || form.end_date < form.start_date) {
      setNotice({ type: 'error', text: 'End date must be on or after start date.' });
      return;
    }
    if (form.image_url && form.image_url.trim() && !form.image_url.trim().startsWith('https://')) {
      setNotice({ type: 'error', text: 'Image URL must start with https:// or be empty.' });
      return;
    }

    setSaving(true);
    try {
      const payload = normalizePayloadForApi(form);
      if (editingId === null) {
        const created = await createAdminFestival(payload);
        setFestivals((prev) => [created, ...prev]);
        setNotice({ type: 'success', text: `Created "${created.festival_name_en}".` });
      } else {
        const updated = await updateAdminFestival(editingId, payload);
        setFestivals((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
        setNotice({ type: 'success', text: `Updated "${updated.festival_name_en}".` });
      }
      setEditorOpen(false);
      setEditingId(null);
      await refreshPublicOffers();
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdmin(null);
        setNotice({ type: 'error', text: 'Your session expired. Please sign in again.' });
      } else {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'Could not save festival offer.',
        });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (offer: ApiFestivalOffer) => {
    setTogglingId(offer.id);
    setNotice(null);
    try {
      const nextState = !offer.is_published;
      const updated = await toggleFestivalPublish(offer.id, nextState);
      setFestivals((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setNotice({
        type: 'success',
        text: `"${updated.festival_name_en}" is now ${updated.is_published ? 'Published' : 'Unpublished (Draft)'}.`,
      });
      await refreshPublicOffers();
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdmin(null);
        setNotice({ type: 'error', text: 'Your session expired. Please sign in again.' });
      } else {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'Could not update publish status.',
        });
      }
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setNotice(null);
    try {
      await deleteAdminFestival(deleteTarget.id);
      setFestivals((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      if (editingId === deleteTarget.id) {
        setEditorOpen(false);
        setEditingId(null);
      }
      setNotice({ type: 'success', text: `Deleted "${deleteTarget.festival_name_en}".` });
      setDeleteTarget(null);
      await refreshPublicOffers();
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdmin(null);
        setDeleteTarget(null);
        setNotice({ type: 'error', text: 'Your session expired. Please sign in again.' });
      } else {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'Could not delete festival offer.',
        });
      }
    } finally {
      setDeleting(false);
    }
  };

  const counts = useMemo(() => {
    const out = { all: festivals.length, live: 0, scheduled: 0, expired: 0, draft: 0 };
    for (const item of festivals) {
      out[getCampaignStatus(item, todayIst)] += 1;
    }
    return out;
  }, [festivals, todayIst]);

  const filteredFestivals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return festivals.filter((item) => {
      if (filterStatus !== 'all' && getCampaignStatus(item, todayIst) !== filterStatus) {
        return false;
      }
      if (!q) return true;
      return (
        item.festival_name_en.toLowerCase().includes(q) ||
        (item.festival_name_hi ?? '').toLowerCase().includes(q) ||
        (item.title_en ?? '').toLowerCase().includes(q) ||
        (item.title_hi ?? '').toLowerCase().includes(q)
      );
    });
  }, [festivals, filterStatus, searchQuery, todayIst]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#FCF7ED] text-[#231936] flex items-center justify-center p-6">
        <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9A6E1C]">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>Checking admin session…</span>
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#241937] via-[#2B1F42] to-[#1A112A] flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-[#C89535]/50 bg-[#FFFDF9] p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-2 text-center">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-[#241937] border border-[#C89535]/60 flex items-center justify-center text-[#E6C272]">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A6E1C]">
              ASTRO AARADHYA · PRIVATE ADMIN
            </p>
            <h1 className="font-editorial text-2xl font-semibold text-[#231936]">
              Festival Manager Login
            </h1>
            <p className="text-xs text-[#6E6178]">
              Sign in with your administrator credentials to manage banners.
            </p>
          </div>

          {(loginError || notice?.type === 'error') && (
            <div
              role="alert"
              className="rounded-xl border border-[#B85A14]/45 bg-[#FBF2DF] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#231936]"
            >
              {loginError || notice?.text}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full h-11 rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-3.5 text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-11 rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-3.5 text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full h-11 rounded-xl bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] disabled:opacity-60 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {loginLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{loginLoading ? 'Signing in…' : 'Sign In'}</span>
            </button>
          </form>

          <div className="pt-2 text-center border-t border-[#C89535]/20">
            <Link
              to={ROUTES.home}
              className="text-xs font-medium text-[#9A6E1C] hover:text-[#231936] transition-colors"
            >
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF7ED] text-[#231936]">
      {/* Header Bar */}
      <header className="sticky top-0 z-30 border-b border-[#C89535]/40 bg-[#241937] text-[#FCF7ED]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sparkles className="w-5 h-5 text-[#E6C272] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h1 className="font-editorial text-lg font-semibold leading-tight truncate">
                Festival Manager
              </h1>
              <p className="text-[11px] text-[#E6C272] truncate">
                {admin.email} · IST Date: {todayIst}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadAdminList}
              disabled={listLoading}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full border border-[#E6C272]/40 bg-[#352650] text-[#FCF7ED] hover:border-[#E6C272] text-xs font-medium cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${listLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <Link
              to={ROUTES.home}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full border border-[#E6C272]/40 bg-[#352650] text-[#FCF7ED] hover:border-[#E6C272] text-xs font-medium"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-[#E6C272] text-[#241937] hover:bg-[#F3D895] text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Global Feedback Banner */}
        {notice && (
          <div
            role={notice.type === 'error' ? 'alert' : 'status'}
            className={`rounded-xl border px-4 py-3 text-sm font-medium flex items-center justify-between gap-3 ${
              notice.type === 'success'
                ? 'border-[#1B6B46]/35 bg-[#E6F4EC] text-[#1B6B46]'
                : 'border-[#B85A14]/45 bg-[#FBF2DF] text-[#7A3E36]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {notice.type === 'success' && (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{notice.text}</span>
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss message"
              className="p-1 rounded hover:bg-black/5 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Editor Form Panel */}
        {editorOpen && (
          <section
            aria-labelledby="festival-editor-heading"
            className="rounded-2xl border border-[#C89535]/50 bg-[#FFFDF9] p-5 sm:p-7 shadow-sm space-y-5"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#C89535]/20">
              <h2
                id="festival-editor-heading"
                className="font-editorial text-xl sm:text-2xl font-semibold text-[#231936]"
              >
                {editingId === null ? 'Add New Festival Offer' : `Edit Festival #${editingId}`}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditorOpen(false);
                  setEditingId(null);
                }}
                aria-label="Close editor"
                className="p-2 rounded-full border border-[#C89535]/35 text-[#231936] hover:bg-[#F5EAD5] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* Bilingual Names */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-name-en" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Festival Name (English) *
                  </label>
                  <input
                    id="f-name-en"
                    type="text"
                    required
                    maxLength={255}
                    value={form.festival_name_en}
                    onChange={(e) => setForm((p) => ({ ...p, festival_name_en: e.target.value }))}
                    placeholder="e.g., Diwali 2027 Special"
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f-name-hi" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Festival Name (Hindi)
                  </label>
                  <input
                    id="f-name-hi"
                    type="text"
                    maxLength={255}
                    value={form.festival_name_hi ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, festival_name_hi: e.target.value }))}
                    placeholder="जैसे: दीपावली 2027 विशेष"
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm font-hindi focus:border-[#241937] focus:outline-none"
                  />
                </div>
              </div>

              {/* Bilingual Titles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-title-en" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Banner Headline (English)
                  </label>
                  <input
                    id="f-title-en"
                    type="text"
                    maxLength={500}
                    value={form.title_en ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, title_en: e.target.value }))}
                    placeholder="Welcome Light & Clarity"
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f-title-hi" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Banner Headline (Hindi)
                  </label>
                  <input
                    id="f-title-hi"
                    type="text"
                    maxLength={500}
                    value={form.title_hi ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, title_hi: e.target.value }))}
                    placeholder="स्पष्टता और शुभ शुरुआत"
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm font-hindi focus:border-[#241937] focus:outline-none"
                  />
                </div>
              </div>

              {/* Bilingual Subtitles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-sub-en" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Description (English)
                  </label>
                  <textarea
                    id="f-sub-en"
                    rows={3}
                    maxLength={2000}
                    value={form.subtitle_en ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, subtitle_en: e.target.value }))}
                    className="w-full rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] p-3 text-sm focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f-sub-hi" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Description (Hindi)
                  </label>
                  <textarea
                    id="f-sub-hi"
                    rows={3}
                    maxLength={2000}
                    value={form.subtitle_hi ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, subtitle_hi: e.target.value }))}
                    className="w-full rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] p-3 text-sm font-hindi focus:border-[#241937] focus:outline-none"
                  />
                </div>
              </div>

              {/* Dates, Priority & Publish Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div>
                  <label htmlFor="f-start" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Start Date (IST) *
                  </label>
                  <input
                    id="f-start"
                    type="date"
                    required
                    value={form.start_date}
                    onChange={(e) => setForm((p) => ({ ...p, start_date: e.target.value }))}
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f-end" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    End Date (IST) *
                  </label>
                  <input
                    id="f-end"
                    type="date"
                    required
                    value={form.end_date}
                    onChange={(e) => setForm((p) => ({ ...p, end_date: e.target.value }))}
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f-priority" className="block text-xs font-semibold text-[#9A6E1C] mb-1">
                    Priority (higher shows first)
                  </label>
                  <input
                    id="f-priority"
                    type="number"
                    min={-1000}
                    max={1000}
                    value={form.priority}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, priority: Number(e.target.value || 0) }))
                    }
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-sm focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2.5 h-10 px-3 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] cursor-pointer text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={form.is_published}
                    onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
                    className="w-4 h-4 accent-[#1B6B46]"
                  />
                  <span>Publish immediately</span>
                </label>
              </div>

              {/* Image Upload + URL + Preview */}
              <div className="rounded-xl border border-[#C89535]/30 bg-[#FCF7ED] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C]">
                      Banner Image (Optional)
                    </p>
                    <p className="text-[11px] text-[#6E6178]">
                      Upload WebP, JPEG, or PNG (max 3.5 MB). Leave empty for a text-only banner.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-xs font-semibold cursor-pointer">
                      {uploading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <ImagePlus className="w-3.5 h-3.5 text-[#E6C272]" aria-hidden="true" />
                      )}
                      <span>{uploading ? 'Uploading…' : 'Upload to Blob'}</span>
                      <input
                        type="file"
                        accept="image/webp,image/jpeg,image/png"
                        disabled={uploading}
                        onChange={handleImageFileChange}
                        className="sr-only"
                      />
                    </label>
                    {form.image_url && (
                      <button
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, image_url: '' }))}
                        className="min-h-[38px] px-3 py-1.5 rounded-full border border-[#C89535]/40 text-xs font-medium hover:bg-[#F5EAD5] cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                <input
                  type="url"
                  value={form.image_url ?? ''}
                  onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                  placeholder="https://... (auto-filled after upload)"
                  aria-label="Banner image HTTPS URL"
                  className="w-full h-9 rounded-lg border border-[#C89535]/35 bg-[#FFFDF9] px-3 text-xs text-[#231936] focus:border-[#241937] focus:outline-none"
                />

                {form.image_url && form.image_url.startsWith('https://') && (
                  <div className="overflow-hidden rounded-xl border border-[#C89535]/35 bg-[#241937] max-w-md aspect-[16/9]">
                    <img
                      src={form.image_url}
                      alt="Banner preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Placements Checkboxes */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C]">
                    Page Placements ({form.placements.length} selected)
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          placements: ALL_PLACEMENTS.map((pl) => pl.id),
                        }))
                      }
                      className="font-semibold text-[#1B6B46] hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                    <span className="text-[#C89535]">·</span>
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, placements: [] }))}
                      className="font-semibold text-[#7A3E36] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {ALL_PLACEMENTS.map((pl) => {
                    const checked = form.placements.includes(pl.id);
                    return (
                      <label
                        key={pl.id}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#241937] bg-[#EFEAF5] text-[#231936]'
                            : 'border-[#C89535]/30 bg-[#FCF7ED] text-[#433A4B] hover:border-[#C89535]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePlacement(pl.id)}
                          className="accent-[#241937]"
                        />
                        <span>{pl.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Save Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] disabled:opacity-60 text-sm font-semibold cursor-pointer"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>
                    {editingId === null ? 'Create Festival Offer' : 'Save Changes'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditorOpen(false);
                    setEditingId(null);
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#C89535]/40 text-sm font-medium hover:bg-[#F5EAD5] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Toolbar: New Offer + Status Filters + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'live', 'scheduled', 'expired', 'draft'] as const).map((status) => {
              const active = filterStatus === status;
              const labelMap = {
                all: `All (${counts.all})`,
                live: `Live (${counts.live})`,
                scheduled: `Scheduled (${counts.scheduled})`,
                expired: `Expired (${counts.expired})`,
                draft: `Drafts (${counts.draft})`,
              };
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#241937] text-[#FCF7ED] border-[#241937]'
                      : 'bg-[#FFFDF9] text-[#231936] border-[#C89535]/40 hover:border-[#241937]'
                  }`}
                >
                  {labelMap[status]}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-none sm:w-56">
              <Search
                className="w-4 h-4 text-[#9A6E1C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search festivals…"
                aria-label="Search festival offers"
                className="w-full h-10 pl-9 pr-3 rounded-full border border-[#C89535]/40 bg-[#FFFDF9] text-sm focus:border-[#241937] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Festival</span>
            </button>
          </div>
        </div>

        {/* Festival List */}
        {listLoading && festivals.length === 0 ? (
          <div className="rounded-2xl border border-[#C89535]/30 bg-[#FFFDF9] p-12 text-center text-sm text-[#6E6178]">
            <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-[#9A6E1C]" aria-hidden="true" />
            Loading festivals…
          </div>
        ) : filteredFestivals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#C89535]/45 bg-[#FFFDF9] p-10 text-center space-y-3">
            <p className="font-editorial text-lg font-semibold text-[#231936]">
              No matching festival offers found
            </p>
            <p className="text-xs sm:text-sm text-[#6E6178]">
              Click &ldquo;Add Festival&rdquo; to create your first dynamic campaign.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredFestivals.map((offer) => {
              const status = getCampaignStatus(offer, todayIst);
              const badge = STATUS_BADGES[status];
              return (
                <article
                  key={offer.id}
                  data-admin-festival-id={offer.id}
                  className="rounded-2xl border border-[#C89535]/40 bg-[#FFFDF9] overflow-hidden flex flex-col justify-between shadow-sm"
                >
                  <div>
                    {offer.image_url ? (
                      <div className="relative aspect-[16/9] bg-[#241937] overflow-hidden">
                        <img
                          src={offer.image_url}
                          alt={offer.festival_name_en}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shadow-sm ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                    ) : (
                      <div className="px-5 pt-4 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                        <span className="text-[11px] text-[#6E6178]">Text-only banner</span>
                      </div>
                    )}

                    <div className="p-5 space-y-2.5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                          {offer.festival_name_en}
                          {offer.festival_name_hi ? ` · ${offer.festival_name_hi}` : ''}
                        </p>
                        <h3 className="font-editorial text-lg font-semibold text-[#231936] mt-0.5">
                          {offer.title_en || offer.festival_name_en}
                        </h3>
                        {offer.title_hi && (
                          <p className="font-hindi text-sm text-[#433A4B]">{offer.title_hi}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6E6178]">
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-[#9A6E1C]" aria-hidden="true" />
                          {offer.start_date} → {offer.end_date}
                        </span>
                        <span>Priority: {offer.priority}</span>
                        <span>{offer.placements.length} placements</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#C89535]/20 bg-[#FCF7ED] flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={togglingId === offer.id}
                      onClick={() => handleTogglePublish(offer)}
                      className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer disabled:opacity-60 ${
                        offer.is_published
                          ? 'bg-[#FBF2DF] text-[#9A6E1C] border border-[#C89535]/45 hover:bg-[#F5EAD5]'
                          : 'bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739]'
                      }`}
                    >
                      {offer.is_published ? (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{offer.is_published ? 'Unpublish' : 'Publish'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditForm(offer)}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full border border-[#C89535]/40 bg-[#FFFDF9] text-[#231936] hover:border-[#241937] text-xs font-semibold cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(offer)}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full border border-[#B85A14]/35 bg-[#FFFDF9] text-[#7A3E36] hover:bg-[#F5ECEA] text-xs font-semibold cursor-pointer ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Accessible Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          onClick={handleCloseDelete}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231936]/55 backdrop-blur-[2px] p-4"
        >
          <div
            ref={deleteDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-festival-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C89535]/50 bg-[#FFFDF9] p-6 shadow-2xl space-y-4"
          >
            <h2
              id="delete-festival-title"
              className="font-editorial text-xl font-semibold text-[#231936]"
            >
              Delete Festival Offer?
            </h2>
            <p className="text-sm text-[#433A4B] leading-relaxed">
              Are you sure you want to permanently delete{' '}
              <strong className="text-[#231936]">{deleteTarget.festival_name_en}</strong>? This
              action cannot be undone.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={handleCloseDelete}
                className="min-h-[40px] px-4 py-2 rounded-full border border-[#C89535]/40 text-sm font-medium hover:bg-[#F5EAD5] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[#9E3524] text-[#FCF7ED] hover:bg-[#822B1D] disabled:opacity-60 text-sm font-semibold cursor-pointer"
              >
                {deleting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{deleting ? 'Deleting…' : 'Delete Permanently'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
