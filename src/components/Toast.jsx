// 화면 아래에 잠깐 떴다 사라지는 알림. type에 따라 색이 달라집니다.
export default function Toast({ message, type = 'success' }) {
  return (
    <div className={`toast toast-${type}`} role="status">
      {message}
    </div>
  );
}
