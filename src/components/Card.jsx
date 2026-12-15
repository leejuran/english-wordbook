// 내용을 감싸는 상자. title이 있으면 제목을 함께 보여 줍니다.
export default function Card({ title, children }) {
  return (
    <section className="card">
      {title && <h2 className="card-title">{title}</h2>}
      {children}
    </section>
  );
}
