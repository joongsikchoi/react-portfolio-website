import { Outlet, NavLink } from "react-router-dom";
import Pager from "./Pager";

// 하위 메뉴 (자식 라우트 경로와 이름)
const menu = [
  { to: "experience", label: "경력·연구" },
  { to: "activity", label: "대외활동·봉사" },
  { to: "awards", label: "수상·자격증" },
];

function Career() {
  return (
    <div className="page">
      <div className="page-head">
        <h2>경력</h2>
        <p>인턴과 연구, 대외활동, 수상 내역입니다.</p>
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

export default Career;
