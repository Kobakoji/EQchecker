// EQ診断の質問データ
const questions = [
    // 自己認識力 (Self-Awareness)
    {
        category: "自己認識力",
        text: "自分の感情の変化に気づくことができる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "自己認識力",
        text: "ストレスを感じているとき、その原因を理解できる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "自己認識力",
        text: "自分の長所と短所を正確に把握している",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "自己認識力",
        text: "自分の感情が他人に与える影響を理解している",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    // 自己管理力 (Self-Management)
    {
        category: "自己管理力",
        text: "怒りを感じても、冷静に対処できる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "自己管理力",
        text: "困難な状況でも前向きな姿勢を保てる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "自己管理力",
        text: "目標達成のために感情をコントロールできる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "自己管理力",
        text: "プレッシャーの中でも適切な判断ができる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    // 社会的認識力 (Social Awareness)
    {
        category: "社会的認識力",
        text: "相手の表情から感情を読み取れる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "社会的認識力",
        text: "他人の立場に立って考えることができる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "社会的認識力",
        text: "グループの雰囲気や空気を敏感に察知できる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "社会的認識力",
        text: "相手が言葉にしていないニーズに気づける",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    // 人間関係管理力 (Relationship Management)
    {
        category: "人間関係管理力",
        text: "対立や衝突を建設的に解決できる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "人間関係管理力",
        text: "チームのメンバーを励まし、モチベーションを高められる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "人間関係管理力",
        text: "異なる意見を持つ人とも良好な関係を築ける",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "人間関係管理力",
        text: "適切なフィードバックを相手に伝えられる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    // モチベーション (Motivation)
    {
        category: "モチベーション",
        text: "失敗しても諦めずに挑戦し続けられる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "モチベーション",
        text: "長期的な目標に向けて努力を続けられる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "モチベーション",
        text: "新しいことに積極的にチャレンジできる",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    },
    {
        category: "モチベーション",
        text: "困難な課題にも意欲的に取り組める",
        options: [
            "全くそう思わない",
            "あまりそう思わない",
            "どちらとも言えない",
            "ややそう思う",
            "非常にそう思う"
        ]
    }
];

// 状態管理
let currentQuestionIndex = 0;
let answers = [];

// 画面遷移
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// クイズ開始
function startQuiz() {
    currentQuestionIndex = 0;
    answers = [];
    showScreen('quiz-screen');
    displayQuestion();
}

// 質問表示
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    // プログレスバー更新
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = questions.length;

    // カテゴリーバッジ
    document.getElementById('category-badge').textContent = question.category;

    // 質問文
    document.getElementById('question-text').textContent = question.text;

    // オプション
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerHTML = `
            <span class="option-number">${index + 1}</span>
            <span>${option}</span>
        `;
        button.onclick = () => selectOption(index + 1);
        optionsContainer.appendChild(button);
    });
}

// 選択肢を選択
function selectOption(score) {
    answers[currentQuestionIndex] = score;

    // ボタンのアニメーション
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, index) => {
        if (index === score - 1) {
            btn.classList.add('selected');
        }
    });

    // 次の質問へ
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            showResults();
        }
    }, 500);
}

// 結果表示
function showResults() {
    showScreen('result-screen');

    // カテゴリー別スコア計算
    const categoryScores = {
        "自己認識力": [],
        "自己管理力": [],
        "社会的認識力": [],
        "人間関係管理力": [],
        "モチベーション": []
    };

    questions.forEach((question, index) => {
        categoryScores[question.category].push(answers[index]);
    });

    // 各カテゴリーの平均スコア計算
    const categoryAverages = {};
    let totalScore = 0;

    for (let category in categoryScores) {
        const scores = categoryScores[category];
        const average = scores.reduce((a, b) => a + b, 0) / scores.length;
        categoryAverages[category] = average;
        totalScore += average;
    }

    // 総合スコア (100点満点に変換)
    const finalScore = Math.round((totalScore / Object.keys(categoryAverages).length) * 20);

    // スコア円グラフアニメーション
    setTimeout(() => {
        document.getElementById('total-score').textContent = finalScore;

        const circle = document.getElementById('score-circle-progress');
        const circumference = 2 * Math.PI * 85;
        const offset = circumference - (finalScore / 100) * circumference;

        // SVGグラデーション追加
        const svg = document.querySelector('.score-circle');
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'gradient');
        gradient.innerHTML = `
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        `;
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);

        circle.style.strokeDashoffset = offset;
    }, 100);

    // 結果の説明
    const resultDescription = document.getElementById('result-description');
    let description = '';

    if (finalScore >= 80) {
        description = `
            <h3>🌟 優れたEQ (${finalScore}点)</h3>
            <p>あなたは非常に高い感情知能を持っています。自分の感情を的確に理解し、コントロールする能力に優れています。</p>
            <p>他者の感情にも敏感で、良好な人間関係を築くことができます。リーダーシップを発揮する場面でも、この能力が大いに役立つでしょう。</p>
        `;
    } else if (finalScore >= 60) {
        description = `
            <h3>✨ 良好なEQ (${finalScore}点)</h3>
            <p>あなたは良好な感情知能を持っています。多くの場面で自分の感情を適切に管理できています。</p>
            <p>他者との関係構築も比較的スムーズで、コミュニケーション能力も高いです。さらに磨きをかけることで、より優れた結果を得られるでしょう。</p>
        `;
    } else if (finalScore >= 40) {
        description = `
            <h3>💡 平均的なEQ (${finalScore}点)</h3>
            <p>あなたの感情知能は平均的なレベルです。状況によっては適切に対処できますが、改善の余地があります。</p>
            <p>特に低いスコアのカテゴリーに注目し、意識的にトレーニングすることで、EQを向上させることができます。</p>
        `;
    } else {
        description = `
            <h3>🌱 発展途上のEQ (${finalScore}点)</h3>
            <p>あなたのEQには大きな成長の可能性があります。感情の理解や管理は練習によって確実に向上します。</p>
            <p>まずは自分の感情に意識を向けることから始め、少しずつトレーニングを重ねていきましょう。継続的な努力が重要です。</p>
        `;
    }

    resultDescription.innerHTML = description;

    // カテゴリー別スコア表示
    const categoryScoresContainer = document.getElementById('category-scores');
    categoryScoresContainer.innerHTML = '';

    for (let category in categoryAverages) {
        const score = Math.round(categoryAverages[category] * 20);
        const div = document.createElement('div');
        div.className = 'category-item';
        div.innerHTML = `
            <div class="category-header">
                <span class="category-name">${category}</span>
                <span class="category-score">${score}点</span>
            </div>
            <div class="category-bar">
                <div class="category-bar-fill" data-width="${score}"></div>
            </div>
        `;
        categoryScoresContainer.appendChild(div);
    }

    // カテゴリーバーアニメーション
    setTimeout(() => {
        document.querySelectorAll('.category-bar-fill').forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
    }, 500);
}

// クイズ再開始
function restartQuiz() {
    startQuiz();
}

// 結果シェア
function shareResult() {
    const score = document.getElementById('total-score').textContent;
    const text = `私のEQスコアは${score}点でした！ あなたもEQ診断をやってみませんか？`;

    if (navigator.share) {
        navigator.share({
            title: 'EQ診断結果',
            text: text
        }).catch(err => console.log('シェアに失敗しました', err));
    } else {
        // フォールバック: クリップボードにコピー
        navigator.clipboard.writeText(text).then(() => {
            alert('結果をクリップボードにコピーしました！');
        }).catch(err => {
            alert('シェア機能は利用できません');
        });
    }
}
