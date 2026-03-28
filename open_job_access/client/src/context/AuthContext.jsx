// ── Auth Context ────────────────────────────────────────────────
// Provides current user, role, and auth methods to the entire app.

import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../utils/firebase';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { getAdminProfile } from '../utils/firestore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);   // Firebase Auth user
  const [profile, setProfile] = useState(null);   // Firestore admin doc {role, name, ...}
  const [loading, setLoading] = useState(true);   // true until first auth check completes

  // Listen to auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          console.log('[Auth] User detected:', firebaseUser.uid);
          const adminDoc = await getAdminProfile(firebaseUser.uid);
          console.log('[Auth] Admin profile:', adminDoc);
          setProfile(adminDoc);
        } catch (err) {
          console.error('[Auth] Failed to load profile:', err);
          setProfile(null);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  // Login
  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    console.log('[Login] Auth successful, UID:', cred.user.uid);
    try {
      const adminDoc = await getAdminProfile(cred.user.uid);
      console.log('[Login] Profile result:', adminDoc);
      if (!adminDoc) {
        await signOut(auth);
        throw new Error('Account not found or not yet approved.');
      }
      if (adminDoc.banned) {
        await signOut(auth);
        throw new Error('Your account has been suspended. Contact the super admin.');
      }
      setProfile(adminDoc);
      return adminDoc;
    } catch (err) {
      console.error('[Login] Profile fetch error:', err);
      await signOut(auth);
      throw err;
    }
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setProfile(null);
  };

  // Computed role helpers
  const role     = profile?.role || null;         // 'admin_0' | 'admin' | null
  const isAdmin0 = role === 'admin_0';
  const isAdmin  = role === 'admin' || role === 'admin_0';

  return (
    <AuthContext.Provider value={{
      user, profile, role, isAdmin0, isAdmin, loading,
      login, logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
