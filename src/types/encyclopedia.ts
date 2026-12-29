export type Lang = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export type ReligionId = 'islam' | 'christianity' | 'judaism';

export type EpistemicLayer =
  | 'scripture'
  | 'tradition'
  | 'historical_narrative'
  | 'academic';

export type RouteId =
  | 'home'
  | 'islam'
  | 'christianity'
  | 'judaism'
  | 'comparative'
  | 'denominations'
  | 'personalities'
  | 'prophets'
  | 'imams_companions'
  | 'quran_tafsir'
  | 'hadith'
  | 'bible'
  | 'torah_talmud'
  | 'timeline'
  | 'maps'
  | 'library'
  | 'search'
  | 'assistant'
  | 'controversies'
  | 'articles'
  | 'about'
  | 'contact'
  | 'account'
  | 'admin'
  | 'detail';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface CitationRef {
  id: string;
  author: BilingualText;
  title: BilingualText;
  year: string;
  type: 'primary' | 'secondary' | 'academic' | 'manuscript';
  school: BilingualText;
  reliabilityNote: BilingualText;
}

export interface ArticleSection {
  id: string;
  heading: BilingualText;
  layer: EpistemicLayer;
  introText: BilingualText;
  advancedText: BilingualText;
  citations?: string[];
}

export interface EncyclopediaArticle {
  id: string;
  religion: ReligionId | 'comparative';
  category:
    | 'history'
    | 'prophet'
    | 'theology'
    | 'quran_tafsir'
    | 'hadith'
    | 'fiqh'
    | 'jesus'
    | 'bible'
    | 'torah'
    | 'rituals'
    | 'general';
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  era: string;
  readTimeMin: number;
  image?: string;
  status: 'documented' | 'needs_expansion';
  sections: ArticleSection[];
  relatedIds: string[];
  sources: CitationRef[];
}

export type TaxonomyKind =
  | 'fiqh_school'
  | 'kalam_school'
  | 'shia_branch'
  | 'historical_sect'
  | 'mystical_tradition'
  | 'modern_movement'
  | 'christian_church'
  | 'jewish_movement';

export interface DenominationEntry {
  id: string;
  religion: ReligionId;
  taxonomy: TaxonomyKind;
  parentId?: string;
  influenceIds?: string[];
  name: BilingualText;
  foundedEra: string;
  founder: BilingualText;
  region: BilingualText;
  summary: BilingualText;
  coreBeliefs: BilingualText[];
  distinctivePractices: BilingualText[];
  majorWorks: BilingualText[];
  keyFigures: BilingualText[];
  differencesNote: BilingualText;
  academicNote: BilingualText;
  citations: string[];
}

export type PersonalityRole =
  | 'prophet'
  | 'apostle'
  | 'companion'
  | 'ahl_al_bayt'
  | 'imam'
  | 'caliph'
  | 'exegete'
  | 'muhaddith'
  | 'jurist'
  | 'philosopher'
  | 'church_leader'
  | 'rabbi'
  | 'historian';

export interface SchoolEvaluation {
  school: BilingualText;
  perspective: BilingualText;
}

export interface PersonalityEntry {
  id: string;
  religion: ReligionId | 'shared';
  roles: PersonalityRole[];
  isAhlAlBayt?: boolean;
  isCompanion?: boolean;
  name: BilingualText;
  fullName: BilingualText;
  lifespan: string;
  era: BilingualText;
  summary: BilingualText;
  biography: BilingualText;
  historicalRole: BilingualText;
  majorWorks: BilingualText[];
  schoolEvaluations: SchoolEvaluation[];
  debatedPoints: BilingualText;
  relatedIds: string[];
  sources: string[];
}

export interface ComparativePosition {
  religion: ReligionId;
  stance: BilingualText;
  internalDiversity: BilingualText;
  keyTexts: BilingualText;
}

export interface ComparativeTopic {
  id: string;
  title: BilingualText;
  category: 'theology' | 'scripture' | 'prophets' | 'eschatology' | 'law' | 'society';
  summary: BilingualText;
  positions: ComparativePosition[];
  historicalAcademicView: BilingualText;
  convergencePoints: BilingualText;
  divergencePoints: BilingualText;
  sources: string[];
}

export interface ControversyPerspective {
  label: BilingualText;
  schoolType: 'sunni' | 'shia' | 'ibadi' | 'catholic' | 'orthodox' | 'protestant' | 'jewish' | 'academic';
  narrative: BilingualText;
  keyArguments: BilingualText[];
  primarySources: BilingualText[];
}

export interface ControversyEntry {
  id: string;
  religionScope: ReligionId | 'comparative';
  title: BilingualText;
  period: string;
  summary: BilingualText;
  certaintyLevel: 'high_consensus' | 'partial_consensus' | 'major_disagreement';
  neutralFraming: BilingualText;
  perspectives: ControversyPerspective[];
  relatedIds: string[];
}

export interface TimelineEvent {
  id: string;
  yearSort: number;
  yearLabel: BilingualText;
  religion: ReligionId | 'comparative';
  eraGroup: 'ancient' | 'late_antiquity' | 'classical' | 'medieval' | 'modern';
  title: BilingualText;
  summary: BilingualText;
  location: BilingualText;
  targetType?: 'article' | 'personality' | 'controversy' | 'denomination';
  targetId?: string;
}

export interface HistoricalMapSite {
  id: string;
  name: BilingualText;
  religion: ReligionId | 'comparative';
  era: string;
  eraGroup: 'ancient' | 'classical' | 'medieval' | 'modern';
  // Normalized coordinates (0..1000 width, 0..520 height) on our custom historical Middle East / Mediterranean / Europe SVG map
  x: number;
  y: number;
  role: BilingualText;
  description: BilingualText;
  relatedId?: string;
}

export interface FiqhComparisonRow {
  id: string;
  topic: BilingualText;
  category: 'worship' | 'family' | 'transactions' | 'inheritance';
  hanafi: BilingualText;
  maliki: BilingualText;
  shafii: BilingualText;
  hanbali: BilingualText;
  jaafari: BilingualText;
  zaydi: BilingualText;
  ibadi: BilingualText;
  sourceNote: BilingualText;
}

export interface TafsirComparisonEntry {
  id: string;
  verseRef: BilingualText;
  arabicText: string;
  englishTranslation: string;
  interpretations: {
    exegete: BilingualText;
    school: BilingualText;
    method: 'bil_mathur' | 'bil_ray' | 'philosophical' | 'shia' | 'linguistic';
    summary: BilingualText;
  }[];
}

export interface DetailTarget {
  type: 'article' | 'personality' | 'denomination' | 'comparative' | 'controversy' | 'custom';
  id: string;
}

export interface CustomArticleRecord {
  id: string;
  slug: string;
  section: 'islam' | 'christianity' | 'judaism' | 'comparative' | 'history' | 'personalities';
  category: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  bodyAr: string;
  bodyEn?: string;
  sources?: string[];
  status: 'draft' | 'published';
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}
