/**
 * Cloud Functions for Open Job Access
 *
 * - approveAdmin: Creates Firebase Auth user + Firestore admin doc (callable by admin_0)
 * - rejectAdmin:  Marks admin request as rejected (callable by admin_0)
 * - setupAdmin0:  One-time function to setup the super admin account
 */

const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { initializeApp }      = require('firebase-admin/app');
const { getAuth }            = require('firebase-admin/auth');
const { getFirestore }       = require('firebase-admin/firestore');

initializeApp();
const db   = getFirestore();
const auth = getAuth();

// ── Helper: verify caller is admin_0 ────────────────────────────
async function verifyAdmin0(uid) {
  const adminDoc = await db.doc(`admins/${uid}`).get();
  if (!adminDoc.exists || adminDoc.data().role !== 'admin_0') {
    throw new HttpsError('permission-denied', 'Only Super Admin can perform this action.');
  }
}

// ═══════════════════════════════════════════════════════════════
//  APPROVE ADMIN
// ═══════════════════════════════════════════════════════════════
exports.approveAdmin = onCall(async (request) => {
  // Must be authenticated
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Must be logged in.');
  }

  // Must be admin_0
  await verifyAdmin0(request.auth.uid);

  const { requestId, email, password, name } = request.data;
  if (!requestId || !email || !password || !name) {
    throw new HttpsError('invalid-argument', 'Missing required fields.');
  }

  try {
    // 1. Create Firebase Auth user
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
    });

    // 2. Set custom claims for role-based access
    await auth.setCustomUserClaims(userRecord.uid, { role: 'admin' });

    // 3. Create admin document in Firestore
    await db.doc(`admins/${userRecord.uid}`).set({
      email,
      name,
      role: 'admin',
      banned: false,
      createdAt: new Date(),
      approvedBy: request.auth.uid,
    });

    // 4. Update the admin request status
    await db.doc(`admin_requests/${requestId}`).update({
      status: 'approved',
      approvedAt: new Date(),
      approvedBy: request.auth.uid,
      uid: userRecord.uid,
    });

    return { success: true, uid: userRecord.uid };
  } catch (err) {
    if (err.code === 'auth/email-already-exists') {
      throw new HttpsError('already-exists', 'An account with this email already exists.');
    }
    throw new HttpsError('internal', err.message);
  }
});

// ═══════════════════════════════════════════════════════════════
//  REJECT ADMIN
// ═══════════════════════════════════════════════════════════════
exports.rejectAdmin = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Must be logged in.');
  }

  await verifyAdmin0(request.auth.uid);

  const { requestId } = request.data;
  if (!requestId) {
    throw new HttpsError('invalid-argument', 'Missing requestId.');
  }

  await db.doc(`admin_requests/${requestId}`).update({
    status: 'rejected',
    rejectedAt: new Date(),
    rejectedBy: request.auth.uid,
  });

  return { success: true };
});

// ═══════════════════════════════════════════════════════════════
//  SETUP ADMIN_0 (one-time setup)
//  Call this via Firebase Shell or HTTP to bootstrap the super admin.
//  Usage:
//    1. Create a user in Firebase Auth Console with email/password
//    2. Call this function with { uid: 'THE_UID' }
// ═══════════════════════════════════════════════════════════════
exports.setupAdmin0 = onCall(async (request) => {
  const { uid, email, name } = request.data;
  if (!uid) {
    throw new HttpsError('invalid-argument', 'Missing uid.');
  }

  // Check if admin_0 already exists
  const adminsSnap = await db.collection('admins')
    .where('role', '==', 'admin_0')
    .limit(1)
    .get();

  if (!adminsSnap.empty) {
    throw new HttpsError('already-exists', 'A Super Admin already exists.');
  }

  // Set custom claims
  await auth.setCustomUserClaims(uid, { role: 'admin_0' });

  // Create admin document
  await db.doc(`admins/${uid}`).set({
    email: email || '',
    name: name || 'Super Admin',
    role: 'admin_0',
    banned: false,
    createdAt: new Date(),
  });

  return { success: true, message: 'Super Admin setup complete.' };
});
