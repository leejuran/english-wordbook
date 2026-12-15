// 재사용 버튼. variant로 색이, disabled로 클릭 가능 여부가 달라집니다.
export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'danger'
  type = 'button',
  disabled = false,
  onClick,
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
