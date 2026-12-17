import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import Flashcard from '../components/Flashcard';
import LevelFilter from '../components/LevelFilter';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { useWords } from '../hooks/useWords';

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizPage() {
  const { words, loading, error, reload } = useWords();

  // 퀴즈 진행 상태는 모두 이 페이지의 state입니다.
  const [level, setLevel] = useState('all');
  const [deck, setDeck] = useState(null); // 이번 판에 풀 카드 목록 (null이면 시작 전)
  const [index, setIndex] = useState(0); // 지금 몇 번째 카드인지
  const [flipped, setFlipped] = useState(false); // 뒷면을 보고 있는지
  const [known, setKnown] = useState([]); // "알아요" 누른 단어
  const [unknown, setUnknown] = useState([]); // "몰라요" 누른 단어

  const pool = useMemo(
    () => (level === 'all' ? words : words.filter((w) => w.level === level)),
    [words, level]
  );

  function start(list) {
    setDeck(shuffle(list));
    setIndex(0);
    setFlipped(false);
    setKnown([]);
    setUnknown([]);
  }

  function answer(isKnown) {
    const current = deck[index];
    if (isKnown) setKnown((prev) => [...prev, current]);
    else setUnknown((prev) => [...prev, current]);
    setIndex((prev) => prev + 1); // 다음 카드로 → 화면이 다음 카드로 바뀜
    setFlipped(false);
  }

  if (loading) return <Loading message="단어를 불러오는 중입니다..." />;
  if (error) return <ErrorState detail={error.message} onRetry={reload} />;
  if (words.length === 0)
    return (
      <EmptyState message="퀴즈를 풀 단어가 없습니다.">
        <Link to="/words/new" className="btn btn-primary">단어 등록하기</Link>
      </EmptyState>
    );

  // ① 시작 전: 수준 고르기
  if (!deck) {
    return (
      <div className="page quiz-page">
        <h1>단어 퀴즈</h1>
        <Card title="어떤 단어로 연습할까요?">
          <LevelFilter value={level} onChange={setLevel} />
          <p className="muted">선택한 단어 {pool.length}개를 섞어서 한 장씩 보여 줍니다.</p>
          <div className="form-actions">
            <Button onClick={() => start(pool)} disabled={pool.length === 0}>
              퀴즈 시작
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // ② 다 풀었을 때: 결과
  if (index >= deck.length) {
    const score = Math.round((known.length / deck.length) * 100);
    return (
      <div className="page quiz-page">
        <h1>퀴즈 결과</h1>
        <Card>
          <p className="quiz-score">
            {deck.length}개 중 <strong>{known.length}개</strong>를 알았어요 ({score}점)
          </p>
          {unknown.length > 0 && (
            <>
              <p className="muted">다시 볼 단어</p>
              <ul className="quiz-review">
                {unknown.map((w) => (
                  <li key={w.id}>
                    <Link to={`/words/${w.id}`}>{w.word}</Link> — {w.meaning}
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="form-actions">
            <Button variant="secondary" onClick={() => setDeck(null)}>
              처음으로
            </Button>
            {unknown.length > 0 && (
              <Button onClick={() => start(unknown)}>모르는 단어만 다시</Button>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // ③ 푸는 중: 카드 한 장
  const current = deck[index];
  return (
    <div className="page quiz-page">
      <div className="quiz-top">
        <h1>단어 퀴즈</h1>
        <span className="muted">
          {index + 1} / {deck.length}
        </span>
      </div>
      <div className="quiz-progress">
        <div className="quiz-progress-bar" style={{ width: `${(index / deck.length) * 100}%` }} />
      </div>
      <Flashcard word={current} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      <div className="quiz-actions">
        <Button variant="secondary" onClick={() => answer(false)} disabled={!flipped}>
          몰라요
        </Button>
        <Button onClick={() => answer(true)} disabled={!flipped}>
          알아요
        </Button>
      </div>
      {!flipped && <p className="muted small center">뜻을 확인한 뒤에 답할 수 있어요.</p>}
    </div>
  );
}
