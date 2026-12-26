function Profile() {
  return (
    <article className="detail">
      <h3>최중식</h3>
      <p className="detail-summary">데이터와 AI로 더 안전하고 포용적인 금융 서비스를 만들고 싶은 개발자입니다.</p>

      <table className="profile">
        <tbody>
          <tr><th>학교</th><td>가천대학교 3학년</td></tr>
          <tr><th>전공</th><td>컴퓨터공학, 응용통계학 복수전공</td></tr>
          <tr><th>관심 분야</th><td>금융 데이터 엔지니어링, AI 리스크 분석, 핀테크 서비스 기획</td></tr>
          <tr><th>기술</th><td>Python, FastAPI, SQL, React, R(ggplot2), PyQt6</td></tr>
          <tr><th>경력</th><td>길 의료재단 연구소 동계 현장실습, 길 의료재단 연구소 보조연구원</td></tr>
          <tr><th>수상</th><td>P-프로젝트 우수상, 전공융합경진대회 장려상, D.I.Y 봉사활동 기획/실천 장려상</td></tr>
          <tr><th>자격증</th><td>SQLD 보유, SQLP 준비 중</td></tr>
          <tr><th>이메일</th><td><a href="mailto:chlwndtlr102@gachon.ac.kr">chlwndtlr102@gachon.ac.kr</a></td></tr>
        </tbody>
      </table>
    </article>
  );
}

export default Profile;
