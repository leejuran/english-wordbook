import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import LevelBadge from '../components/LevelBadge';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { useWordDetail } from '../hooks/useWordDetail';
import { deleteWord } from '../lib/wordsApi';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

export default function WordDetailPage() {
  const { id } = useParams(); // 주소 /words/:id 의 id
  const { word, loading, error, reload } = useWordDetail(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth();

  async function handleDelete() {
    if (!window.confirm(`'${word.word}'을(를) 삭제할까요?`)) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteWord(id);
      showToast('단어를 삭제했습니다.');
      navigate('/words'); // 삭제 후 목록으로 이동
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  }

  if (loading) return <Loading message="단어를 불러오는 중입니다..." />;
  if (error) return <ErrorState detail={error.message} onRetry={reload} />;
  if (!word)
    return (
      <EmptyState message="해당 단어를 찾을 수 없습니다.">
        <Link to="/words" className="btn btn-secondary">목록으로</Link>
      </EmptyState>
    );

  return (
    <div className="page">
      <Link to="/words" className="back-link">← 목록으로</Link>
      <Card>
        <div className="detail-top">
          <h1 className="detail-word">{word.word}</h1>
          <LevelBadge level={word.level} />
        </div>
        <p className="detail-meaning">{word.meaning}</p>
        {word.example ? (
          <blockquote className="detail-example">{word.example}</blockquote>
        ) : (
          <p className="muted">등록된 예문이 없습니다.</p>
        )}
        <p className="muted small">
          등록일: {new Date(word.created_at).toLocaleDateString('ko-KR')}
        </p>
        {deleteError && (
          <div className="form-error" role="alert">
            ⚠️ 삭제에 실패했습니다. 다시 시도하세요. <small>({deleteError})</small>
          </div>
        )}
        {/* 로그인한 사람에게만 수정·삭제 버튼을 보여 줌 */}
        {user ? (
          <div className="form-actions">
            <Link to={`/words/${id}/edit`} className="btn btn-secondary">수정</Link>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '삭제 중...' : '삭제'}
            </Button>
          </div>
        ) : (
          <p className="muted small">
            수정·삭제하려면 <Link to="/login" state={{ from: `/words/${id}` }}>로그인</Link>하세요.
          </p>
        )}
      </Card>
    </div>
  );
}
