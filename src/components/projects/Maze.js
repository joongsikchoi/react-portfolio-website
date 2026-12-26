import Detail from "../Detail";
import mazeImg from "../../image/maze.png"; // src/image 폴더의 이미지 불러오기

function Maze() {
  return (
    <Detail
      title="미로 탈출"
      image={mazeImg}
      summary="열쇠를 모아 마지막 문을 열고, 무기를 얻어 보스를 물리친 뒤 친구를 구하는 미로 탐험 게임입니다."
      meta={[
        [
          "팀",
          "코딩탈출(4팀), 5명"
        ],
        [
          "주최",
          "코딩하다 김대일 문화재단"
        ],
        [
          "도구",
          "Buildbox"
        ]
      ]}
      sections={[
        {
          "heading": "한 일",
          "items": [
            "게임 기획서 작성",
            "미로 맵 배치와 포탈 이동 구현",
            "탐험가 캐릭터의 방향 이동과 걷기 모션 제작",
            "2026 [코딩; 하다] 해커톤 대회 게임 발표회 준비"
          ]
        }
      ]}
    />
  );
}

export default Maze;
