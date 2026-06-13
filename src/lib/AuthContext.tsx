import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { supabase } from "./supabase";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthCtx>({ 
  user: null, 
  login: async () => {}, 
  register: async () => {}, 
  logout: async () => {},
  loading: true 
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Очистка данных пользователя
  const mapUser = (supabaseUser: any): User | null => {
    if (!supabaseUser) return null;
    return {
      id: supabaseUser.id,
      email: supabaseUser.email || "",
      name: supabaseUser.user_metadata?.display_name || supabaseUser.email?.split('@')[0] || "User",
    };
  };

  useEffect(() => {
    // 1. Проверяем текущую сессию
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(mapUser(session?.user));
      setLoading(false);
    };

    initAuth();

    // 2. Подписываемся на изменения (вход/выход)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(mapUser(session?.user));
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const register = async (name: string, email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { 
        data: { display_name: name } 
      }
    });
    
    if (error) throw error;

    // Если регистрация прошла успешно, но сессия не создалась (редкий случай), пробуем войти
    if (data.user && !data.session) {
      await login(email, password);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);