import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

// 로그인한 사람만 들어갈 수 있는 페이지를 감쌉니다. (보너스: 보호 라우트)
// 로그인 안 했으면 /login으로 보내고, 로그인 후 원래 가려던 곳으로 돌아오게 합니다.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}
