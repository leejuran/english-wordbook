import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

// 모든 페이지에 공통으로 들어가는 헤더와 네비게이션.
// <Outlet /> 자리에 각 페이지가 들어갑니다.
export default function Layout() {
  const { user, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  async function handleSignOut() {
    await signOut();
    showToast('로그아웃했습니다.');
    navigate('/');
  }

  return (
    <div className="app">
      <header className="header">
        <NavLink to="/" className="logo">
          📘 English Wordbook
        </NavLink>
        <nav className="nav">
          <NavLink to="/" end className={linkClass}>
            홈
          </NavLink>
          <NavLink to="/words" end className={linkClass}>
            단어 목록
          </NavLink>
          <NavLink to="/words/new" className={linkClass}>
            단어 등록
          </NavLink>
          <NavLink to="/quiz" className={linkClass}>
            단어 퀴즈
          </NavLink>
        </nav>
        <div className="auth-area">
          {user ? (
            <>
              <span className="user-email" title={user.email}>
                {user.email}
              </span>
              <button type="button" className="link-button" onClick={handleSignOut}>
                로그아웃
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>
              로그인
            </NavLink>
          )}
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">코디세이 React SPA 과제 · English Wordbook</footer>
    </div>
  );
}
