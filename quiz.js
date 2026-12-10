// ========================================
// BASEBALL MBTI - 질문 및 점수 설정
// ========================================

const STORAGE_KEY = "baseballMbtiAnswers";


// 질문 데이터
// yes: 예를 선택했을 때 획득하는 점수
// no: 아니요를 선택했을 때 획득하는 점수
// 명시되지 않은 포지션은 0점

const questions = [

    {
        text: "또래와 비교했을 때 힘이 강한 편인가요?",

        yes: {
            first: 2,
            third: 2,
            left: 2,
            right: 2
        },

        no: {
            shortstop: 1,
            second: 3,
            center: 2
        }
    },

    {
        text: "왼손잡이인가요?",

        yes: {
            first: 2,
            pitcher: 2
        },

        no: {}
    },

    {
        text: "어깨가 강한가요?",

        yes: {
            center: 2,
            shortstop: 2,
            pitcher: 2,
            third: 2,
            left: 2,
            right: 2
        },

        no: {
            first: 1
        }
    },

    {
        text: "발이 빠른가요?",

        yes: {
            center: 3,
            shortstop: 2,
            second: 3
        },

        no: {
            first: 2,
            third: 3,
            left: 2,
            right: 2
        }
    },

    {
        text: "순발력이 좋은가요?",

        yes: {
            shortstop: 2,
            second: 3,
            third: 1,
            first: 1
        },

        no: {}
    },

    {
        text: "야구 전략을 이해하고 관심이 있나요?",

        yes: {
            catcher: 4,
            pitcher: 3,
            shortstop: 2,
            center: 2,
            second: 1
        },

        no: {}
    },

    {
        text: "몸이 유연한가요?",

        yes: {
            shortstop: 3,
            first: 2,
            second: 2
        },

        no: {
            third: 4,
            left: 3,
            right: 3,
            center: 2
        }
    },

    {
        text: "중요한 순간에 부담감이 있어도 침착하게 자신의 역할을 수행하는 편인가요?",

        yes: {
            pitcher: 3,
            catcher: 3,
            shortstop: 1,
            third: 1
        },

        no: {
            left: 1,
            right: 1,
            second: 1
        }
    },

    {
        text: "높은 곳으로 날아가는 공의 낙하지점을 잘 파악할 자신이 있나요?",

        yes: {
            center: 3,
            left: 3,
            right: 3
        },

        no: {
            first: 1,
            third: 2
        }
    },

    {
        text: "팀원들과 적극적으로 소통하고 상황을 알려주는 편인가요?",

        yes: {
            catcher: 4,
            shortstop: 1,
            pitcher: 1
        },

        no: {
            first: 1,
            left: 2,
            right: 1
        }
    },

    {
        text: "한 가지 일에 오랫동안 집중하는 편인가요?",

        yes: {
            catcher: 3,
            pitcher: 2,
            first: 2
        },

        no: {
            center: 1,
            second: 1
        }
    },

    {
        text: "어려운 공이 오더라도 몸을 아끼지 않고 과감하게 잡으려는 편인가요?",

        yes: {
            third: 2,
            shortstop: 2,
            second: 2,
            center: 1
        },

        no: {
            first: 1,
            right: 1
        }
    },

    {
        text: "위급한 상황에서도 당황하지 않고 침착하게 행동하는 편인가요?",

        yes: {
            pitcher: 3,
            catcher: 2,
            first: 1
        },

        no: {
            left: 2,
            right: 1,
            third: 1
        }
    }

];


// ========================================
// HTML 요소 가져오기
// ========================================

const questionList = document.getElementById("questionList");

const answeredCount = document.getElementById("answeredCount");

const progressBar = document.getElementById("progressBar");

const progressTrack = document.getElementById("progressTrack");

const progressMessage = document.getElementById("progressMessage");

const resultButton = document.getElementById("resultButton");

const quizForm = document.getElementById("quizForm");


// ========================================
// 답변 데이터
// ========================================

// null: 아직 답변하지 않음
// yes: 예
// no: 아니요

let answers = loadSavedAnswers();


// 저장된 답변 불러오기
function loadSavedAnswers() {

    try {

        const savedAnswers = sessionStorage.getItem(STORAGE_KEY);

        if (!savedAnswers) {
            return Array(questions.length).fill(null);
        }

        const parsedAnswers = JSON.parse(savedAnswers);

        if (
            !Array.isArray(parsedAnswers) ||
            parsedAnswers.length !== questions.length
        ) {
            return Array(questions.length).fill(null);
        }

        return parsedAnswers.map(function (answer) {

            if (answer === "yes" || answer === "no") {
                return answer;
            }

            return null;

        });

    } catch (error) {

        console.error("답변을 불러오지 못했습니다.", error);

        return Array(questions.length).fill(null);

    }

}


// 답변 저장하기
function saveAnswers() {

    try {

        sessionStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(answers)
        );

    } catch (error) {

        console.error("답변을 저장하지 못했습니다.", error);

    }

}


// ========================================
// 질문 HTML 생성
// ========================================

function renderQuestions() {

    questions.forEach(function (question, index) {

        const questionCard = document.createElement("article");

        questionCard.className = "question-card";

        questionCard.dataset.questionIndex = index;


        // 질문 제목
        const questionNumber = String(index + 1).padStart(2, "0");


        // 현재 선택된 답변
        const selectedAnswer = answers[index];


        questionCard.innerHTML = `

            <p class="question-number">
                QUESTION ${questionNumber}
            </p>

            <h2
                class="question-title"
                id="question-title-${index}"
            >
                ${question.text}
            </h2>

            <div
                class="answer-options"
                role="group"
                aria-labelledby="question-title-${index}"
            >

                <button
                    type="button"
                    class="answer-button"
                    data-answer="yes"
                    aria-pressed="${selectedAnswer === "yes"}"
                >

                    <span class="answer-label">YES</span>

                    <span class="answer-korean">예</span>

                </button>


                <button
                    type="button"
                    class="answer-button"
                    data-answer="no"
                    aria-pressed="${selectedAnswer === "no"}"
                >

                    <span class="answer-label">NO</span>

                    <span class="answer-korean">아니요</span>

                </button>

            </div>

            <p class="answer-state" aria-live="polite">
                ${selectedAnswer ? "답변이 선택되었습니다." : "답변을 선택해 주세요."}
            </p>

        `;


        if (selectedAnswer !== null) {
            questionCard.classList.add("is-answered");
        }


        questionList.appendChild(questionCard);

    });

}


// ========================================
// 답변 선택 이벤트
// ========================================

questionList.addEventListener("click", function (event) {

    const button = event.target.closest(".answer-button");

    if (!button) {
        return;
    }


    const questionCard = button.closest(".question-card");

    const questionIndex = Number(questionCard.dataset.questionIndex);

    const selectedAnswer = button.dataset.answer;


    // 답변 저장
    answers[questionIndex] = selectedAnswer;

    saveAnswers();


    // 선택 상태 변경
    const buttons = questionCard.querySelectorAll(".answer-button");

    buttons.forEach(function (answerButton) {

        const isSelected = answerButton === button;

        answerButton.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });


    // 답변 완료 표시
    questionCard.classList.add("is-answered");
    questionCard.classList.remove("is-unanswered");

    questionCard.querySelector(".answer-state").textContent =
        "답변이 선택되었습니다.";


    // 진행률 갱신
    updateProgress();

});


// ========================================
// 진행률 표시
// ========================================

function updateProgress() {

    const completed = answers.filter(function (answer) {

        return answer !== null;

    }).length;


    const total = questions.length;

    const percentage = (completed / total) * 100;


    // 숫자 표시
    answeredCount.textContent = `${completed} / ${total}`;


    // 진행률 바
    progressBar.style.width = `${percentage}%`;


    // 접근성 속성
    progressTrack.setAttribute(
        "aria-valuenow",
        completed
    );


    // 안내 문구
    if (completed === total) {

        progressMessage.textContent =
            "모든 질문에 답변했어요. 결과를 확인해 보세요!";

    } else {

        progressMessage.textContent =
            `${total - completed}개의 질문이 남았어요.`;

    }


    // 모든 질문에 답변했을 때만 버튼 활성화
    resultButton.disabled = completed !== total;

}


// ========================================
// 결과 페이지 이동
// ========================================

quizForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // 미응답 질문 확인
    const missingIndex = answers.findIndex(function (answer) {

        return answer === null;

    });


    if (missingIndex !== -1) {

        const missingQuestion = questionList.querySelector(
            `[data-question-index="${missingIndex}"]`
        );

        missingQuestion.classList.add("is-unanswered");

        missingQuestion.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;

    }


    // 최종 답변 저장
    saveAnswers();


    // 결과 페이지로 이동
    window.location.href = "result.html";

});


// ========================================
// 페이지 시작
// ========================================

renderQuestions();

updateProgress();