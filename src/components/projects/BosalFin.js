import Detail from "../Detail";
import bosalfinImg from "../../image/bosalfin.png"; // src/image 폴더의 이미지 불러오기

function BosalFin() {
  return (
    <Detail
      title="보살FIN"
      image={bosalfinImg}
      summary="발달장애인 보호자가 자신이 없을 때에도 가족의 자산이 얼마나 유지될지 미리 볼 수 있게 하는 금융자산 지속가능성 예측 앱입니다."
      meta={[
        [
          "팀",
          "챌린저스"
        ],
        [
          "역할",
          "팀장 · 백엔드"
        ],
        [
          "분야",
          "금융 포용"
        ]
      ]}
      sections={[
        {
          "heading": "한 일",
          "items": [
            "서비스 기획과 일정 관리 총괄",
            "발달장애인 대상 금융사기 예방 기능 기획",
            "사업 제안서와 연구 보고서 작성",
            "29장 발표 자료 제작"
          ]
        }
      ]}
    />
  );
}

export default BosalFin;
