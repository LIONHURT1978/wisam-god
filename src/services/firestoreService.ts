import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import type { CustomArticleRecord, Lang } from '../types/encyclopedia';

export interface BookmarkRecord {
  id: string;
  userId: string;
  itemType: 'article' | 'personality' | 'denomination' | 'comparative' | 'scripture' | 'controversy' | 'source';
  itemId: string;
  titleAr: string;
  titleEn: string;
  section: string;
  note?: string;
}

export interface ReadingListRecord {
  id: string;
  userId: string;
  title: string;
  description?: string;
  itemIds: string[];
}

export interface CommentRecord {
  id: string;
  userId: string;
  authorName: string;
  targetType: 'article' | 'personality' | 'denomination' | 'comparative' | 'scripture' | 'controversy';
  targetId: string;
  body: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt?: unknown;
}

export interface ContributionRecord {
  id: string;
  userId: string;
  authorName: string;
  contributionType: 'correction' | 'reference' | 'article';
  targetTitle: string;
  targetId?: string;
  body: string;
  sourceCitation?: string;
  status: 'pending' | 'in_review' | 'approved' | 'rejected';
  reviewerNote?: string;
}

export interface AuditLogRecord {
  id: string;
  actorUid: string;
  action: string;
  targetType: string;
  targetId?: string;
  details?: string;
  createdAt?: unknown;
}

export interface ContactMessageRecord {
  id: string;
  userId: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'resolved';
}

// === User Profile ===
export async function syncUserProfile(lang: Lang): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        email: (user.email || 'user@example.com').slice(0, 200),
        displayName: (user.displayName || 'Researcher').slice(0, 120),
        photoURL: (user.photoURL || '').slice(0, 500),
        preferredLang: lang,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        displayName: (user.displayName || 'Researcher').slice(0, 120),
        photoURL: (user.photoURL || '').slice(0, 500),
        preferredLang: lang,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function checkAdminMarker(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// === Bookmarks ===
export async function fetchUserBookmarks(uid: string): Promise<BookmarkRecord[]> {
  try {
    const q = query(collection(db, 'bookmarks'), where('userId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookmarkRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookmarks');
  }
}

export async function addBookmark(input: Omit<BookmarkRecord, 'id' | 'userId'>): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Must be signed in');
  try {
    const ref = await addDoc(collection(db, 'bookmarks'), {
      userId: user.uid,
      itemType: input.itemType,
      itemId: input.itemId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128),
      titleAr: input.titleAr.slice(0, 240),
      titleEn: input.titleEn.slice(0, 240),
      section: input.section.slice(0, 80),
      note: (input.note || '').slice(0, 1000),
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'bookmarks');
  }
}

export async function removeBookmark(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'bookmarks', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `bookmarks/${id}`);
  }
}

// === Reading Lists ===
export async function fetchUserReadingLists(uid: string): Promise<ReadingListRecord[]> {
  try {
    const q = query(collection(db, 'readingLists'), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ReadingListRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'readingLists');
  }
}

export async function createReadingList(title: string, description = ''): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Must be signed in');
  try {
    const ref = await addDoc(collection(db, 'readingLists'), {
      userId: user.uid,
      title: title.trim().slice(0, 160),
      description: description.trim().slice(0, 600),
      itemIds: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'readingLists');
  }
}

export async function deleteReadingList(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'readingLists', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `readingLists/${id}`);
  }
}

// === Comments (Moderated) ===
export async function fetchApprovedComments(targetId: string): Promise<CommentRecord[]> {
  try {
    const q = query(
      collection(db, 'comments'),
      where('targetId', '==', targetId),
      where('status', '==', 'approved'),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CommentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'comments');
  }
}

export async function fetchAllCommentsAdmin(): Promise<CommentRecord[]> {
  try {
    const q = query(collection(db, 'comments'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CommentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'comments');
  }
}

export async function submitComment(
  targetType: CommentRecord['targetType'],
  targetId: string,
  body: string,
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Must be signed in');
  try {
    const ref = await addDoc(collection(db, 'comments'), {
      userId: user.uid,
      authorName: (user.displayName || 'Researcher').slice(0, 120),
      targetType,
      targetId: targetId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128),
      body: body.trim().slice(0, 3000),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'comments');
  }
}

export async function moderateComment(id: string, status: 'approved' | 'rejected'): Promise<void> {
  try {
    await updateDoc(doc(db, 'comments', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `comments/${id}`);
  }
}

// === Contributions ===
export async function fetchUserContributions(uid: string): Promise<ContributionRecord[]> {
  try {
    const q = query(collection(db, 'contributions'), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContributionRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contributions');
  }
}

export async function fetchAllContributionsAdmin(): Promise<ContributionRecord[]> {
  try {
    const q = query(collection(db, 'contributions'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContributionRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contributions');
  }
}

export async function submitContribution(input: {
  contributionType: ContributionRecord['contributionType'];
  targetTitle: string;
  targetId?: string;
  body: string;
  sourceCitation?: string;
}): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Must be signed in');
  try {
    const ref = await addDoc(collection(db, 'contributions'), {
      userId: user.uid,
      authorName: (user.displayName || 'Contributor').slice(0, 120),
      contributionType: input.contributionType,
      targetTitle: input.targetTitle.trim().slice(0, 240),
      targetId: (input.targetId || '').slice(0, 128),
      body: input.body.trim().slice(0, 8000),
      sourceCitation: (input.sourceCitation || '').trim().slice(0, 1000),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'contributions');
  }
}

export async function reviewContribution(
  id: string,
  status: ContributionRecord['status'],
  reviewerNote = '',
): Promise<void> {
  try {
    await updateDoc(doc(db, 'contributions', id), {
      status,
      reviewerNote: reviewerNote.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `contributions/${id}`);
  }
}

// === Custom Encyclopedia Articles ===
export async function fetchPublishedCustomArticles(): Promise<CustomArticleRecord[]> {
  try {
    const q = query(collection(db, 'customArticles'), where('status', '==', 'published'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CustomArticleRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'customArticles');
  }
}

export async function fetchAllCustomArticlesAdmin(): Promise<CustomArticleRecord[]> {
  try {
    const q = query(collection(db, 'customArticles'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CustomArticleRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'customArticles');
  }
}

export async function saveCustomArticle(
  input: Omit<CustomArticleRecord, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Must be signed in');
  try {
    const safeSlug = input.slug.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || `entry-${Date.now()}`;
    const ref = await addDoc(collection(db, 'customArticles'), {
      slug: safeSlug,
      section: input.section,
      category: input.category.slice(0, 80),
      titleAr: input.titleAr.trim().slice(0, 240),
      titleEn: input.titleEn.trim().slice(0, 240),
      summaryAr: input.summaryAr.trim().slice(0, 1000),
      summaryEn: input.summaryEn.trim().slice(0, 1000),
      bodyAr: input.bodyAr.trim().slice(0, 30000),
      bodyEn: (input.bodyEn || '').trim().slice(0, 30000),
      sources: (input.sources || []).slice(0, 20),
      status: input.status,
      authorId: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'customArticles');
  }
}

export async function deleteCustomArticle(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customArticles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `customArticles/${id}`);
  }
}

// === Audit Logs ===
export async function logAdminAction(action: string, targetType: string, targetId = '', details = ''): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await addDoc(collection(db, 'auditLogs'), {
      actorUid: user.uid,
      action: action.slice(0, 120),
      targetType: targetType.slice(0, 80),
      targetId: targetId.slice(0, 128),
      details: details.slice(0, 1000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Audit log write skipped:', error);
  }
}

export async function fetchAuditLogsAdmin(): Promise<AuditLogRecord[]> {
  try {
    const q = query(collection(db, 'auditLogs'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLogRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'auditLogs');
  }
}

// === Contact Messages ===
export async function submitContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Must be signed in');
  try {
    const ref = await addDoc(collection(db, 'contactMessages'), {
      userId: user.uid,
      name: input.name.trim().slice(0, 120),
      email: input.email.trim().slice(0, 200),
      subject: input.subject.trim().slice(0, 200),
      message: input.message.trim().slice(0, 4000),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'contactMessages');
  }
}

export async function fetchContactMessagesAdmin(): Promise<ContactMessageRecord[]> {
  try {
    const q = query(collection(db, 'contactMessages'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessageRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contactMessages');
  }
}
