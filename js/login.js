document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const userid = document.getElementById("userid").value;
    const password = document.getElementById("password").value;

    // 실제 로그인 검증 로직은 서버와 연결해야 함
    if (userid && password) {
      alert("로그인 성공! (예시)");
      // 로그인 성공 후 메인 페이지로 이동
      window.location.href = "main.html";
    } else {
      alert("아이디와 비밀번호를 입력해주세요.");
    }
  });
});
