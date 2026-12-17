import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const { user, signIn, signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/words';

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [notice, setNotice] = useState(null);

  // 이미 로그인한 상태로 /login에 오면 바로 돌려보냄
  if (user) return <Navigate to={from} replace />;

  const isLogin = mode === 'login';

  function validate() {
    const next = {};
    if (!email.trim()) next.email = '이메일을 입력하세요.';
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = '이메일 형식이 올바르지 않습니다.';
    if (!password) next.password = '비밀번호를 입력하세요.';
    else if (password.length < 6) next.password = '비밀번호는 6자 이상입니다.';
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    setNotice(null);
    try {
      if (isLogin) {
        await signIn(email.trim(), password);
        showToast('로그인했습니다.');
        navigate(from, { replace: true });
      } else {
        const { needsConfirm } = await signUp(email.trim(), password);
        if (needsConfirm) {
          setNotice('가입 확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인하세요.');
          setMode('login');
        } else {
          showToast('회원가입이 완료됐습니다.');
          navigate(from, { replace: true });
        }
      }
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function switchMode() {
    setMode(isLogin ? 'signup' : 'login');
    setErrors({});
    setSubmitError(null);
  }

  return (
    <div className="page auth-page">
      <Card title={isLogin ? '로그인' : '회원가입'}>
        <p className="muted small">
          단어 목록은 누구나 볼 수 있고, 단어 등록·수정·삭제는 로그인한 사람만 할 수 있습니다.
        </p>
        {notice && <div className="form-notice">{notice}</div>}
        {submitError && (
          <div className="form-error" role="alert">
            ⚠️ {submitError}
          </div>
        )}
        <form onSubmit={handleSubmit} noValidate>
          <Input
            id="email"
            label="이메일"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="you@example.com"
          />
          <Input
            id="password"
            type="password"
            label="비밀번호"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="6자 이상"
          />
          <div className="form-actions">
            <Button type="submit" disabled={submitting}>
              {submitting ? '처리 중...' : isLogin ? '로그인' : '회원가입'}
            </Button>
          </div>
        </form>
        <p className="auth-switch">
          {isLogin ? '계정이 없나요?' : '이미 계정이 있나요?'}{' '}
          <button type="button" className="link-button" onClick={switchMode}>
            {isLogin ? '회원가입' : '로그인'}
          </button>
        </p>
      </Card>
    </div>
  );
}
