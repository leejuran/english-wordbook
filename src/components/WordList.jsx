import WordCard from './WordCard';

// 단어 카드 목록. words 배열을 받아 카드로 그립니다.
export default function WordList({ words }) {
  return (
    <div className="word-list">
      {words.map((word) => (
        <WordCard key={word.id} word={word} to={`/words/${word.id}`} />
      ))}
    </div>
  );
}
