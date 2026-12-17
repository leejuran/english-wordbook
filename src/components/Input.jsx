// 재사용 입력칸. label과 error를 받아서 함께 보여 줍니다.
// value/onChange를 부모에게서 받는 controlled input입니다.
export default function Input({ id, label, value, onChange, error, placeholder, required, type = 'text' }) {
  return (
    <div className="field">
      {label && (
        <label htmlFor={id}>
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? 'has-error' : ''}
        aria-invalid={Boolean(error)}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
