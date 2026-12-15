import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import LevelFilter from '../components/LevelFilter';
import WordList from '../components/WordList';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { useWords } from '../hooks/useWords';
import { LEVELS } from '../lib/levels';

export default function WordListPage() {
  const { words, loading, error, reload } = useWords();
  // 필터와 검색어는 이 페이지에서만 쓰므로 페이지의 state로 둡니다.
  const [level, setLevel] = useState('all');
  const [keyword, setKeyword] = useState('');

  // 수준별 개수 (필터 버튼 옆 숫자)
  const counts = useMemo(() => {
    const result = { all: words.length };
    LEVELS.forEach((l) => {
      result[l.value] = words.filter((w) => w.level === l.value).length;
    });
    return result;
  }, [words]);

  // 필터·검색어가 바뀌면 보이는 목록이 바뀝니다 (상태 → 렌더링).
  // 보너스: useMemo로 words/level/keyword가 그대로면 다시 계산하지 않음
  const filteredWords = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return words.filter((w) => {
      const levelOk = level === 'all' || w.level === level;
      const keywordOk =
        !q || w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q);
      return levelOk && keywordOk;
    });
  }, [words, level, keyword]);

  function renderContent() {
    if (loading) return <Loading message="단어를 불러오는 중입니다..." />;
    if (error) return <ErrorState detail={error.message} onRetry={reload} />;
    if (words.length === 0)
      return (
        <EmptyState message="표시할 데이터가 없습니다.">
          <Link to="/words/new" className="btn btn-primary">첫 단어 등록하기</Link>
        </EmptyState>
      );
    if (filteredWords.length === 0)
      return <EmptyState message="조건에 맞는 단어가 없습니다." />;
    return <WordList words={filteredWords} />;
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>단어 목록</h1>
        <Link to="/words/new" className="btn btn-primary">+ 단어 등록</Link>
      </div>
      <div className="toolbar">
        <LevelFilter value={level} onChange={setLevel} counts={counts} />
        <Input
          id="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="단어나 뜻으로 검색"
        />
      </div>
      {renderContent()}
    </div>
  );
}
