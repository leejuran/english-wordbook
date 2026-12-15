// 고르기 칸. options 배열([{ value, label }])을 받아 선택지를 만듭니다.
export default function Select({ id, label, value, onChange, options, error, required }) {
  return (
    <div className="field">
      {label && (
        <label htmlFor={id}>
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      <select id={id} value={value} onChange={onChange} className={error ? 'has-error' : ''}>
        <option value="">선택하세요</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
