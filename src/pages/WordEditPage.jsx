import { useNavigate, useParams } from 'react-router-dom';
import WordForm from '../components/WordForm';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { useWordDetail } from '../hooks/useWordDetail';
import { updateWord } from '../lib/wordsApi';
import { useToast } from '../context/ToastContext';

export default function WordEditPage() {
  const { id } = useParams();
  const { word, loading, error, reload } = useWordDetail(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  async function handleUpdate(values) {
    await updateWord(id, values);
    showToast('단어를 수정했습니다.');
    navigate(`/words/${id}`);
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState detail={error.message} onRetry={reload} />;
  if (!word) return <EmptyState message="해당 단어를 찾을 수 없습니다." />;

  return (
    <div className="page">
      <h1>단어 수정</h1>
      <WordForm
        initialValues={{
          word: word.word,
          meaning: word.meaning,
          level: word.level,
          example: word.example ?? '',
        }}
        onSubmit={handleUpdate}
        submitLabel="수정하기"
        onCancel={() => navigate(`/words/${id}`)}
      />
    </div>
  );
}
