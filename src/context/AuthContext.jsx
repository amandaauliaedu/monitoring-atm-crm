import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as api from '../services/authService.js';

const KEY = 'atmcrm.session';
const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

function readSession() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && typeof v.username === 'string' ? v : null; } catch { return null; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);
  const signIn = useCallback(async (username, password) => {
    const d = await api.login(username, password);
    const u = { username: d.username };
    try { localStorage.setItem(KEY, JSON.stringify(u)); } catch { /* penyimpanan dinonaktifkan */ }
    setUser(u);
  }, []);
  const signOut = useCallback(() => { try { localStorage.removeItem(KEY); } catch { /* abaikan */ } setUser(null); }, []);
  const value = useMemo(() => ({ user, signIn, signOut, changePassword: (oldP, newP) => api.changePassword(user.username, oldP, newP) }), [user, signIn, signOut]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
