import { useNavigate } from 'react-router-dom';
import WordForm from '../components/WordForm';
import { createWord } from '../lib/wordsApi';
import { useToast } from '../context/ToastContext';

export default function WordNewPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  async function handleCreate(values) {
    const created = await createWord(values); // 실패하면 WordForm이 에러를 보여 줌
    showToast(`'${created.word}' 단어를 등록했습니다.`);
    navigate(`/words/${created.id}`); // 성공하면 상세 페이지로 이동
  }

  return (
    <div className="page">
      <h1>단어 등록</h1>
      <WordForm onSubmit={handleCreate} submitLabel="등록하기" onCancel={() => navigate(-1)} />
    </div>
  );
}
