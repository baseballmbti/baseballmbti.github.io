// 테스트 시작 버튼 가져오기
const startButton = document.getElementById("startButton");

// 버튼이 존재할 때만 클릭 이벤트 등록
if (startButton) {
    startButton.addEventListener("click", function () {

        // 이전 테스트 답변 초기화
        sessionStorage.removeItem("baseballMbtiAnswers");

        // 질문 페이지로 이동
        window.location.href = "quiz.html";

    });
}