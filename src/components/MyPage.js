import { useState } from "react";
import { Link } from "react-router-dom";
import Login from "./Login";

function MyPage() {
  const [id, setId] = useState("");
  const [pwd, setPwd] = useState("");

  const handleIdChange = (e) => setId(e.target.value);
  const handlePwdChange = (e) => setPwd(e.target.value);
  const isAuthenticated = id === "jsik" && pwd === "1111";

  const logout = () => {
    setId("");
    setPwd("");
  };

  // 로그인되지 않았을 때
  if (!isAuthenticated) {
    return (
      <Login id={id} pwd={pwd} changeId={handleIdChange} changePwd={handlePwdChange} />
    );
  }

  // 로그인 성공 시
  return (
    <div className="page mypage">
      <div className="page-head">
        <h2>최중식의 My Page</h2>
        <p>로그인해야 볼 수 있는 개인 자료입니다.</p>
      </div>

      <article className="detail">
        <section>
          <h4>요즘 하고 있는 일</h4>
          <ul>
            <li>길 의료재단 연구소 의료 데이터 검수·라벨링</li>
            <li>SQLP 시험 준비</li>
            <li>COPD 논문 투고 준비</li>
          </ul>
        </section>

        <section>
          <h4>관리</h4>
          <ul>
            <li><Link to="/board">방명록 글 확인하기</Link></li>
          </ul>
        </section>

        <button className="btn" onClick={logout}>로그아웃</button>
      </article>
    </div>
  );
}

export default MyPage;
