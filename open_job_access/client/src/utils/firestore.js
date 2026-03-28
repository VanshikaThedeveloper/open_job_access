// ── Firestore Data Layer ────────────────────────────────────────
// Replaces localStorage-based storage.js with real Firestore queries.

import { db } from './firebase';
import {
  collection, doc,
  getDocs, getDoc, addDoc, updateDoc, deleteDoc, setDoc,
  query, where, orderBy, serverTimestamp,
} from 'firebase/firestore';

// ── Collection refs ────────────────────────────────────────────
const jobsCol         = () => collection(db, 'jobs');
const applicationsCol = () => collection(db, 'applications');
const queriesCol      = () => collection(db, 'queries');
const adminsCol       = () => collection(db, 'admins');
const adminReqCol     = () => collection(db, 'admin_requests');

// ── Helper: convert Firestore snapshot to array of {id, ...data} ──
const snapToArray = (snap) => snap.docs.map(d => ({ id: d.id, ...d.data() }));

// ═══════════════════════════════════════════════════════════════
//  JOBS
// ═══════════════════════════════════════════════════════════════

/** Get all jobs (public) */
export const getJobs = async () => {
  const snap = await getDocs(query(jobsCol(), orderBy('createdAt', 'desc')));
  return snapToArray(snap);
};

/** Get jobs by a specific admin */
export const getJobsByAdmin = async (adminId) => {
  const snap = await getDocs(
    query(jobsCol(), where('adminId', '==', adminId))
  );
  return snapToArray(snap).sort((a, b) => {
    const ta = a.createdAt?.toMillis?.() || 0;
    const tb = b.createdAt?.toMillis?.() || 0;
    return tb - ta;
  });
};

/** Add a new job (admin) */
export const addJob = async (job, adminId) => {
  const docRef = await addDoc(jobsCol(), {
    ...job,
    adminId,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...job, adminId };
};

/** Update existing job */
export const updateJob = async (id, updates) => {
  await updateDoc(doc(db, 'jobs', id), updates);
};

/** Delete a job */
export const deleteJob = async (id) => {
  await deleteDoc(doc(db, 'jobs', id));
};

// ═══════════════════════════════════════════════════════════════
//  APPLICATIONS
// ═══════════════════════════════════════════════════════════════

/** Submit job application (public — no auth needed) */
export const submitApplication = async (data) => {
  const docRef = await addDoc(applicationsCol(), {
    ...data,
    status: 'Pending',
    submittedAt: serverTimestamp(),
  });
  return { id: docRef.id, ...data, status: 'Pending' };
};

/** Get applications for a specific admin's jobs */
export const getApplicationsByAdmin = async (adminId) => {
  const snap = await getDocs(
    query(applicationsCol(), where('adminId', '==', adminId))
  );
  return snapToArray(snap).sort((a, b) => {
    const ta = a.submittedAt?.toMillis?.() || 0;
    const tb = b.submittedAt?.toMillis?.() || 0;
    return tb - ta;
  });
};

/** Get ALL applications (admin_0 only) */
export const getAllApplications = async () => {
  const snap = await getDocs(query(applicationsCol(), orderBy('submittedAt', 'desc')));
  return snapToArray(snap);
};

/** Update application status */
export const updateApplicationStatus = async (id, status) => {
  await updateDoc(doc(db, 'applications', id), { status });
};

/** Download resume — works with base64 data stored in doc */
export const downloadResume = (application) => {
  const { resumeData, resumeName, name } = application;
  if (!resumeData) throw new Error('No resume stored for this application.');
  const link = document.createElement('a');
  link.href = resumeData;
  link.download = resumeName || `${name}_resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// ═══════════════════════════════════════════════════════════════
//  QUERIES
// ═══════════════════════════════════════════════════════════════

/** Submit a query (public — no auth needed) */
export const submitQuery = async (data) => {
  const docRef = await addDoc(queriesCol(), {
    ...data,
    resolved: false,
    submittedAt: serverTimestamp(),
  });
  return { id: docRef.id, ...data };
};

/** Get all queries (admin_0 only) */
export const getQueries = async () => {
  const snap = await getDocs(query(queriesCol(), orderBy('submittedAt', 'desc')));
  return snapToArray(snap);
};

/** Mark query as resolved */
export const resolveQuery = async (id) => {
  await updateDoc(doc(db, 'queries', id), { resolved: true });
};

// ═══════════════════════════════════════════════════════════════
//  ADMIN MANAGEMENT
// ═══════════════════════════════════════════════════════════════

/** Get admin profile from Firestore */
export const getAdminProfile = async (uid) => {
  const snap = await getDoc(doc(db, 'admins', uid));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

/** Get all admins (admin_0 only) */
export const getAllAdmins = async () => {
  const snap = await getDocs(adminsCol());
  return snapToArray(snap);
};

/** Ban/unban an admin */
export const setAdminBanned = async (adminId, banned) => {
  await updateDoc(doc(db, 'admins', adminId), { banned });
};

// ═══════════════════════════════════════════════════════════════
//  ADMIN REQUESTS
// ═══════════════════════════════════════════════════════════════

/** Submit admin registration request (public) */
export const submitAdminRequest = async (data) => {
  const docRef = await addDoc(adminReqCol(), {
    name: data.name,
    email: data.email,
    uid: data.uid || '',
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id };
};

/** Approve admin request — creates admins/ doc directly (Spark plan, no Cloud Functions) */
export const approveAdminRequest = async (req, approvedByUid) => {
  if (!req.uid) throw new Error('Request has no UID — the user may not have registered via Auth yet.');
  // 1. Create the admin document
  await setDoc(doc(db, 'admins', req.uid), {
    email: req.email,
    name: req.name,
    role: 'admin',
    banned: false,
    createdAt: serverTimestamp(),
    approvedBy: approvedByUid,
  });
  // 2. Update the request status
  await updateDoc(doc(db, 'admin_requests', req.id), {
    status: 'approved',
    approvedAt: serverTimestamp(),
    approvedBy: approvedByUid,
  });
};

/** Reject admin request — updates status (Spark plan) */
export const rejectAdminRequest = async (reqId, rejectedByUid) => {
  await updateDoc(doc(db, 'admin_requests', reqId), {
    status: 'rejected',
    rejectedAt: serverTimestamp(),
    rejectedBy: rejectedByUid,
  });
};

/** Get all admin requests (admin_0 only) */
export const getAdminRequests = async () => {
  const snap = await getDocs(query(adminReqCol(), orderBy('createdAt', 'desc')));
  return snapToArray(snap);
};

// ═══════════════════════════════════════════════════════════════
//  BOOKMARKS (kept in localStorage — no auth needed)
// ═══════════════════════════════════════════════════════════════
const BM_KEY = 'oja_bookmarks';

export const getBookmarks = () => {
  try { return JSON.parse(localStorage.getItem(BM_KEY)) || []; } catch { return []; }
};

export const toggleBookmark = (jobId) => {
  const bm = getBookmarks();
  if (bm.includes(jobId)) {
    const updated = bm.filter(id => id !== jobId);
    localStorage.setItem(BM_KEY, JSON.stringify(updated));
    return false;
  } else {
    localStorage.setItem(BM_KEY, JSON.stringify([...bm, jobId]));
    return true;
  }
};
