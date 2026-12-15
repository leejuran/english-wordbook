// 로딩 중 화면. 모든 페이지가 이 컴포넌트 하나를 같이 씁니다.
export default function Loading({ message = '불러오는 중입니다...' }) {
  return (
    <div className="state state-loading" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
