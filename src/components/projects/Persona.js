import Detail from "../Detail";
import personaImg from "../../image/persona.png"; // src/image 폴더의 이미지 불러오기

function Persona() {
  return (
    <Detail
      title="Alpha Academy"
      image={personaImg}
      summary="유명 투자자 6인의 AI 페르소나를 통해 나만의 투자 기준을 배우는 주식 교육 웹 서비스입니다. P-프로젝트에서 우수상을 받았습니다."
      meta={[
        [
          "팀",
          "알파 팀, 5명"
        ],
        [
          "역할",
          "팀장 · 백엔드"
        ],
        [
          "기간",
          "2026.09 – 2026.12"
        ],
        [
          "분야",
          "AI, 투자"
        ]
      ]}
      sections={[
        {
          "heading": "맡은 일",
          "items": [
            "FastAPI 백엔드와 데이터베이스 개발",
            "국내 주식 데이터 수집·전처리와 퀀트 모델 학습",
            "LLM 해설 자동 생성 배치 개발과 웹 연동",
            "AWS·Docker 배포와 운영 자동화"
          ]
        },
        {
          "heading": "규모",
          "items": [
            "팀 전체 API 94개, 테이블 30개",
            "자동 테스트 71개 통과",
            "보통주 3,068개 종목 데이터"
          ]
        }
      ]}
    />
  );
}

export default Persona;
