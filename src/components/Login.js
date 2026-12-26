function Login({ id, pwd, changeId, changePwd }) {
  return (
    <div className="login">
      <h2>로그인</h2>
      <p className="login-lead">마이페이지는 로그인해야 볼 수 있습니다.</p>

      <div className="field">
        <label htmlFor="login-id">아이디</label>
        <input
          id="login-id"
          type="text"
          value={id}
          onChange={changeId}
          placeholder="아이디를 입력하세요"
        />
      </div>

      <div className="field">
        <label htmlFor="login-pwd">비밀번호</label>
        <input
          id="login-pwd"
          type="password"
          value={pwd}
          onChange={changePwd}
          placeholder="비밀번호를 입력하세요"
        />
      </div>

      <p className="hint">아이디 jsik, 비밀번호 1111을 입력하면 로그인됩니다.</p>
    </div>
  );
}

export default Login;
