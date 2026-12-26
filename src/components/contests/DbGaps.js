import Detail from "../Detail";
import dbgapsImg from "../../image/dbgaps.png"; // src/image 폴더의 이미지 불러오기

function DbGaps() {
  return (
    <Detail
      title="DB GAPS 투자대회"
      image={dbgapsImg}
      summary="ETF로 포트폴리오를 구성하고 운용 결과를 보고서로 내는 투자대회입니다."
      meta={[
        [
          "팀",
          "알파팀"
        ],
        [
          "분야",
          "ETF 투자"
        ],
        [
          "주제",
          "AI 전력 인프라"
        ]
      ]}
      sections={[
        {
          "heading": "한 일",
          "items": [
            "AI 전력 인프라, 반도체, 원자력, 원자재를 중심으로 투자 논리 수립",
            "NuScale Power, Fluence Energy의 기업 구조와 소송 리스크 조사",
            "채권 ETF와 국내 ETF를 활용한 포트폴리오 구성 검토",
            "보고서의 수익률을 실제 계좌 데이터와 대조해 오류 수정"
          ]
        }
      ]}
    />
  );
}

export default DbGaps;
