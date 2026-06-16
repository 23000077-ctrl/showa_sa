// --------------------------------------------------------------------------
//  インタラクティブコンテンツ：科学的好奇心タイプ診断シミュレーター
// --------------------------------------------------------------------------

// 質問リスト（SAコースにちなんだ選択肢）
const questions = [
    {
        question: "日常の中で、何かに不便や不思議さを感じた時、まずどうする？",
        options: [
            { text: "「なぜこうなっているんだろう？」と原因をネットや本でとことん調べる", score: "theorist" },
            { text: "自分で分解してみたり、別の方法を自分で試して作ってみる", score: "engineer" },
            { text: "身近な人や詳しい人に意見を聞いて、対話からヒントを得る", score: "collaborator" }
        ]
    },
    {
        question: "興味のある科学や理科のテーマ、一番惹かれるのはどれ？",
        options: [
            { text: "目に見えないミクロな細胞や宇宙の起源の解明", score: "theorist" },
            { text: "ロボットやプログラミング、風力発電などのエネルギー開発", score: "engineer" },
            { text: "生き物の行動パターン観察や地域環境のフィールドワーク", score: "collaborator" }
        ]
    },
    {
        question: "研究をスタートするなら、どのような進め方が得意そう？",
        options: [
            { text: "仮説をきっちり立て、精密なデータや文献を集めて比較する", score: "theorist" },
            { text: "まずは簡単なモデルを組み立てて、失敗しながら調整を繰り返す", score: "engineer" },
            { text: "他の人の研究発表を聞いたりディスカッションを交わして磨き上げる", score: "collaborator" }
        ]
    }
];

// 診断結果データ
const results = {
    theorist: {
        type: "理論・真理探究タイプ",
        desc: "あなたは「なぜ？」の正体をとことん突き詰める、まさに科学者の卵！SAコースの専門的な文献調査や、細胞・物理学などじっくり考える高度な研究プロセスで、持ち前の論理思考力がさらに開花するでしょう。"
    },
    engineer: {
        type: "実践・クリエイタータイプ",
        desc: "あなたは手を動かして新しいものを創り出し検証するエンジニア志向！SAコースの最先端設備（風力発電や音響工学、プログラミング等）を使って、世界をあっと言わせる新しいアイデアを具現化する研究に向いています。"
    },
    collaborator: {
        type: "フィールド・共創探究タイプ",
        desc: "あなたは身の回りの現象や他者との関わりの中から課題を見出す共創型！SAコースの地域環境生物学や、大学・企業への社会見学、チームで行うディスカッションを通じて、社会に直接役立つ探究活動で大活躍できます。"
    }
};

// 診断状態管理
let currentQuestionIndex = 0;
let scores = {
    theorist: 0,
    engineer: 0,
    collaborator: 0
};

// DOM要素の取得
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const resultTypeSpan = document.getElementById("result-type");
const resultDescP = document.getElementById("result-desc");
const restartBtn = document.getElementById("btn-restart");

// 診断の初期化
function initQuiz() {
    currentQuestionIndex = 0;
    scores = { theorist: 0, engineer: 0, collaborator: 0 };
    quizContainer.classList.remove("hidden");
    resultContainer.classList.add("hidden");
    showQuestion();
}

// 質問の表示
function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;
    questionText.textContent = `Q${currentQuestionIndex + 1}. ${currentQuestion.question}`;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "quiz-btn";
        button.textContent = option.text;
        button.addEventListener("click", () => selectOption(option.score));
        optionsContainer.appendChild(button);
    });
}

// 選択肢が選ばれた時の処理
function selectOption(scoreKey) {
    scores[scoreKey]++;
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// 結果の表示
function showResult() {
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");

    // 最も高いスコアを判定
    let maxType = "theorist";
    let maxScore = scores.theorist;

    if (scores.engineer > maxScore) {
        maxType = "engineer";
        maxScore = scores.engineer;
    }
    if (scores.collaborator > maxScore) {
        maxType = "collaborator";
        maxScore = scores.collaborator;
    }

    // 結果の流し込み
    const finalResult = results[maxType];
    resultTypeSpan.textContent = finalResult.type;
    resultDescP.textContent = finalResult.desc;
}

// イベントリスナー
restartBtn.addEventListener("click", initQuiz);

// ページロード時に診断を開始
window.addEventListener("DOMContentLoaded", () => {
    initQuiz();
});