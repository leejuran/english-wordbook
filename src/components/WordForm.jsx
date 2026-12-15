import { useState } from 'react';
import Button from './Button';
import Input from './Input';
import Textarea from './Textarea';
import Select from './Select';
import WordCard from './WordCard';
import { LEVELS } from '../lib/levels';

const EMPTY = { word: '', meaning: '', level: '', example: '' };

function validate(values) {
  const errors = {};
  if (!values.word.trim()) errors.word = '단어를 입력하세요.';
  else if (!/^[A-Za-z][A-Za-z\s'-]*$/.test(values.word.trim()))
    errors.word = '영어 알파벳으로 입력하세요.';
  if (!values.meaning.trim()) errors.meaning = '뜻을 입력하세요.';
  if (!values.level) errors.level = '수준을 고르세요.';
  return errors;
}

// 등록과 수정에 함께 쓰는 폼.
// - initialValues: 수정할 때 원래 값 (등록이면 비어 있음)
// - onSubmit: 저장 버튼을 눌렀을 때 부모가 할 일 (Supabase 저장)
// - submitLabel: 버튼 글자 ("등록하기" / "수정하기")
export default function WordForm({ initialValues = EMPTY, onSubmit, submitLabel = '저장', onCancel }) {
  // 폼 입력값은 이 컴포넌트 안의 state로 관리합니다 (controlled input).
  const [values, setValues] = useState({ ...EMPTY, ...initialValues });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  function handleChange(field) {
    return (event) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      // 입력을 고치면 그 칸의 에러 메시지는 지웁니다.
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // 필수값이 비어 있으면 제출하지 않음

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit({
        word: values.word.trim(),
        meaning: values.meaning.trim(),
        level: values.level,
        example: values.example.trim() || null,
      });
    } catch (err) {
      setSubmitError(err.message || '저장에 실패했습니다.');
      setSubmitting(false);
    }
  }

  return (
    <div className="form-layout">
      <form className="word-form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <div className="form-error" role="alert">
            ⚠️ 저장에 실패했습니다. 다시 시도하세요. <small>({submitError})</small>
          </div>
        )}
        <Input
          id="word"
          label="단어"
          required
          value={values.word}
          onChange={handleChange('word')}
          error={errors.word}
          placeholder="예: abandon"
        />
        <Input
          id="meaning"
          label="뜻"
          required
          value={values.meaning}
          onChange={handleChange('meaning')}
          error={errors.meaning}
          placeholder="예: 버리다, 포기하다"
        />
        <Select
          id="level"
          label="수준"
          required
          value={values.level}
          onChange={handleChange('level')}
          options={LEVELS}
          error={errors.level}
        />
        <Textarea
          id="example"
          label="예문 (선택)"
          value={values.example}
          onChange={handleChange('example')}
          placeholder="예: He abandoned the plan."
        />
        <div className="form-actions">
          {onCancel && (
            <Button variant="secondary" onClick={onCancel} disabled={submitting}>
              취소
            </Button>
          )}
          <Button type="submit" disabled={submitting}>
            {submitting ? '저장 중...' : submitLabel}
          </Button>
        </div>
      </form>

      {/* 입력값이 바뀔 때마다 미리보기 카드가 바로 바뀝니다 (상태 → 렌더링) */}
      <aside className="preview">
        <p className="preview-label">미리보기</p>
        <WordCard word={values} />
      </aside>
    </div>
  );
}
