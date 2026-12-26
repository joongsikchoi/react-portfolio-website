import { useState, useEffect } from "react";

function Board() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [name, setName] = useState("");
  const [keyword, setKeyword] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const url = "http://localhost:3001/posts";

  // 1. 게시글 조회 (GET)
  const getPosts = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("서버 응답 실패");
      }
      const data = await response.json();
      setPosts(data);
      setError("");
    } catch (error) {
      setError("JSON Server에 연결할 수 없습니다. 터미널에서 npx json-server --watch db.json --port 3001 을 실행한 뒤 목록 조회를 눌러 주세요.");
    }
  };

  // 처음 화면이 열릴 때 한 번 조회
  useEffect(() => {
    getPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. 게시글 등록 (POST)
  const createPost = async () => {
    if (title.trim() === "" || content.trim() === "") {
      alert("제목과 내용을 모두 입력하세요.");
      return;
    }

    // 작성자를 비우면 "익명", 날짜는 오늘 날짜로 저장
    const writer = name.trim() === "" ? "익명" : name.trim();
    const date = new Date().toLocaleDateString("ko-KR");

    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, name: writer, date }),
    });

    setTitle("");
    setContent("");
    setName("");
    getPosts();
  };

  // 3. 게시글 수정 (PATCH)
  const updatePost = async () => {
    await fetch(`${url}/${editId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setTitle("");
    setContent("");
    setEditId(null);
    getPosts();
  };

  // 수정할 게시글 선택
  const selectPost = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setContent(post.content);
  };

  // 수정 취소
  const cancelEdit = () => {
    setEditId(null);
    setTitle("");
    setContent("");
  };

  // 검색어가 제목이나 내용에 들어 있는 글만 보여 주기
  const shownPosts = posts.filter(
    (post) => post.title.includes(keyword) || post.content.includes(keyword)
  );

  // 4. 게시글 삭제 (DELETE)
  const deletePost = async (id) => {
    await fetch(`${url}/${id}`, {
      method: "DELETE",
    });
    getPosts();
  };

  return (
    <div className="page board">
      <div className="page-head">
        <h2>방명록</h2>
        <p>포트폴리오를 보고 든 생각이나 피드백을 남겨 주세요.</p>
      </div>

      <div className="board-body">
        <div className="board-form">
          <h3>{editId === null ? "글 쓰기" : "글 수정"}</h3>

          {editId === null && (
            <>
              <label htmlFor="post-name">이름</label>
              <input
                id="post-name"
                placeholder="비워 두면 익명으로 올라갑니다"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </>
          )}

          <label htmlFor="post-title">제목</label>
          <input
            id="post-title"
            placeholder="제목을 입력하세요"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label htmlFor="post-content">내용</label>
          <textarea
            id="post-content"
            placeholder="내용을 입력하세요"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="board-actions">
            <button className="btn btn-primary" onClick={editId === null ? createPost : updatePost}>
              {editId === null ? "글 등록" : "글 수정 완료"}
            </button>
            {editId !== null && (
              <button className="btn" onClick={cancelEdit}>수정 취소</button>
            )}
            <button className="btn" onClick={getPosts}>목록 조회</button>
          </div>
        </div>

        <div className="board-list">
          <h3>게시글 목록 ({posts.length})</h3>

          {error && <p className="board-error">{error}</p>}

          <label htmlFor="post-search" className="search-label">글 찾기</label>
          <input
            id="post-search"
            type="search"
            placeholder="제목이나 내용으로 찾기"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          {!error && posts.length === 0 && (
            <p className="board-empty">아직 글이 없습니다. 첫 글을 남겨 보세요.</p>
          )}

          {!error && posts.length > 0 && shownPosts.length === 0 && (
            <p className="board-empty">"{keyword}"이(가) 들어간 글이 없습니다.</p>
          )}

          {shownPosts.map((post) => (
            <div key={post.id} className={`post ${editId === post.id ? "editing" : ""}`}>
              <div className="post-text">
                <h4>{post.title}</h4>
                <p>{post.content}</p>
                <span className="post-meta">
                  {post.name || "익명"}
                  {post.date && `, ${post.date}`}
                </span>
              </div>
              <div className="post-actions">
                <button onClick={() => selectPost(post)}>수정</button>
                <button onClick={() => deletePost(post.id)}>삭제</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Board;
