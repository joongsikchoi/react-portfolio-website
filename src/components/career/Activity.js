import Detail from "../Detail";

function Activity() {
  return (
    <Detail
      title="대외활동·봉사"
      sections={[
        {
          heading: "대외활동",
          items: [
            "2022 청년이 그린다, 민선 8기 정책 제안",
            "ICT Award Korea 서포터즈",
            "타임폴리오 투자대회 참여",
            "코딩하다 김대일 문화재단 해커톤에서 팀으로 게임 '미로 탈출'을 만들었습니다.",
            "투자 동아리 활동",
          ],
        },
        {
          heading: "봉사",
          items: [
            "인도네시아 해외 IT 교육봉사 (2025.07 – 2025.08): 대학에서 AI, Python, Word, Excel, PowerPoint 5과목을 가르쳤습니다.",
            "D.I.Y 봉사활동 기획·실천",
          ],
        },
      ]}
    />
  );
}

export default Activity;
