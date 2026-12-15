// 데이터가 없을 때 화면. children으로 버튼 등을 함께 넣을 수 있습니다.
export default function EmptyState({ message = '표시할 데이터가 없습니다.', children }) {
  return (
    <div className="state state-empty">
      <p className="state-title">📭 {message}</p>
      {children}
    </div>
  );
}
