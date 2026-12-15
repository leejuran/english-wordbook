// 여러 줄 입력칸. Input과 같은 방식으로 label/error를 보여 줍니다.
export default function Textarea({ id, label, value, onChange, error, placeholder, rows = 3 }) {
  return (
    <div className="field">
      {label && <label htmlFor={id}>{label}</label>}
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className={error ? 'has-error' : ''}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
