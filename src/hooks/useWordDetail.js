import { useCallback, useEffect, useState } from 'react';
import { fetchWord } from '../lib/wordsApi';

// 단어 하나를 id로 불러오는 커스텀 훅.
// id가 바뀌면(예: /words/3 → /words/7) 다시 불러옵니다.
export function useWordDetail(id) {
  const [word, setWord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWord(id);
      setWord(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // 의존성 [load] → load는 id에 따라 새로 만들어지므로, 결국 id가 바뀔 때마다 실행됩니다.
  useEffect(() => {
    load();
  }, [load]);

  return { word, loading, error, reload: load };
}
