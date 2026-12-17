import LevelBadge from './LevelBadge';

// 앞면(단어)과 뒷면(뜻·예문)이 있는 카드.
// flipped prop에 따라 어느 면을 보여 줄지 달라지고, 클릭하면 onFlip을 부릅니다.
export default function Flashcard({ word, flipped, onFlip }) {
  return (
    <button
      type="button"
      className={`flashcard ${flipped ? 'is-flipped' : ''}`}
      onClick={onFlip}
      aria-label={flipped ? '앞면 보기' : '뜻 보기'}
    >
      <div className="flashcard-inner">
        <div className="flashcard-face flashcard-front">
          <LevelBadge level={word.level} />
          <strong className="flashcard-word">{word.word}</strong>
          <span className="flashcard-hint">카드를 눌러 뜻 보기</span>
        </div>
        <div className="flashcard-face flashcard-back">
          <span className="flashcard-small">{word.word}</span>
          <strong className="flashcard-meaning">{word.meaning}</strong>
          {word.example && <p className="flashcard-example">“{word.example}”</p>}
        </div>
      </div>
    </button>
  );
}
