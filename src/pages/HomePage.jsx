import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { useWords } from '../hooks/useWords';
import { LEVELS } from '../lib/levels';

export default function HomePage() {
  const { words, loading, error, reload } = useWords();

  return (
    <div className="page">
      <section className="hero">
        <h1>나만의 영어 단어장</h1>
        <p>중학·고등·수능 단어를 수준별로 모으고, 예문과 함께 정리하세요.</p>
        <div className="hero-actions">
          <Link to="/words" className="btn btn-primary">단어 보러 가기</Link>
          <Link to="/words/new" className="btn btn-secondary">새 단어 등록</Link>
          <Link to="/quiz" className="btn btn-secondary">단어 퀴즈</Link>
        </div>
      </section>

      <Card title="수준별 단어 수">
        {loading && <Loading />}
        {!loading && error && <ErrorState detail={error.message} onRetry={reload} />}
        {!loading && !error && (
          <div className="stats">
            <div className="stat">
              <span className="stat-number">{words.length}</span>
              <span className="stat-label">전체</span>
            </div>
            {LEVELS.map((level) => (
              <div className="stat" key={level.value}>
                <span className="stat-number">
                  {words.filter((w) => w.level === level.value).length}
                </span>
                <span className="stat-label">{level.label}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
