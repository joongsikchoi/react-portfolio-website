import Detail from "../Detail";

function Awards() {
  return (
    <Detail
      title="수상·자격증"
      sections={[
        {
          heading: "교내 수상",
          items: [
            "P-프로젝트 우수상 (Alpha Academy, 2026.12)",
            "전공융합경진대회 장려상",
            "D.I.Y 봉사활동 기획/실천 장려상",
          ],
        },
        {
          heading: "자격증",
          items: [
            "SQLD (SQL 개발자) 취득",
            "SQLP (SQL 전문가) 준비 중",
          ],
        },
      ]}
    />
  );
}

export default Awards;
