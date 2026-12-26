import Detail from "../Detail";
import autoeverImg from "../../image/autoever.png"; // src/image 폴더의 이미지 불러오기

function AutoEver() {
  return (
    <Detail
      title="배리어프리 지하철 실내 내비게이션"
      image={autoeverImg}
      summary="교통약자가 지하철 역 안에서 계단 없는 길을 찾을 수 있게 안내하는 앱으로 현대오토에버 공모전에 참가했습니다."
      meta={[
        [
          "팀",
          "오토드라이브"
        ],
        [
          "역할",
          "팀장 · 백엔드"
        ],
        [
          "분야",
          "모빌리티, 접근성"
        ]
      ]}
      sections={[
        {
          "heading": "한 일",
          "items": [
            "서비스 기획과 지원서 작성",
            "21주 개발 일정 수립",
            "시장 규모 분석과 홍보 계획 수립",
            "발표 자료 구성"
          ]
        }
      ]}
    />
  );
}

export default AutoEver;
