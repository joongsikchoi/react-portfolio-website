import Detail from "../Detail";
import hallucoverImg from "../../image/hallucover.png"; // src/image 폴더의 이미지 불러오기

function HalluCover() {
  return (
    <Detail
      title="HalluCover"
      image={hallucoverImg}
      summary="AI가 틀린 답을 내서 생긴 손해를 보험료로 환산하는, AI 전문인 배상책임보험 보험료 산출 프로젝트입니다."
      meta={[
        [
          "함께한 곳",
          "삼성화재, POSTECH, 서울대"
        ],
        [
          "분야",
          "보험, AI 리스크"
        ],
        [
          "도구",
          "Python, PyQt6"
        ]
      ]}
      sections={[
        {
          "heading": "한 일",
          "items": [
            "AI 환각 리스크를 보험료로 환산하는 산출 로직을 Python으로 구현",
            "기획팀이 직접 값을 바꿔 볼 수 있는 PyQt6 GUI와 시뮬레이터 제작",
            "산출 과정을 설명하는 플로우차트 작성",
            "AI 환각 관련 법적 분쟁 사례 분석 대시보드 구축",
            "ESG 설문 데이터 시각화"
          ]
        }
      ]}
    />
  );
}

export default HalluCover;
