import { Outlet, NavLink } from "react-router-dom";
import Pager from "./Pager";

// 하위 메뉴 (자식 라우트 경로와 이름)
const menu = [
  { to: "persona", label: "Alpha Academy" },
  { to: "hallucover", label: "HalluCover" },
  { to: "bosalfin", label: "보살FIN" },
  { to: "maze", label: "미로 탈출" },
];

function Projects() {
  return (
    <div className="page">
      <div className="page-head">
        <h2>프로젝트</h2>
        <p>직접 기획하고 만든 프로젝트입니다.</p>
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

export default Projects;
