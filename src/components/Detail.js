// 프로젝트·공모전·경력 상세 화면에서 함께 쓰는 컴포넌트 (Props로 내용 전달)
function Detail({ title, summary, image, meta, sections }) {
  return (
    <article className="detail">
      <h3>{title}</h3>
      {summary && <p className="detail-summary">{summary}</p>}

      {/* 대표 이미지: src/image에서 import한 파일을 Props로 받음 */}
      {image && <img className="detail-cover" src={image} alt={`${title} 대표 이미지`} />}

      {meta && (
        <dl className="meta">
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {sections.map((section) => (
        <section key={section.heading}>
          <h4>{section.heading}</h4>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}

export default Detail;
