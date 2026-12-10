// ========================================
// BASEBALL MBTI - 결과 계산
// ========================================

const STORAGE_KEY = "baseballMbtiAnswers";


// ========================================
// 포지션 정보
// ========================================

const positions = [

    {
        id: "pitcher",
        name: "투수",
        english: "PITCHER",
        maxScore: 16,

        description:
            "경기 흐름을 읽고 한 타자씩 승부하는 역할입니다. 집중력과 침착함, 자기 페이스를 유지하는 성향이 잘 어울려요."
    },

    {
        id: "catcher",
        name: "포수",
        english: "CATCHER",
        maxScore: 16,

        description:
            "투수와 야수진을 연결하고 수비를 조율하는 역할입니다. 소통과 상황 판단을 중시하는 성향이 잘 어울려요."
    },

    {
        id: "first",
        name: "1루수",
        english: "FIRST BASE",
        maxScore: 16,

        description:
            "내야 송구를 안정적으로 받아내고 1루를 지키는 역할입니다. 안정감과 집중력이 강점인 성향에 잘 맞아요."
    },

    {
        id: "second",
        name: "2루수",
        english: "SECOND BASE",
        maxScore: 16,

        description:
            "빠른 타구와 주자 상황에 즉각 대응하고 연결 플레이를 만드는 역할입니다. 민첩함과 순발력이 돋보이는 성향에 어울려요."
    },

    {
        id: "third",
        name: "3루수",
        english: "THIRD BASE",
        maxScore: 18,

        description:
            "강한 타구에 빠르게 반응하고 강한 송구를 하는 역할입니다. 과감함과 반응 속도가 강점인 성향에 어울려요."
    },

    {
        id: "shortstop",
        name: "유격수",
        english: "SHORTSTOP",
        maxScore: 16,

        description:
            "넓은 수비 범위와 빠른 판단으로 내야 중심을 지키는 역할입니다. 민첩함과 운동신경이 돋보이는 성향에 어울려요."
    },

    {
        id: "left",
        name: "좌익수",
        english: "LEFT FIELDER",
        maxScore: 17,

        description:
            "외야 타구를 안정적으로 처리하고 팀 수비를 뒷받침하는 역할입니다. 공의 움직임을 잘 읽고 꾸준한 성향에 잘 맞아요."
    },

    {
        id: "center",
        name: "중견수",
        english: "CENTER FIELDER",
        maxScore: 16,

        description:
            "넓은 수비 범위를 커버하며 외야의 중심을 맡는 역할입니다. 빠른 발과 타구 판단 능력이 돋보이는 성향에 어울려요."
    },

    {
        id: "right",
        name: "우익수",
        english: "RIGHT FIELDER",
        maxScore: 16,

        description:
            "넓은 외야 수비와 강한 송구가 중요한 역할입니다. 어깨 힘과 침착한 판단이 강점인 성향에 잘 맞아요."
    }

];


// ========================================
// 질문별 점수표
// ========================================

const questions = [

    {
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
        yes: {
            first: 2,
            pitcher: 2
        },

        no: {}
    },

    {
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
        yes: {
            shortstop: 2,
            second: 3,
            third: 1,
            first: 1
        },

        no: {}
    },

    {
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
// 답변 불러오기
// ========================================

function getAnswers() {

    try {

        const savedAnswers = sessionStorage.getItem(STORAGE_KEY);

        if (!savedAnswers) {
            return null;
        }

        const parsedAnswers = JSON.parse(savedAnswers);

        if (
            !Array.isArray(parsedAnswers) ||
            parsedAnswers.length !== questions.length
        ) {
            return null;
        }

        const allAnswered = parsedAnswers.every(function (answer) {

            return answer === "yes" || answer === "no";

        });

        if (!allAnswered) {
            return null;
        }

        return parsedAnswers;

    } catch (error) {

        console.error("답변을 불러오지 못했습니다.", error);

        return null;

    }

}


// ========================================
// 답변에 따른 점수 계산
// ========================================

function calculateScores(answers) {

    // 모든 포지션의 초기 점수는 0점
    const scores = {};

    positions.forEach(function (position) {

        scores[position.id] = 0;

    });


    // 13개 답변에 따른 점수 합산
    questions.forEach(function (question, index) {

        const answer = answers[index];

        const pointData = question[answer];


        Object.entries(pointData).forEach(function ([positionId, point]) {

            scores[positionId] += point;

        });

    });


    return scores;

}


// ========================================
// 최고 점수 포지션 찾기
// ========================================

function selectWinner(scores) {

    // 최고 점수 구하기
    const highestScore = Math.max(
        ...Object.values(scores)
    );


    // 최고 점수를 획득한 포지션 모두 찾기
    const tiedPositions = positions.filter(function (position) {

        return scores[position.id] === highestScore;

    });


    // 동점이면 그중 하나를 무작위로 선택
    const winnerIndex = Math.floor(
        Math.random() * tiedPositions.length
    );

    const winner = tiedPositions[winnerIndex];


    return {
        winner: winner,
        highestScore: highestScore,
        tiedCount: tiedPositions.length
    };

}


// ========================================
// 최종 포지션 표시
// ========================================

function renderWinner(result, scores) {

    const winnerResult = document.getElementById("winnerResult");

    const winner = result.winner;

    const score = scores[winner.id];


    winnerResult.innerHTML = `

        <p class="result-kicker">
            YOUR POSITION
        </p>

        <p class="result-position-en">
            ${winner.english}
        </p>

        <h2 class="result-position-name">
            ${winner.name}
        </h2>

        <p class="result-description">
            ${winner.description}
        </p>

        <div class="winner-score">

            <span>획득 점수</span>

            <strong>${score}점</strong>

        </div>

    `;


    // 동점 여부 안내
    const tieNotice = document.getElementById("tieNotice");

    if (result.tiedCount > 1) {

        tieNotice.textContent =
            `최고 점수 ${result.highestScore}점으로 동점인 ${result.tiedCount}개 포지션 중 하나를 무작위로 선정했어요.`;

    } else {

        tieNotice.textContent =
            "가장 높은 점수를 획득한 포지션입니다.";

    }

}


// ========================================
// 포지션별 점수 목록 표시
// ========================================

function renderScoreList(scores, winner) {

    const scoreList = document.getElementById("scoreList");


    // 점수가 높은 순서대로 정렬
    const sortedPositions = [...positions].sort(function (a, b) {

        return scores[b.id] - scores[a.id];

    });


    sortedPositions.forEach(function (position) {

        const score = scores[position.id];

        const isWinner = position.id === winner.id;


        // 막대그래프는 공통 18점 기준
        const percentage = (score / 18) * 100;


        const scoreItem = document.createElement("div");

        scoreItem.className = "score-item";

        if (isWinner) {
            scoreItem.classList.add("is-winner");
        }


        scoreItem.innerHTML = `

            <div class="score-row">

                <span class="score-name">
                    ${position.name}
                    ${isWinner ? " ★" : ""}
                </span>

                <span class="score-numbers">
                    ${score}점
                    <small>/ 최대 ${position.maxScore}점</small>
                </span>

            </div>


            <div
                class="score-track"
                role="progressbar"
                aria-label="${position.name} 획득 점수"
                aria-valuemin="0"
                aria-valuemax="18"
                aria-valuenow="${score}"
            >

                <div
                    class="score-bar"
                    style="width: ${percentage}%"
                ></div>

            </div>

        `;


        scoreList.appendChild(scoreItem);

    });

}


// ========================================
// 페이지 실행
// ========================================

const answers = getAnswers();


if (answers === null) {

    // 답변이 없거나 완성되지 않았다면 질문 페이지로 이동
    alert("먼저 13개의 질문에 모두 답변해 주세요.");

    window.location.replace("quiz.html");

} else {

    // 점수 계산
    const scores = calculateScores(answers);


    // 최고 점수 포지션 선정
    const result = selectWinner(scores);


    // 결과 화면 표시
    renderWinner(result, scores);


    // 포지션별 점수 표시
    renderScoreList(scores, result.winner);

}