import { ChangeEvent, FormEvent, useState } from 'react';
import {
  User,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import {
  CheckCircle2,
  Edit3,
  Loader2,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SAMPLE_DEMO_PIGEONS, STUDIO_PHOTO_PRESETS } from '../data/loftData';
import { UI_COPY } from '../data/translations';
import { OperationType, auth, db, googleProvider, handleFirestoreError, storage } from '../firebase';
import {
  Language,
  PIGEON_FIELD_LIMITS,
  PigeonCategory,
  PigeonListing,
  PigeonStatus,
  SITE_CONTENT_LIMITS,
  SiteContent,
  formatLkr,
  sanitizeField,
} from '../types/loft';
import { SafeImage } from './SafeImage';

interface AdminDashboardProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  firestorePigeons: PigeonListing[];
  content: SiteContent;
  onRefreshData: () => Promise<void>;
  onRecheckAuth: () => Promise<void>;
}

interface PigeonFormState {
  id: string | null;
  nameEn: string;
  nameTa: string;
  breedEn: string;
  breedTa: string;
  category: PigeonCategory;
  ageEn: string;
  ageTa: string;
  priceLkr: string;
  descriptionEn: string;
  descriptionTa: string;
  status: PigeonStatus;
  photoUrl: string;
  ringNumber: string;
  plumageColor: string;
  isDemo: boolean;
}

const EMPTY_FORM: PigeonFormState = {
  id: null,
  nameEn: '',
  nameTa: '',
  breedEn: '',
  breedTa: '',
  category: 'racing',
  ageEn: '',
  ageTa: '',
  priceLkr: '15000',
  descriptionEn: '',
  descriptionTa: '',
  status: 'available',
  photoUrl: STUDIO_PHOTO_PRESETS[0].url,
  ringNumber: '',
  plumageColor: '',
  isDemo: false,
};

export function AdminDashboard({
  lang,
  isOpen,
  onClose,
  user,
  authReady,
  isAdmin,
  firestorePigeons,
  content,
  onRefreshData,
  onRecheckAuth,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'inventory' | 'content'>('inventory');
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<PigeonFormState>(EMPTY_FORM);
  const [contentForm, setContentForm] = useState<SiteContent>(content);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [refreshingAuth, setRefreshingAuth] = useState(false);
  const [authFeedback, setAuthFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const t = UI_COPY[lang];

  if (!isOpen) return null;

  const showSuccess = (text: string) => {
    setFeedback({ type: 'success', text });
    setTimeout(() => setFeedback(null), 3500);
  };

  const showError = (text: string) => {
    setFeedback({ type: 'error', text });
  };

  const handleSignIn = async () => {
    setFeedback(null);
    setAuthFeedback(null);
    setAuthSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Google sign-in failed.',
      });
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleEmailSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setAuthFeedback(null);

    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail || !loginPassword) {
      setAuthFeedback({ type: 'error', text: 'Please enter both email and password.' });
      return;
    }

    setAuthSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, trimmedEmail, loginPassword);
      setLoginPassword('');
    } catch (error) {
      const authErr = error as { code?: string; message?: string };
      const code = authErr?.code || '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthFeedback({ type: 'error', text: 'Invalid email or password.' });
      } else if (code === 'auth/too-many-requests') {
        setAuthFeedback({
          type: 'error',
          text: 'Too many failed sign-in attempts. Please wait a moment and try again.',
        });
      } else {
        setAuthFeedback({
          type: 'error',
          text: error instanceof Error ? error.message : 'Sign-in failed.',
        });
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSendVerification = async () => {
    if (!user) return;
    setAuthFeedback(null);
    setSendingVerification(true);
    try {
      await sendEmailVerification(user);
      setAuthFeedback({ type: 'success', text: t.admin.verificationSent });
    } catch (error) {
      setAuthFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to send verification email.',
      });
    } finally {
      setSendingVerification(false);
    }
  };

  const handleRefreshVerification = async () => {
    setAuthFeedback(null);
    setRefreshingAuth(true);
    try {
      await onRecheckAuth();
    } catch (error) {
      setAuthFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Could not refresh verification status.',
      });
    } finally {
      setRefreshingAuth(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setFormOpen(false);
    setAuthFeedback(null);
  };

  const openCreateForm = () => {
    setForm(EMPTY_FORM);
    setFormOpen(true);
    setFeedback(null);
  };

  const openEditForm = (p: PigeonListing) => {
    setForm({
      id: p.id,
      nameEn: p.nameEn,
      nameTa: p.nameTa,
      breedEn: p.breedEn,
      breedTa: p.breedTa,
      category: p.category,
      ageEn: p.ageEn,
      ageTa: p.ageTa,
      priceLkr: String(p.priceLkr),
      descriptionEn: p.descriptionEn,
      descriptionTa: p.descriptionTa,
      status: p.status,
      photoUrl: p.photoUrl,
      ringNumber: p.ringNumber || '',
      plumageColor: p.plumageColor || '',
      isDemo: p.isDemo,
    });
    setFormOpen(true);
    setFeedback(null);
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !user) return;
    if (!file.type.startsWith('image/')) {
      showError('Please choose a valid image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showError('Image must be smaller than 5 MB.');
      return;
    }

    setUploadingPhoto(true);
    setUploadProgress(0);
    setFeedback(null);

    try {
      const ext = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'jpg';
      const storageRef = ref(storage, `pigeons/${user.uid}_${Date.now()}.${ext}`);
      const metadata = {
        contentType: file.type,
        customMetadata: {
          uploadedBy: user.uid,
        },
      };
      const task = uploadBytesResumable(storageRef, file, metadata);

      await new Promise<void>((resolve, reject) => {
        task.on(
          'state_changed',
          (snap) => {
            if (snap.totalBytes > 0) {
              setUploadProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
            }
          },
          (err) => reject(err),
          () => resolve()
        );
      });

      const downloadUrl = await getDownloadURL(task.snapshot.ref);
      setForm((prev) => ({ ...prev, photoUrl: downloadUrl }));
      showSuccess('Photo uploaded to Firebase Storage.');
    } catch (error) {
      const storageErr = error as { code?: string; message?: string; serverResponse?: string };
      const code = storageErr?.code || '';

      if (code === 'storage/unauthorized') {
        showError(
          'Upload blocked by Firebase Storage security rules (storage/unauthorized). Publish the rules from storage.rules in Firebase Console -> Storage -> Rules.'
        );
      } else if (code === 'storage/unknown' || code === 'storage/bucket-not-found') {
        showError(
          'Firebase Storage bucket is not initialized yet for project gen-lang-client-0255499027. Enable Storage in Firebase Console -> Build -> Storage, then publish storage.rules. Meanwhile, you can paste an image URL or choose a studio photo below.'
        );
      } else if (code === 'storage/quota-exceeded') {
        showError('Firebase Storage quota exceeded. Please check your Firebase plan limits.');
      } else {
        showError(
          error instanceof Error
            ? `Storage upload failed (${error.message}). You can paste an image URL or pick a studio photo below.`
            : 'Storage upload failed. You can paste an image URL or pick a studio photo below.'
        );
      }
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSavePigeon = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const priceNum = Number(form.priceLkr);
    if (Number.isNaN(priceNum) || priceNum < 0 || priceNum > PIGEON_FIELD_LIMITS.priceLkrMax) {
      showError(`Price must be between 0 and ${PIGEON_FIELD_LIMITS.priceLkrMax} LKR.`);
      return;
    }

    const nameEn = sanitizeField(form.nameEn, PIGEON_FIELD_LIMITS.nameEn);
    const nameTa = sanitizeField(form.nameTa || form.nameEn, PIGEON_FIELD_LIMITS.nameTa);
    const breedEn = sanitizeField(form.breedEn, PIGEON_FIELD_LIMITS.breedEn);
    const breedTa = sanitizeField(form.breedTa || form.breedEn, PIGEON_FIELD_LIMITS.breedTa);
    const ageEn = sanitizeField(form.ageEn, PIGEON_FIELD_LIMITS.ageEn);
    const ageTa = sanitizeField(form.ageTa || form.ageEn, PIGEON_FIELD_LIMITS.ageTa);
    const descriptionEn = sanitizeField(form.descriptionEn, PIGEON_FIELD_LIMITS.descriptionEn);
    const descriptionTa = sanitizeField(
      form.descriptionTa || form.descriptionEn,
      PIGEON_FIELD_LIMITS.descriptionTa
    );
    const photoUrl = sanitizeField(form.photoUrl, PIGEON_FIELD_LIMITS.photoUrl);
    const ringNumber = sanitizeField(form.ringNumber, PIGEON_FIELD_LIMITS.ringNumber);
    const plumageColor = sanitizeField(form.plumageColor, PIGEON_FIELD_LIMITS.plumageColor);

    if (!nameEn || !breedEn || !ageEn || !descriptionEn || !photoUrl) {
      showError('Please fill in pigeon name, breed, age, description, and photo.');
      return;
    }

    setSaving(true);
    setFeedback(null);

    try {
      if (form.id) {
        const docRef = doc(db, 'pigeons', form.id);
        try {
          await updateDoc(docRef, {
            nameEn,
            nameTa,
            breedEn,
            breedTa,
            category: form.category,
            ageEn,
            ageTa,
            priceLkr: priceNum,
            descriptionEn,
            descriptionTa,
            status: form.status,
            photoUrl,
            ringNumber,
            plumageColor,
            isDemo: form.isDemo,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `pigeons/${form.id}`);
        }
      } else {
        const newRef = doc(collection(db, 'pigeons'));
        try {
          await setDoc(newRef, {
            nameEn,
            nameTa,
            breedEn,
            breedTa,
            category: form.category,
            ageEn,
            ageTa,
            priceLkr: priceNum,
            descriptionEn,
            descriptionTa,
            status: form.status,
            photoUrl,
            ringNumber,
            plumageColor,
            isDemo: form.isDemo,
            createdBy: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `pigeons/${newRef.id}`);
        }
      }

      await onRefreshData();
      setFormOpen(false);
      showSuccess(t.admin.savedSuccess);
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to save listing.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (pigeon: PigeonListing) => {
    const nextStatus: PigeonStatus = pigeon.status === 'available' ? 'sold' : 'available';
    setFeedback(null);
    try {
      try {
        await updateDoc(doc(db, 'pigeons', pigeon.id), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `pigeons/${pigeon.id}`);
      }
      await onRefreshData();
      showSuccess(t.admin.savedSuccess);
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to update status.');
    }
  };

  const handleDeletePigeon = async (id: string) => {
    setFeedback(null);
    try {
      try {
        await deleteDoc(doc(db, 'pigeons', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `pigeons/${id}`);
      }
      setDeleteConfirmId(null);
      await onRefreshData();
      showSuccess(t.admin.savedSuccess);
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to delete listing.');
    }
  };

  const handleSeedDemoData = async () => {
    if (!user || firestorePigeons.length > 0) return;
    setSeeding(true);
    setFeedback(null);
    try {
      const batch = writeBatch(db);
      for (const sample of SAMPLE_DEMO_PIGEONS) {
        const refDoc = doc(db, 'pigeons', sample.id);
        batch.set(refDoc, {
          nameEn: sanitizeField(sample.nameEn, PIGEON_FIELD_LIMITS.nameEn),
          nameTa: sanitizeField(sample.nameTa, PIGEON_FIELD_LIMITS.nameTa),
          breedEn: sanitizeField(sample.breedEn, PIGEON_FIELD_LIMITS.breedEn),
          breedTa: sanitizeField(sample.breedTa, PIGEON_FIELD_LIMITS.breedTa),
          category: sample.category,
          ageEn: sanitizeField(sample.ageEn, PIGEON_FIELD_LIMITS.ageEn),
          ageTa: sanitizeField(sample.ageTa, PIGEON_FIELD_LIMITS.ageTa),
          priceLkr: sample.priceLkr,
          descriptionEn: sanitizeField(sample.descriptionEn, PIGEON_FIELD_LIMITS.descriptionEn),
          descriptionTa: sanitizeField(sample.descriptionTa, PIGEON_FIELD_LIMITS.descriptionTa),
          status: sample.status,
          photoUrl: sanitizeField(sample.photoUrl, PIGEON_FIELD_LIMITS.photoUrl),
          ringNumber: sanitizeField(sample.ringNumber || '', PIGEON_FIELD_LIMITS.ringNumber),
          plumageColor: sanitizeField(sample.plumageColor || '', PIGEON_FIELD_LIMITS.plumageColor),
          isDemo: true,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'pigeons (seed batch)');
      }
      await onRefreshData();
      showSuccess(t.admin.savedSuccess);
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to seed demo pigeons.');
    } finally {
      setSeeding(false);
    }
  };

  const handleSaveSiteContent = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback(null);

    try {
      const payload = {
        heroTitleEn: sanitizeField(contentForm.heroTitleEn, SITE_CONTENT_LIMITS.heroTitleEn),
        heroTitleTa: sanitizeField(contentForm.heroTitleTa, SITE_CONTENT_LIMITS.heroTitleTa),
        heroSubtitleEn: sanitizeField(
          contentForm.heroSubtitleEn,
          SITE_CONTENT_LIMITS.heroSubtitleEn
        ),
        heroSubtitleTa: sanitizeField(
          contentForm.heroSubtitleTa,
          SITE_CONTENT_LIMITS.heroSubtitleTa
        ),
        heroTaglineEn: sanitizeField(
          contentForm.heroTaglineEn,
          SITE_CONTENT_LIMITS.heroTaglineEn
        ),
        heroTaglineTa: sanitizeField(
          contentForm.heroTaglineTa,
          SITE_CONTENT_LIMITS.heroTaglineTa
        ),
        aboutTitleEn: sanitizeField(contentForm.aboutTitleEn, SITE_CONTENT_LIMITS.aboutTitleEn),
        aboutTitleTa: sanitizeField(contentForm.aboutTitleTa, SITE_CONTENT_LIMITS.aboutTitleTa),
        aboutBodyEn: sanitizeField(contentForm.aboutBodyEn, SITE_CONTENT_LIMITS.aboutBodyEn),
        aboutBodyTa: sanitizeField(contentForm.aboutBodyTa, SITE_CONTENT_LIMITS.aboutBodyTa),
        racingIntroEn: sanitizeField(
          contentForm.racingIntroEn,
          SITE_CONTENT_LIMITS.racingIntroEn
        ),
        racingIntroTa: sanitizeField(
          contentForm.racingIntroTa,
          SITE_CONTENT_LIMITS.racingIntroTa
        ),
        fancyIntroEn: sanitizeField(contentForm.fancyIntroEn, SITE_CONTENT_LIMITS.fancyIntroEn),
        fancyIntroTa: sanitizeField(contentForm.fancyIntroTa, SITE_CONTENT_LIMITS.fancyIntroTa),
        ownerName: sanitizeField(contentForm.ownerName, SITE_CONTENT_LIMITS.ownerName),
        phone: sanitizeField(contentForm.phone, SITE_CONTENT_LIMITS.phone),
        whatsappNumber: sanitizeField(
          contentForm.whatsappNumber,
          SITE_CONTENT_LIMITS.whatsappNumber
        ),
        locationEn: sanitizeField(contentForm.locationEn, SITE_CONTENT_LIMITS.locationEn),
        locationTa: sanitizeField(contentForm.locationTa, SITE_CONTENT_LIMITS.locationTa),
        announcementEn: sanitizeField(
          contentForm.announcementEn || '',
          SITE_CONTENT_LIMITS.announcementEn
        ),
        announcementTa: sanitizeField(
          contentForm.announcementTa || '',
          SITE_CONTENT_LIMITS.announcementTa
        ),
        updatedBy: user.uid,
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'site_content', 'main'), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'site_content/main');
      }

      await onRefreshData();
      showSuccess(t.admin.savedSuccess);
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Failed to save website content.');
    } finally {
      setSaving(false);
    }
  };

  const availableCount = firestorePigeons.filter((p) => p.status === 'available').length;
  const soldCount = firestorePigeons.filter((p) => p.status === 'sold').length;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-[#060D1E] border border-[#D4AF37]/30 rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden text-white">
        {/* Top Modal Header */}
        <div className="px-6 py-4 bg-[#0B1530] border-b border-[#D4AF37]/20 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#F3D37A]">
              {t.admin.title}
            </h2>
            <p className="text-xs text-slate-300 hidden sm:block">{t.admin.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.admin.signOutBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dashboard"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#102454] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
          {!authReady ? (
            <div className="py-16 flex items-center justify-center gap-3 text-slate-300 text-sm">
              <Loader2 className="w-5 h-5 animate-spin text-[#D4AF37]" />
              <span>Checking authentication...</span>
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto my-8 bg-[#0D1A38] border border-[#D4AF37]/25 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="text-center space-y-2">
                <h3 className="font-display text-xl font-bold text-[#F3D37A]">{t.admin.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{t.admin.signInPrompt}</p>
              </div>

              {authFeedback && (
                <div
                  className={`p-3 rounded-lg border text-xs ${
                    authFeedback.type === 'success'
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                      : 'bg-red-950/60 border-red-500/40 text-red-200'
                  }`}
                >
                  {authFeedback.text}
                </div>
              )}

              <form onSubmit={handleEmailSignIn} className="space-y-3.5 text-left">
                <div className="space-y-1">
                  <label htmlFor="admin-login-email" className="block text-xs text-slate-300">
                    {t.admin.emailLabel}
                  </label>
                  <input
                    id="admin-login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="admin-login-password" className="block text-xs text-slate-300">
                    {t.admin.passwordLabel}
                  </label>
                  <input
                    id="admin-login-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {authSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{t.admin.emailSignInBtn}</span>
                </button>
              </form>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-700/80" />
                <span className="shrink mx-3 text-xs text-slate-400">{t.admin.orDivider}</span>
                <div className="flex-grow border-t border-slate-700/80" />
              </div>

              <button
                type="button"
                disabled={authSubmitting}
                onClick={handleSignIn}
                className="w-full py-3 px-5 bg-[#102454] border border-[#D4AF37]/40 text-[#F3D37A] font-semibold text-sm rounded-lg hover:bg-[#1D3E8A] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {t.admin.signInBtn}
              </button>
            </div>
          ) : !user.emailVerified ? (
            <div className="max-w-md mx-auto my-10 bg-[#0D1A38] border border-[#D4AF37]/35 rounded-xl p-6 sm:p-8 text-center space-y-5">
              <Mail className="w-10 h-10 text-[#F3D37A] mx-auto" />
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">{t.admin.verifyEmailTitle}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{t.admin.verifyEmailBody}</p>
                <p className="text-xs font-medium text-[#F3D37A]">{user.email}</p>
              </div>

              {authFeedback && (
                <div
                  className={`p-3 rounded-lg border text-xs text-left ${
                    authFeedback.type === 'success'
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                      : 'bg-red-950/60 border-red-500/40 text-red-200'
                  }`}
                >
                  {authFeedback.text}
                </div>
              )}

              <div className="space-y-3">
                <button
                  type="button"
                  disabled={sendingVerification}
                  onClick={handleSendVerification}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {sendingVerification ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                  <span>
                    {sendingVerification
                      ? t.admin.sendingVerification
                      : t.admin.sendVerificationBtn}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={refreshingAuth}
                  onClick={handleRefreshVerification}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 bg-[#102454] border border-[#D4AF37]/40 text-[#F3D37A] font-semibold text-xs rounded-lg hover:bg-[#1D3E8A] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshingAuth ? 'animate-spin' : ''}`} />
                  <span>{t.admin.refreshVerificationBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-5 py-2 text-xs text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  {t.admin.signOutBtn}
                </button>
              </div>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-md mx-auto my-12 bg-[#0D1A38] border border-red-500/30 rounded-xl p-8 text-center space-y-4">
              <ShieldAlert className="w-10 h-10 text-red-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">{t.admin.unauthorizedTitle}</h3>
              <p className="text-sm text-slate-300">{t.admin.unauthorizedBody}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-5 py-2.5 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
              >
                {t.admin.signOutBtn}
              </button>
            </div>
          ) : (
            <>
              {/* Feedback Banner */}
              {feedback && (
                <div
                  className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-3 ${
                    feedback.type === 'success'
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                      : 'bg-red-950/60 border-red-500/40 text-red-200'
                  }`}
                >
                  <span>{feedback.text}</span>
                  <button
                    type="button"
                    onClick={() => setFeedback(null)}
                    className="text-xs opacity-75 hover:opacity-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Tabs & KPIs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-5">
                <div className="inline-flex items-center p-1 rounded-lg bg-[#0D1A38]">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('inventory');
                      setFormOpen(false);
                    }}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      activeTab === 'inventory'
                        ? 'bg-[#D4AF37] text-[#060D1E]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {t.admin.tabInventory}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setContentForm(content);
                      setActiveTab('content');
                      setFormOpen(false);
                    }}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      activeTab === 'content'
                        ? 'bg-[#D4AF37] text-[#060D1E]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {t.admin.tabContent}
                  </button>
                </div>

                {activeTab === 'inventory' && !formOpen && (
                  <div className="flex flex-wrap items-center gap-3">
                    {firestorePigeons.length === 0 && (
                      <button
                        type="button"
                        disabled={seeding}
                        onClick={handleSeedDemoData}
                        className="px-4 py-2 text-xs font-semibold border border-[#D4AF37]/50 text-[#F3D37A] rounded-lg hover:bg-[#102454] transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {seeding ? t.admin.seeding : t.admin.seedDemoBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={openCreateForm}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-[#060D1E] text-xs font-semibold rounded-lg hover:bg-[#F3D37A] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.admin.addNewBtn}</span>
                    </button>
                  </div>
                )}
              </div>

              {activeTab === 'inventory' ? (
                formOpen ? (
                  /* Add / Edit Pigeon Form */
                  <form onSubmit={handleSavePigeon} className="space-y-6 bg-[#0B1530] border border-[#D4AF37]/20 rounded-xl p-6">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                      <h3 className="text-lg font-bold text-[#F3D37A]">
                        {form.id ? t.admin.editBtn : t.admin.addNewBtn}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setFormOpen(false)}
                        className="text-xs text-slate-400 hover:text-white cursor-pointer"
                      >
                        {t.admin.cancel}
                      </button>
                    </div>

                    {/* Photo Section */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-4">
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#060D1E] border border-slate-700">
                          <SafeImage
                            src={form.photoUrl}
                            alt="Pigeon preview"
                            className="w-full h-full object-cover"
                            fallbackTitle="Preview"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-8 space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#102454] border border-[#D4AF37]/40 text-[#F3D37A] text-xs font-semibold rounded-lg hover:bg-[#1D3E8A] transition-colors cursor-pointer">
                            <Upload className="w-4 h-4" />
                            <span>
                              {uploadingPhoto
                                ? `${t.admin.uploading} ${uploadProgress}%`
                                : t.admin.uploadPhoto}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              disabled={uploadingPhoto}
                              className="hidden"
                            />
                          </label>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs text-slate-300">
                            {t.admin.photoUrlLabel}
                          </label>
                          <input
                            type="text"
                            required
                            value={form.photoUrl}
                            onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
                            className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-xs text-slate-400">{t.admin.presetLabel}</p>
                          <div className="flex flex-wrap gap-2">
                            {STUDIO_PHOTO_PRESETS.map((preset) => (
                              <button
                                key={preset.url}
                                type="button"
                                onClick={() => setForm({ ...form, photoUrl: preset.url })}
                                className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                                  form.photoUrl === preset.url
                                    ? 'bg-[#D4AF37] text-[#060D1E] border-[#D4AF37] font-semibold'
                                    : 'bg-[#060D1E] text-slate-300 border-slate-700 hover:border-slate-500'
                                }`}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Text Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Pigeon Name (English) *</label>
                        <input
                          type="text"
                          required
                          maxLength={PIGEON_FIELD_LIMITS.nameEn}
                          value={form.nameEn}
                          onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">புறாவின் பெயர் (தமிழ்)</label>
                        <input
                          type="text"
                          maxLength={PIGEON_FIELD_LIMITS.nameTa}
                          value={form.nameTa}
                          onChange={(e) => setForm({ ...form, nameTa: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Breed (English) *</label>
                        <input
                          type="text"
                          required
                          maxLength={PIGEON_FIELD_LIMITS.breedEn}
                          value={form.breedEn}
                          onChange={(e) => setForm({ ...form, breedEn: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">இனம் (தமிழ்)</label>
                        <input
                          type="text"
                          maxLength={PIGEON_FIELD_LIMITS.breedTa}
                          value={form.breedTa}
                          onChange={(e) => setForm({ ...form, breedTa: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Age (English) *</label>
                        <input
                          type="text"
                          required
                          maxLength={PIGEON_FIELD_LIMITS.ageEn}
                          placeholder="e.g. 14 Months"
                          value={form.ageEn}
                          onChange={(e) => setForm({ ...form, ageEn: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">வயது (தமிழ்)</label>
                        <input
                          type="text"
                          maxLength={PIGEON_FIELD_LIMITS.ageTa}
                          placeholder="உதா: 14 மாதங்கள்"
                          value={form.ageTa}
                          onChange={(e) => setForm({ ...form, ageTa: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Category *</label>
                        <select
                          value={form.category}
                          onChange={(e) =>
                            setForm({ ...form, category: e.target.value as PigeonCategory })
                          }
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="racing">Racing Pigeon</option>
                          <option value="fancy">Fancy Breed</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Price (LKR) *</label>
                        <input
                          type="number"
                          required
                          min={0}
                          max={PIGEON_FIELD_LIMITS.priceLkrMax}
                          value={form.priceLkr}
                          onChange={(e) => setForm({ ...form, priceLkr: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white tabular-nums focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Status *</label>
                        <select
                          value={form.status}
                          onChange={(e) =>
                            setForm({ ...form, status: e.target.value as PigeonStatus })
                          }
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="available">Available</option>
                          <option value="sold">Sold</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">Ring / Band No.</label>
                        <input
                          type="text"
                          maxLength={PIGEON_FIELD_LIMITS.ringNumber}
                          value={form.ringNumber}
                          onChange={(e) => setForm({ ...form, ringNumber: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">
                          Description (English) *
                        </label>
                        <textarea
                          rows={3}
                          required
                          maxLength={PIGEON_FIELD_LIMITS.descriptionEn}
                          value={form.descriptionEn}
                          onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs text-slate-300">விபரம் (தமிழ்)</label>
                        <textarea
                          rows={3}
                          maxLength={PIGEON_FIELD_LIMITS.descriptionTa}
                          value={form.descriptionTa}
                          onChange={(e) => setForm({ ...form, descriptionTa: e.target.value })}
                          className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isDemo}
                        onChange={(e) => setForm({ ...form, isDemo: e.target.checked })}
                        className="rounded border-slate-600 bg-[#060D1E]"
                      />
                      <span>Mark as Demo Sample listing</span>
                    </label>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>{t.admin.saveListing}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormOpen(false)}
                        className="px-4 py-2.5 border border-slate-700 text-slate-300 text-sm rounded-lg hover:text-white cursor-pointer"
                      >
                        {t.admin.cancel}
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Inventory Overview + List */
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-[#0B1530] border border-[#D4AF37]/20 rounded-xl p-4">
                        <p className="text-xs text-slate-400">{t.admin.liveCountLabel}</p>
                        <p className="text-2xl font-bold text-white mt-1 tabular-nums">
                          {firestorePigeons.length}
                        </p>
                      </div>
                      <div className="bg-[#0B1530] border border-[#D4AF37]/20 rounded-xl p-4">
                        <p className="text-xs text-slate-400">{t.admin.availableCountLabel}</p>
                        <p className="text-2xl font-bold text-emerald-400 mt-1 tabular-nums">
                          {availableCount}
                        </p>
                      </div>
                      <div className="bg-[#0B1530] border border-[#D4AF37]/20 rounded-xl p-4">
                        <p className="text-xs text-slate-400">{t.admin.soldCountLabel}</p>
                        <p className="text-2xl font-bold text-amber-400 mt-1 tabular-nums">
                          {soldCount}
                        </p>
                      </div>
                    </div>

                    {firestorePigeons.length === 0 ? (
                      <div className="bg-[#0B1530] border border-[#D4AF37]/20 rounded-xl p-8 text-center space-y-3">
                        <p className="text-sm text-slate-300">
                          No live pigeon records in Firestore yet. Click &ldquo;{t.admin.addNewBtn}&rdquo; to add real stock, or &ldquo;{t.admin.seedDemoBtn}&rdquo; to manage the sample listings.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-800 border border-[#D4AF37]/20 rounded-xl overflow-hidden bg-[#0B1530]">
                        {firestorePigeons.map((pigeon) => (
                          <div
                            key={pigeon.id}
                            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#060D1E] shrink-0">
                                <SafeImage
                                  src={pigeon.photoUrl}
                                  alt={pigeon.nameEn}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-white truncate">
                                  {lang === 'en' ? pigeon.nameEn : pigeon.nameTa}
                                </p>
                                <p className="text-xs text-slate-400 truncate">
                                  {lang === 'en' ? pigeon.breedEn : pigeon.breedTa} ·{' '}
                                  <span className="text-[#F3D37A] font-medium tabular-nums">
                                    {formatLkr(pigeon.priceLkr)}
                                  </span>{' '}
                                  ·{' '}
                                  <span
                                    className={
                                      pigeon.status === 'available'
                                        ? 'text-emerald-400'
                                        : 'text-amber-400'
                                    }
                                  >
                                    {pigeon.status === 'available'
                                      ? t.catalog.availableBadge
                                      : t.catalog.soldBadge}
                                  </span>
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleToggleStatus(pigeon)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D4AF37]/40 text-[#F3D37A] rounded-lg hover:bg-[#102454] transition-colors cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>
                                  {pigeon.status === 'available'
                                    ? t.admin.markSold
                                    : t.admin.markAvailable}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => openEditForm(pigeon)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-700 text-slate-200 rounded-lg hover:border-[#D4AF37] transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>{t.admin.editBtn}</span>
                              </button>

                              {deleteConfirmId === pigeon.id ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleDeletePigeon(pigeon.id)}
                                    className="px-3 py-1.5 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-500 cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setDeleteConfirmId(null)}
                                    className="px-2 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setDeleteConfirmId(pigeon.id)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-red-500/30 text-red-300 rounded-lg hover:bg-red-950/60 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{t.admin.deleteBtn}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              ) : (
                /* Website Content Editor Form */
                <form
                  onSubmit={handleSaveSiteContent}
                  className="space-y-6 bg-[#0B1530] border border-[#D4AF37]/20 rounded-xl p-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Hero Title (English)</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.heroTitleEn}
                        value={contentForm.heroTitleEn}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, heroTitleEn: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Hero Title (தமிழ்)</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.heroTitleTa}
                        value={contentForm.heroTitleTa}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, heroTitleTa: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Hero Subtitle (English)</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.heroSubtitleEn}
                        value={contentForm.heroSubtitleEn}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, heroSubtitleEn: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Hero Subtitle (தமிழ்)</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.heroSubtitleTa}
                        value={contentForm.heroSubtitleTa}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, heroSubtitleTa: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">About Title (English)</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.aboutTitleEn}
                        value={contentForm.aboutTitleEn}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, aboutTitleEn: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">About Title (தமிழ்)</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.aboutTitleTa}
                        value={contentForm.aboutTitleTa}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, aboutTitleTa: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">About Story (English)</label>
                      <textarea
                        rows={4}
                        required
                        maxLength={SITE_CONTENT_LIMITS.aboutBodyEn}
                        value={contentForm.aboutBodyEn}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, aboutBodyEn: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">About Story (தமிழ்)</label>
                      <textarea
                        rows={4}
                        required
                        maxLength={SITE_CONTENT_LIMITS.aboutBodyTa}
                        value={contentForm.aboutBodyTa}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, aboutBodyTa: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Announcement (English)</label>
                      <input
                        type="text"
                        maxLength={SITE_CONTENT_LIMITS.announcementEn}
                        value={contentForm.announcementEn || ''}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, announcementEn: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Announcement (தமிழ்)</label>
                      <input
                        type="text"
                        maxLength={SITE_CONTENT_LIMITS.announcementTa}
                        value={contentForm.announcementTa || ''}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, announcementTa: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Owner Name</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.ownerName}
                        value={contentForm.ownerName}
                        onChange={(e) =>
                          setContentForm({ ...contentForm, ownerName: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-300">Phone Number</label>
                      <input
                        type="text"
                        required
                        maxLength={SITE_CONTENT_LIMITS.phone}
                        value={contentForm.phone}
                        onChange={(e) =>
                          setContentForm({
                            ...contentForm,
                            phone: e.target.value,
                            whatsappNumber: '+94770108615',
                          })
                        }
                        className="w-full px-3 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white tabular-nums focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{t.admin.saveContentBtn}</span>
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
