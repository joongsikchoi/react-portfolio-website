import { Link, useLocation } from "react-router-dom";

// 하위 메뉴 순서대로 이전·다음 항목으로 이동하는 링크
function Pager({ menu }) {
  const { pathname } = useLocation();
  const current = pathname.split("/")[2];
  const index = menu.findIndex((item) => item.to === current);

  if (index === -1) return null;

  const prev = menu[index - 1];
  const next = menu[index + 1];

  return (
    <div className="pager">
      {prev ? (
        <Link to={prev.to} className="pager-prev">
          <span>이전</span>
          <strong>{prev.label}</strong>
        </Link>
      ) : <span />}
      {next ? (
        <Link to={next.to} className="pager-next">
          <span>다음</span>
          <strong>{next.label}</strong>
        </Link>
      ) : <span />}
    </div>
  );
}

export default Pager;
