import { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';

// ... (Interface AuthUser)
interface AuthUser {
  _id: string;
  username: string;
  role: 'admin' | 'editor';
  token: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean; 
  login: (userData: AuthUser) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isEditor: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true); // <-- AJOUTER (commence à true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // <-- AJOUTER (fini de charger)
  }, []);

  const login = (userData: AuthUser) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';
  const isEditor = user?.role === 'editor' || user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isAdmin, isEditor, loading }}> {/* <-- AJOUTER 'loading' */}
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  // ... (le hook useAuth ne change pas)
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
  }
  return context;
};