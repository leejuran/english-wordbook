import { NavLink, Outlet } from 'react-router-dom';

// 모든 페이지에 공통으로 들어가는 헤더와 네비게이션.
// <Outlet /> 자리에 각 페이지가 들어갑니다.
export default function Layout() {
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');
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
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">코디세이 React SPA 과제 · English Wordbook</footer>
    </div>
  );
}
