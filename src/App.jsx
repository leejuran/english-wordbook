import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import WordListPage from './pages/WordListPage';
import WordDetailPage from './pages/WordDetailPage';
import WordNewPage from './pages/WordNewPage';
import WordEditPage from './pages/WordEditPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import QuizPage from './pages/QuizPage';
import ProtectedRoute from './components/ProtectedRoute';

// 주소(라우트)와 페이지를 연결하는 곳
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/words" element={<WordListPage />} />
        <Route
          path="/words/new"
          element={
            <ProtectedRoute>
              <WordNewPage />
            </ProtectedRoute>
          }
        />
        <Route path="/words/:id" element={<WordDetailPage />} />
        <Route
          path="/words/:id/edit"
          element={
            <ProtectedRoute>
              <WordEditPage />
            </ProtectedRoute>
          }
        />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
