import { Link } from "react-router-dom";
import holdings from "../data/holdings";
import tools from "../data/tools";
import RandomWalk from "./RandomWalk";

function Home() {
  // 분야별 개수 세기 → 비중 막대
  const sectors = ["금융", "모빌리티", "게임"];
  const counts = sectors.map((s) => ({
    name: s,
    count: holdings.filter((h) => h.sector === s).length,
  }));

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>
            통계로 검증하고,
            <br />
            코드로 만듭니다.
          </h1>
          <p className="hero-lead">
            가천대학교에서 컴퓨터공학과 응용통계학을 함께 공부하는 최중식입니다. 금융 데이터와 AI
            리스크를 다루는 프로젝트를 해 왔고, 팀에서는 팀장이나 PM을 맡았습니다.
          </p>
          <div className="hero-actions">
            <Link to="/about/essay" className="btn btn-primary">자기소개서 읽기</Link>
            <Link to="/projects" className="btn">프로젝트 보기</Link>
          </div>
        </div>

        <dl className="summary">
          <div><dt>학교</dt><dd>가천대학교 3학년</dd></div>
          <div><dt>전공</dt><dd>컴퓨터공학, 응용통계학</dd></div>
          <div><dt>경력</dt><dd>길 의료재단 연구소</dd></div>
          <div><dt>자격증</dt><dd>SQLD 보유, SQLP 준비 중</dd></div>
          <div><dt>도구</dt><dd>Python, SQL, R, React</dd></div>
          <div><dt>관심 분야</dt><dd>금융 데이터, AI 리스크, 핀테크 기획</dd></div>
        </dl>
      </section>

      <RandomWalk />

      <section className="holdings">
        <div className="section-head">
          <h2>포트폴리오 구성</h2>
          <p>투자 포트폴리오를 보듯, 지금까지 참여한 일 {holdings.length}건을 분야별 비중으로 정리했습니다.</p>
        </div>

        <div className="allocation" role="img" aria-label="분야별 비중">
          {counts.map((c) => (
            <div key={c.name} className={`seg seg-${c.name}`} style={{ flexGrow: c.count }}>
              <span>{c.name}</span>
              <strong>{c.count}건</strong>
            </div>
          ))}
        </div>

        <div className="table-wrap">
          <table className="holdings-table">
            <thead>
              <tr>
                <th>이름</th>
                <th>구분</th>
                <th>분야</th>
                <th>역할</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((h) => (
                <tr key={h.name}>
                  <td><Link to={h.to}>{h.name}</Link></td>
                  <td>{h.kind}</td>
                  <td>{h.field}</td>
                  <td>{h.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="tools">
        <div className="section-head">
          <h2>쓰는 도구</h2>
          <p>이름만 나열하지 않고, 실제로 어디에 썼는지 적었습니다.</p>
        </div>

        <div className="tool-grid">
          {tools.map((tool) => (
            <div key={tool.name} className="tool">
              <h3>{tool.name}</h3>
              <p>{tool.use}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <h2>같이 일할 사람을 찾고 계신가요?</h2>
        <p>금융 데이터, AI 리스크, 핀테크 서비스 기획 쪽 인턴과 협업 제안을 기다립니다.</p>
        <div className="hero-actions">
          <a href="mailto:chlwndtlr102@gachon.ac.kr" className="btn btn-primary">메일 보내기</a>
          <Link to="/board" className="btn btn-invert">방명록에 글 남기기</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
