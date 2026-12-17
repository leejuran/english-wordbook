import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// 로그인한 사용자를 전역 상태로 관리합니다. (보너스: 전역 상태 + 인증)
// 어느 컴포넌트에서든 const { user } = useAuth(); 로 로그인 여부를 알 수 있습니다.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 처음 로그인 상태를 확인하는 중

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    // 1) 앱이 처음 켜질 때: 이미 로그인돼 있는지 확인
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // 2) 그 뒤로 로그인/로그아웃이 일어날 때마다 user state를 갱신
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    // 화면이 사라질 때 구독 해제 (useEffect의 정리 함수)
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      signIn: async (email, password) => {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error(translateAuthError(error.message));
      },
      signUp: async (email, password) => {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw new Error(translateAuthError(error.message));
        // 이메일 인증이 켜져 있으면 session이 없음 → 메일 확인이 필요
        return { needsConfirm: !data.session };
      },
      signOut: async () => {
        await supabase.auth.signOut();
      },
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth는 AuthProvider 안에서만 쓸 수 있습니다.');
  return context;
}

function translateAuthError(message) {
  if (/invalid login credentials/i.test(message)) return '이메일 또는 비밀번호가 맞지 않습니다.';
  if (/already registered/i.test(message)) return '이미 가입된 이메일입니다. 로그인해 주세요.';
  if (/email not confirmed/i.test(message)) return '이메일 인증이 아직 안 됐습니다. 메일함을 확인하세요.';
  if (/password should be at least/i.test(message)) return '비밀번호는 6자 이상이어야 합니다.';
  if (/rate limit/i.test(message)) return '요청이 너무 많습니다. 잠시 후 다시 시도하세요.';
  return message;
}
