import { memo } from 'react';
import { Link } from 'react-router-dom';
import LevelBadge from './LevelBadge';

// 단어 하나를 보여 주는 카드. to가 있으면 클릭해서 상세로 이동합니다.
// (보너스: React.memo로 같은 단어면 다시 그리지 않음)
function WordCard({ word, to }) {
  const content = (
    <>
      <div className="word-card-top">
        <strong className="word-card-word">{word.word || '(단어)'}</strong>
        <LevelBadge level={word.level} />
      </div>
      <p className="word-card-meaning">{word.meaning || '(뜻)'}</p>
      {word.example && <p className="word-card-example">“{word.example}”</p>}
    </>
  );

  return to ? (
    <Link to={to} className="word-card">
      {content}
    </Link>
  ) : (
    <div className="word-card">{content}</div>
  );
}

export default memo(WordCard);
