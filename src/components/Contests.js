import { Outlet, NavLink } from "react-router-dom";
import Pager from "./Pager";

// 하위 메뉴 (자식 라우트 경로와 이름)
const menu = [
  { to: "hana", label: "하나은행 공모전" },
  { to: "autoever", label: "현대오토에버" },
  { to: "dbgaps", label: "DB GAPS 투자대회" },
];

function Contests() {
  return (
    <div className="page">
      <div className="page-head">
        <h2>공모전</h2>
        <p>팀으로 참가한 공모전과 대회입니다.</p>
      </div>

      <div className="page-body">
        {/* 하위 메뉴 */}
        <nav className="submenu">
          {menu.map((item) => (
            <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
          ))}
        </nav>

        {/* 하위 라우트 표시 영역 */}
        <div className="outlet">
          <Outlet />
          <Pager menu={menu} />
        </div>
      </div>
    </div>
  );
}

export default Contests;
