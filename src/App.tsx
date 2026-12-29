import { AppProvider, useApp } from './contexts/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ReligionHubView } from './components/ReligionHubView';
import { ComparativeView, ControversiesLabView, DenominationsTreeView } from './components/ComparativeAndLabViews';
import { PersonalitiesView, LibraryView, SearchView } from './components/PersonalitiesAndLibraryViews';
import { TimelineView, MapsView } from './components/TimelineAndMapsViews';
import { AssistantView } from './components/AssistantView';
import { DetailView } from './components/DetailView';
import { AccountView } from './components/AccountView';
import { AdminView } from './components/AdminView';
import { AboutView, ArticlesArchiveView, ContactView } from './components/InstitutionalViews';

function EncyclopediaShell() {
  const { route, detailTarget, toast } = useApp();

  const renderRoute = () => {
    switch (route) {
      case 'home': return <HomeView />;
      case 'islam': return <ReligionHubView religion="islam" initialTab="overview" />;
      case 'quran_tafsir': return <ReligionHubView religion="islam" initialTab="tafsir" />;
      case 'hadith': return <ReligionHubView religion="islam" initialTab="overview" />;
      case 'christianity': return <ReligionHubView religion="christianity" initialTab="overview" />;
      case 'bible': return <ReligionHubView religion="christianity" initialTab="canon" />;
      case 'judaism': return <ReligionHubView religion="judaism" initialTab="overview" />;
      case 'torah_talmud': return <ReligionHubView religion="judaism" initialTab="overview" />;
      case 'comparative': return <ComparativeView />;
      case 'controversies': return <ControversiesLabView />;
      case 'denominations': return <DenominationsTreeView />;
      case 'personalities': return <PersonalitiesView initialFilter="all" />;
      case 'prophets': return <PersonalitiesView initialFilter="prophets" />;
      case 'imams_companions': return <PersonalitiesView initialFilter="imams_companions" />;
      case 'timeline': return <TimelineView />;
      case 'maps': return <MapsView />;
      case 'library': return <LibraryView />;
      case 'search': return <SearchView />;
      case 'assistant': return <AssistantView />;
      case 'articles': return <ArticlesArchiveView />;
      case 'about': return <AboutView />;
      case 'contact': return <ContactView />;
      case 'account': return <AccountView />;
      case 'admin': return <AdminView />;
      case 'detail': return detailTarget ? <DetailView target={detailTarget} /> : <HomeView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#141210] text-[#1C1917] dark:text-[#F2EDE4] transition-colors">
      <Header />
      <main className="flex-1">{renderRoute()}</main>
      <Footer />

      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 inset-x-0 mx-auto w-fit max-w-md z-50 px-5 py-3 text-sm font-medium border shadow-sm ${
            toast.kind === 'error'
              ? 'bg-[#6B3423] text-white border-[#6B3423]'
              : toast.kind === 'success'
                ? 'bg-[#1C4A3B] text-white border-[#1C4A3B]'
                : 'bg-[#1C1917] text-[#FBF9F5] border-[#302B25]'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <EncyclopediaShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
