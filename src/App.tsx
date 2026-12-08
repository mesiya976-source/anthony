import { useCallback, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { AboutAndShowcase } from './components/AboutAndShowcase';
import { AdminDashboard } from './components/AdminDashboard';
import { CatalogSection } from './components/CatalogSection';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { DEFAULT_SITE_CONTENT, SAMPLE_DEMO_PIGEONS } from './data/loftData';
import { UI_COPY } from './data/translations';
import { OperationType, auth, db, handleFirestoreError } from './firebase';
import { Language, PigeonCategory, PigeonListing, SiteContent } from './types/loft';

const BOOTSTRAPPED_ADMIN_EMAIL = 'mesiya976@gmail.com';

function LoftWebsite() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('aash_loft_lang');
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [firestorePigeons, setFirestorePigeons] = useState<PigeonListing[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  const [categoryFilter, setCategoryFilter] = useState<'all' | PigeonCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [adminOpen, setAdminOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    try {
      localStorage.setItem('aash_loft_lang', nextLang);
    } catch {
      // Ignore storage errors
    }
  };

  const loadStorefrontData = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      // Load editable website content if present
      try {
        const contentSnap = await getDoc(doc(db, 'site_content', 'main'));
        if (contentSnap.exists()) {
          setContent({
            ...DEFAULT_SITE_CONTENT,
            ...(contentSnap.data() as Partial<SiteContent>),
          });
        }
      } catch (err) {
        console.warn('Site content fetch fallback to default:', err);
      }

      // Load pigeons bounded by limit(50)
      try {
        const q = query(collection(db, 'pigeons'), orderBy('createdAt', 'desc'), limit(50));
        const snap = await getDocs(q);
        const items: PigeonListing[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PigeonListing, 'id'>),
        }));
        setFirestorePigeons(items);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'pigeons');
      }
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void loadStorefrontData();
  }, [loadStorefrontData]);

  const evaluateAdminAccess = useCallback(async (nextUser: User | null) => {
    setUser(nextUser);
    if (!nextUser) {
      setIsAdmin(false);
      setAuthReady(true);
      return;
    }

    if (nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL && nextUser.emailVerified) {
      setIsAdmin(true);
      setAuthReady(true);
      return;
    }

    if (!nextUser.emailVerified) {
      setIsAdmin(false);
      setAuthReady(true);
      return;
    }

    try {
      const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
      setIsAdmin(adminDoc.exists() && nextUser.emailVerified);
    } catch {
      setIsAdmin(false);
    } finally {
      setAuthReady(true);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      void evaluateAdminAccess(nextUser);
    });

    return unsubscribe;
  }, [evaluateAdminAccess]);

  const handleRecheckAuth = useCallback(async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload();
    }
    await evaluateAdminAccess(auth.currentUser);
  }, [evaluateAdminAccess]);

  // Show live Firestore listings when available; otherwise show clearly-marked Sample Demo Listings
  const displayedPigeons =
    firestorePigeons.length > 0 ? firestorePigeons : SAMPLE_DEMO_PIGEONS;

  const t = UI_COPY[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#060D1E] text-slate-100">
      <Navbar
        lang={lang}
        onChangeLang={handleLanguageChange}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main className="flex-1">
        <HeroSection lang={lang} content={content} />

        <AboutAndShowcase
          lang={lang}
          content={content}
          onSelectCategoryForCatalog={(cat, q = '') => {
            setCategoryFilter(cat);
            setSearchQuery(q);
          }}
        />

        <CatalogSection
          lang={lang}
          content={content}
          pigeons={displayedPigeons}
          loading={loadingCatalog}
          categoryFilter={categoryFilter}
          onChangeCategoryFilter={setCategoryFilter}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
        />

        <ContactSection lang={lang} content={content} pigeons={displayedPigeons} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#040916] border-t border-[#D4AF37]/20 py-8 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-300 font-medium">{t.footer.rights}</p>

          <div className="flex items-center gap-5">
            <span>
              {content.ownerName} ·{' '}
              <a
                href={`tel:+94${content.phone.replace(/^0/, '')}`}
                className="text-[#F3D37A] hover:underline tabular-nums"
              >
                {content.phone}
              </a>
            </span>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="text-slate-300 hover:text-[#F3D37A] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.ownerPortal}
            </button>
          </div>
        </div>
      </footer>

      <AdminDashboard
        lang={lang}
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        authReady={authReady}
        isAdmin={isAdmin}
        firestorePigeons={firestorePigeons}
        content={content}
        onRefreshData={loadStorefrontData}
        onRecheckAuth={handleRecheckAuth}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LoftWebsite />
    </ErrorBoundary>
  );
}
