import { Outlet, NavLink } from "react-router-dom";
import Pager from "./Pager";

// 하위 메뉴 (자식 라우트 경로와 이름)
const menu = [
  { to: "profile", label: "프로필" },
  { to: "essay", label: "자기소개서" },
];

function About() {
  return (
    <div className="page">
      <div className="page-head">
        <h2>소개</h2>
        <p>어떤 사람인지, 무엇을 하고 싶은지 적었습니다.</p>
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

export default About;
