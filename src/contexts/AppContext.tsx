import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, ADMIN_EMAIL, signInWithGoogle, signOutUser } from '../lib/firebase';
import {
  addBookmark,
  checkAdminMarker,
  fetchPublishedCustomArticles,
  fetchUserBookmarks,
  removeBookmark,
  syncUserProfile,
  type BookmarkRecord,
} from '../services/firestoreService';
import type {
  BilingualText,
  CustomArticleRecord,
  DetailTarget,
  Lang,
  RouteId,
  Theme,
} from '../types/encyclopedia';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (ar: string, en: string) => string;
  bt: (text: BilingualText) => string;
  route: RouteId;
  detailTarget: DetailTarget | null;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  navigate: (route: RouteId, detail?: DetailTarget | null) => void;
  openDetail: (type: DetailTarget['type'], id: string) => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  bookmarks: BookmarkRecord[];
  isBookmarked: (itemId: string) => boolean;
  toggleBookmark: (payload: Omit<BookmarkRecord, 'id' | 'userId'>) => Promise<void>;
  customArticles: CustomArticleRecord[];
  refreshCustomArticles: () => Promise<void>;
  toast: { message: string; kind: 'info' | 'success' | 'error' } | null;
  showToast: (message: string, kind?: 'info' | 'success' | 'error') => void;
  depthLevel: 'intro' | 'advanced';
  setDepthLevel: (level: 'intro' | 'advanced') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('wisam-lang');
    return saved === 'en' ? 'en' : 'ar';
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('wisam-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [route, setRoute] = useState<RouteId>('home');
  const [detailTarget, setDetailTarget] = useState<DetailTarget | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [depthLevel, setDepthLevel] = useState<'intro' | 'advanced'>('intro');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [customArticles, setCustomArticles] = useState<CustomArticleRecord[]>([]);
  const [toast, setToast] = useState<{ message: string; kind: 'info' | 'success' | 'error' } | null>(null);

  const showToast = useCallback((message: string, kind: 'info' | 'success' | 'error' = 'info') => {
    setToast({ message, kind });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3600);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('wisam-lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('wisam-theme', theme);
  }, [theme]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((l) => (l === 'ar' ? 'en' : 'ar')), []);
  const toggleTheme = useCallback(() => setTheme((th) => (th === 'light' ? 'dark' : 'light')), []);

  const t = useCallback((ar: string, en: string) => (lang === 'ar' ? ar : en), [lang]);
  const bt = useCallback((text: BilingualText) => (lang === 'ar' ? text.ar : text.en), [lang]);

  const navigate = useCallback((nextRoute: RouteId, detail: DetailTarget | null = null) => {
    setRoute(nextRoute);
    setDetailTarget(detail);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openDetail = useCallback((type: DetailTarget['type'], id: string) => {
    setRoute('detail');
    setDetailTarget({ type, id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const refreshCustomArticles = useCallback(async () => {
    try {
      const list = await fetchPublishedCustomArticles();
      setCustomArticles(list);
    } catch {
      // Public fallback remains operational when rules or offline
    }
  }, []);

  useEffect(() => {
    refreshCustomArticles();
  }, [refreshCustomArticles]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (current) => {
      setUser(current);
      setAuthReady(true);
      if (current) {
        const verifiedAdmin =
          Boolean(current.emailVerified) && current.email === ADMIN_EMAIL
            ? true
            : await checkAdminMarker(current.uid);
        setIsAdmin(verifiedAdmin);
        try {
          await syncUserProfile(lang);
          const bm = await fetchUserBookmarks(current.uid);
          setBookmarks(bm);
        } catch {
          // Handled safely without crashing shell
        }
      } else {
        setIsAdmin(false);
        setBookmarks([]);
      }
    });
    return () => unsub();
  }, [lang]);

  const signIn = useCallback(async () => {
    try {
      await signInWithGoogle();
      showToast(lang === 'ar' ? 'تم تسجيل الدخول بنجاح.' : 'Signed in successfully.', 'success');
    } catch (error) {
      console.error('Sign in failed:', error);
      showToast(
        lang === 'ar' ? 'تعذر تسجيل الدخول حالياً.' : 'Unable to sign in right now.',
        'error',
      );
    }
  }, [lang, showToast]);

  const signOut = useCallback(async () => {
    await signOutUser();
    showToast(lang === 'ar' ? 'تم تسجيل الخروج.' : 'Signed out.', 'info');
  }, [lang, showToast]);

  const isBookmarked = useCallback(
    (itemId: string) => bookmarks.some((b) => b.itemId === itemId),
    [bookmarks],
  );

  const toggleBookmark = useCallback(
    async (payload: Omit<BookmarkRecord, 'id' | 'userId'>) => {
      if (!user) {
        showToast(
          lang === 'ar' ? 'يرجى تسجيل الدخول لحفظ الموضوع في المفضلة.' : 'Please sign in to save bookmarks.',
          'info',
        );
        return;
      }
      const existing = bookmarks.find((b) => b.itemId === payload.itemId);
      try {
        if (existing) {
          await removeBookmark(existing.id);
          setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
          showToast(lang === 'ar' ? 'أُزيل من المفضلة.' : 'Removed from bookmarks.', 'info');
        } else {
          const id = await addBookmark(payload);
          setBookmarks((prev) => [{ id, userId: user.uid, ...payload }, ...prev]);
          showToast(lang === 'ar' ? 'حُفظ في مفضلة حسابك.' : 'Saved to your bookmarks.', 'success');
        }
      } catch {
        showToast(lang === 'ar' ? 'تعذر تحديث المفضلة.' : 'Failed to update bookmark.', 'error');
      }
    },
    [user, bookmarks, lang, showToast],
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        t,
        bt,
        route,
        detailTarget,
        searchQuery,
        setSearchQuery,
        navigate,
        openDetail,
        user,
        authReady,
        isAdmin,
        signIn,
        signOut,
        bookmarks,
        isBookmarked,
        toggleBookmark,
        customArticles,
        refreshCustomArticles,
        toast,
        showToast,
        depthLevel,
        setDepthLevel,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
