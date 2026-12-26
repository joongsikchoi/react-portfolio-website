import { useState } from "react";

// 표준정규분포 난수 (Box-Muller 변환)
function gaussian() {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// 랜덤 워크 count개를 steps걸음씩 생성
function simulate(count, steps) {
  const walks = [];
  for (let i = 0; i < count; i++) {
    const walk = [0];
    for (let s = 1; s <= steps; s++) {
      walk.push(walk[s - 1] + gaussian());
    }
    walks.push(walk);
  }
  return walks;
}

const COUNT = 48;
const STEPS = 140;
const W = 1120;
const H = 300;

function RandomWalk() {
  const [walks, setWalks] = useState(() => simulate(COUNT, STEPS));
  const [round, setRound] = useState(1);

  const rerun = () => {
    setWalks(simulate(COUNT, STEPS));
    setRound(round + 1);
  };

  // 화면 크기에 맞게 좌표 변환
  const limit = Math.max(...walks.map((w) => Math.max(...w.map(Math.abs))));
  const x = (i) => (i / STEPS) * W;
  const y = (v) => H / 2 - (v / limit) * (H / 2 - 8);

  const up = walks.filter((w) => w[STEPS] >= 0).length;
  const down = COUNT - up;

  return (
    <figure className="sim">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
        aria-label={`랜덤 워크 ${COUNT}개 시뮬레이션. 상승 마감 ${up}개, 하락 마감 ${down}개`}>
        <line className="sim-zero" x1="0" y1={H / 2} x2={W} y2={H / 2} />
        {walks.map((walk, i) => (
          <polyline
            key={`${round}-${i}`}
            className={walk[STEPS] >= 0 ? "walk up" : "walk down"}
            points={walk.map((v, s) => `${x(s).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
            pathLength="1"
            style={{ animationDelay: `${i * 12}ms` }}
          />
        ))}
      </svg>

      <figcaption>
        <p>
          방금 이 화면에서 랜덤 워크 {COUNT}개를 그렸습니다.{" "}
          <strong className="up-text">상승 마감 {up}개</strong>,{" "}
          <strong className="down-text">하락 마감 {down}개</strong>. 다시 그리면 결과가 달라집니다.
        </p>
        <button className="btn btn-small" onClick={rerun}>다시 그리기</button>
      </figcaption>
    </figure>
  );
}

export default RandomWalk;
