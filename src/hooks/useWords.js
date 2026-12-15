import { useCallback, useEffect, useState } from 'react';
import { fetchWords } from '../lib/wordsApi';

// 단어 목록을 불러오는 커스텀 훅.
// 화면은 { words, loading, error, reload } 만 받아서 쓰면 됩니다.
export function useWords() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWords();
      setWords(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 의존성 [load]: load는 useCallback으로 고정돼 있어서
  // 이 effect는 화면이 처음 나타날 때 한 번 실행됩니다.
  useEffect(() => {
    load();
  }, [load]);

  return { words, loading, error, reload: load };
}
