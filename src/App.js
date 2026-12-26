import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate, useLocation } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About"; // 부모 라우트
import Profile from "./components/Profile";
import Essay from "./components/Essay";
import Projects from "./components/Projects"; // 부모 라우트
import Persona from "./components/projects/Persona";
import HalluCover from "./components/projects/HalluCover";
import BosalFin from "./components/projects/BosalFin";
import Maze from "./components/projects/Maze";
import Contests from "./components/Contests"; // 부모 라우트
import AutoEver from "./components/contests/AutoEver";
import HanaEsg from "./components/contests/HanaEsg";
import DbGaps from "./components/contests/DbGaps";
import Career from "./components/Career"; // 부모 라우트
import Experience from "./components/career/Experience";
import Activity from "./components/career/Activity";
import Awards from "./components/career/Awards";
import Board from "./components/Board";
import MyPage from "./components/MyPage";

import "./App.css";

// 다른 메뉴로 이동하면 화면을 맨 위로 올림 (하위 메뉴 이동은 그대로 둠)
function ScrollToTop() {
  const { pathname } = useLocation();
  const section = pathname.split("/")[1];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section]);

  return null;
}

// 저장해 둔 화면 모드 읽기 (없으면 밝은 화면)
function savedTheme() {
  try {
    return localStorage.getItem("theme") || "light";
  } catch (error) {
    return "light";
  }
}

function App() {
  const [theme, setTheme] = useState(savedTheme);

  // 화면 모드가 바뀌면 <html>에 표시하고 저장
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      // 저장이 막힌 브라우저에서는 이번 접속에만 적용
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        {/* 상단 네비게이션 바 */}
        <header className="header">
          <NavLink to="/" className="wordmark">최중식</NavLink>
          <nav className="menu">
            <NavLink to="/about" className="item">소개</NavLink>
            <NavLink to="/projects" className="item">프로젝트</NavLink>
            <NavLink to="/contests" className="item">공모전</NavLink>
            <NavLink to="/career" className="item">경력</NavLink>
            <NavLink to="/board" className="item">방명록</NavLink>
            <NavLink to="/mypage" className="item">마이페이지</NavLink>
          </nav>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "어두운 화면" : "밝은 화면"}
          </button>
        </header>

        {/* 라우팅 영역 */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* 중첩 라우팅: 부모(공통 화면) 안에서 자식만 바뀜 */}
            <Route path="/about" element={<About />}>
              <Route index element={<Navigate to="profile" replace />} />
              <Route path="profile" element={<Profile />} />
              <Route path="essay" element={<Essay />} />
            </Route>

            <Route path="/projects" element={<Projects />}>
              <Route index element={<Navigate to="persona" replace />} />
              <Route path="persona" element={<Persona />} />
              <Route path="hallucover" element={<HalluCover />} />
              <Route path="bosalfin" element={<BosalFin />} />
              <Route path="maze" element={<Maze />} />
            </Route>

            <Route path="/contests" element={<Contests />}>
              <Route index element={<Navigate to="hana" replace />} />
              <Route path="autoever" element={<AutoEver />} />
              <Route path="hana" element={<HanaEsg />} />
              <Route path="dbgaps" element={<DbGaps />} />
            </Route>

            <Route path="/career" element={<Career />}>
              <Route index element={<Navigate to="experience" replace />} />
              <Route path="experience" element={<Experience />} />
              <Route path="activity" element={<Activity />} />
              <Route path="awards" element={<Awards />} />
            </Route>

            {/* 게시판(JSON Server) */}
            <Route path="/board" element={<Board />} />

            {/* 로그인해야 볼 수 있는 페이지 */}
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/login" element={<Navigate to="/mypage" />} />

            {/* 없는 주소는 홈으로 */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="footer">
          <span>© 2026 최중식</span>
          <a href="mailto:chlwndtlr102@gachon.ac.kr">chlwndtlr102@gachon.ac.kr</a>
        </footer>
      </Router>
    </div>
  );
}

export default App;
