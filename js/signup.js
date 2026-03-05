document.addEventListener("DOMContentLoaded", () => {
  // 비밀번호 토글 기능
  document.querySelectorAll(".toggle-password").forEach(icon => {
    icon.addEventListener("click", () => {
      const targetId = icon.getAttribute("data-target");
      const input = document.getElementById(targetId);
      input.type = input.type === "password" ? "text" : "password";
    });
  });

  // 전체 동의 체크박스
  const agreeAll = document.getElementById("agreeAll");
  const agreeBoxes = document.querySelectorAll(".agree");

  agreeAll.addEventListener("change", () => {
    agreeBoxes.forEach(box => box.checked = agreeAll.checked);
  });

  agreeBoxes.forEach(box => {
    box.addEventListener("change", () => {
      agreeAll.checked = [...agreeBoxes].every(b => b.checked);
    });
  });
});
