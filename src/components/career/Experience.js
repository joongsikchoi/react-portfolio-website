import Detail from "../Detail";

function Experience() {
  return (
    <Detail
      title="경력·연구"
      sections={[
        {
          heading: "인턴·연구원",
          items: [
            "길 의료재단 연구소 동계 현장실습 (2026.12 – 현재): 의료 데이터 검수 및 라벨링",
            "길 의료재단 연구소 보조연구원 (2024.10 – 2024.12): 의료데이터 수집·가공·정제",
          ],
        },
        {
          heading: "교육",
          items: [
            "펄어비스 게임 교육 강사 (2026.09 – 2026.11): 매주 토요일 초등학생에게 게임 제작을 가르쳤습니다.",
          ],
        },
        {
          heading: "연구",
          items: [
            "공개 폐조직 유전자 발현 데이터(GSE47460)로 COPD 폐확산능(DLCO) 연구 논문을 제1저자로 쓰고 있습니다. (투고 준비 중)",
            "텔로미어 길이와 치매 바이오마커의 연관성 연구에 참여하고 있습니다. (투고 준비 중)",
          ],
        },
      ]}
    />
  );
}

export default Experience;
