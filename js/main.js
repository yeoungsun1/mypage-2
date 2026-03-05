document.addEventListener("DOMContentLoaded", () => {
  const headerContent = document.getElementById("headerContent");

  // 로그인 상태 (실제로는 서버/세션에서 가져와야 함)
  let isLoggedIn = true; // 테스트용
  let username = "홍길동"; // 테스트용

  function renderHeader() {
    if (isLoggedIn) {
      headerContent.innerHTML = `
        <span>${username}님 환영합니다</span>
        <button id="logoutBtn">로그아웃</button>
      `;
      document.getElementById("logoutBtn").addEventListener("click", () => {
        isLoggedIn = false; // 상태 변경
        username = "";      // 사용자 정보 초기화
        renderHeader();     // 헤더 다시 렌더링
      });
    } else {
      headerContent.innerHTML = `
        <button onclick="location.href='login.html'">로그인</button>
        <button onclick="location.href='signup.html'">회원가입</button>
      `;
    }
  }

  // 초기 렌더링
  renderHeader();
});
