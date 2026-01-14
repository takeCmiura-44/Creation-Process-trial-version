// Creation Process - 美容師向け学習システム
// アプリケーション メイン ロジック

class CreationProcessApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.recommendedModules = [];
        this.stages = [];
        this.modules = [];
        this.questions = [];
        
        // ワークシート関連
        this.currentMilestone = 1;
        this.worksheetAnswers = {};
        this.currentModuleId = null;
        
        // ワークシートデータ（Stage1 Module1）
        this.worksheetData = {
            module1: {
                title: "自分の感情や認識を把握する",
                description: "これはとても重要な事です。そして変化もしていくものです。今は初心に返り下記問いに答えてください",
                milestones: [
                    {
                        id: 1,
                        title: "マイルストーン①",
                        subtitle: "クリエイションを始めた理由を確認した事はありますか？",
                        description: "以下の質問に答える事をスタートラインに自分に向き合って頂きます。",
                        questions: [
                            {
                                id: "q1_1",
                                text: "クリエイションを始めた理由は何ですか？　何故始めたのですか？キッカケは何ですか？",
                                type: "long_text",
                                placeholder: "あなたがクリエイションを始めたきっかけについて詳しく教えてください..."
                            },
                            {
                                id: "q1_2", 
                                text: "クリエイションは好きですか？　どれくらい好きですか？　同じくらい好きな物は何ですか？",
                                type: "long_text",
                                placeholder: "クリエイションへの愛情の度合いと、同程度に好きなものについて教えてください..."
                            }
                        ]
                    },
                    {
                        id: 2,
                        title: "マイルストーン②",
                        subtitle: "クリエイションを通して目指す目標とは何ですか？",
                        description: "",
                        questions: [
                            {
                                id: "q2_1",
                                text: "アナタにとってクリエイションの目的はなんですか？抽象的な物を含め、より具体的な物も書いてください",
                                type: "long_text",
                                placeholder: "例）抽象：自分が感動したいから　　具体：世界で有名になりたい",
                                example: "抽象：自分が感動したいから　　具体：世界で有名になりたい"
                            },
                            {
                                id: "q2_2",
                                text: "アナタにとってクリエイションとは何ですか？",
                                type: "long_text",
                                placeholder: "クリエイションがあなたにとってどのような意味を持つのか教えてください..."
                            }
                        ]
                    },
                    {
                        id: 3,
                        title: "マイルストーン③",
                        subtitle: "クリエイションで成し遂げたい事柄はありますか？",
                        description: "",
                        questions: [
                            {
                                id: "q3_1",
                                text: "クリエイションで達成したい事はなんですか？",
                                type: "long_text",
                                placeholder: "具体的な目標や達成したいことを教えてください..."
                            },
                            {
                                id: "q3_2",
                                text: "達成する為にあなたは何を準備していますか？",
                                type: "long_text",
                                placeholder: "目標達成のために現在準備していることを教えてください..."
                            },
                            {
                                id: "q3_3",
                                text: "その準備の中で足りないもの、今手にして無いものはありますか？　それは具体的にはなんですか？",
                                type: "long_text",
                                placeholder: "不足している要素や必要なものを具体的に教えてください..."
                            },
                            {
                                id: "q3_4",
                                text: "「それ」はどのようにして手にいれますか？",
                                type: "long_text",
                                placeholder: "不足しているものをどうやって手に入れる予定か教えてください..."
                            },
                            {
                                id: "q3_5",
                                text: "一貫したコンセプトをもってクリエイションをしてますか？具体的に言語化できれば記入してください",
                                type: "long_text",
                                placeholder: "例）女性の持つ普段見えない内面の美を表現したい",
                                example: "女性の持つ普段見えない内面の美を表現したい"
                            }
                        ]
                    }
                ]
            },
            stage2_preview: {
                title: "Stage2プレビュー - Direction（テーマを決める）",
                description: "Stage1で自己認識を深めたあなたへ。次はクリエイションの方向性を定めるステップです。",
                sections: [
                    {
                        id: "muse",
                        title: "マイルストーン① - Muse（理想の女性像）",
                        subtitle: "museはきまっていますか？",
                        description: "museとは創作をする上での理想の対象像の事を言います。美容師のクリエイションで難関の1つがモデルファーストである事は周知の事実。理想の人間像を持つ事はクリエイションにとって大きな指針の1つです。",
                        questions: [
                            {
                                id: "muse_q1",
                                text: "あなたの理想の女性像を簡潔に箇条書きで言語化してください（複数可）",
                                type: "long_text",
                                placeholder: "例）知的で落ち着いた雰囲気、自然体で飾らない、内面の強さを持つ...",
                                rows: 6
                            },
                            {
                                id: "muse_q2",
                                text: "上記を満たす女性像（muse）として実在するモデルはいますか？その名前や特徴を教えてください（複数可）",
                                type: "long_text",
                                placeholder: "モデル名や著名人、またはその特徴を具体的に...",
                                rows: 4
                            },
                            {
                                id: "muse_q3",
                                text: "1）そのmuseのどこに魅力を感じますか？　2）アナタならその魅力のどの部分を最大限に活かしますか？",
                                type: "long_text",
                                placeholder: "例）1）哀愁が漂う所　　2）悲観的でネガティブな一面を美しく表現したい",
                                example: "1）哀愁が漂う所　　2）悲観的でネガティブな一面を美しく表現したい",
                                rows: 6
                            }
                        ]
                    },
                    {
                        id: "inspiration",
                        title: "マイルストーン② - 着想フレームワーク",
                        subtitle: "テーマを決める前の大切な考え方【着想】について考察しましょう",
                        description: "下記の質問に簡潔に答えてください。これまでの回答に重複する部分が出てきてもokです。",
                        questionGroups: [
                            {
                                groupTitle: "●1　着想＞音楽",
                                questions: [
                                    {
                                        id: "inspiration_1_0",
                                        number: "質問1",
                                        text: "好きな音楽は何？",
                                        type: "long_text",
                                        placeholder: "好きな音楽のジャンルやアーティスト名を教えてください...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_1_1",
                                        number: "質問1-1",
                                        text: "何故好きなのですか？",
                                        type: "long_text",
                                        placeholder: "その音楽を好きな理由を教えてください...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_1_2",
                                        number: "質問1-2",
                                        text: "その音楽を聴いている時どんな情景を思い浮かべますか？",
                                        type: "long_text",
                                        placeholder: "音楽を聴きながら想像する風景や場面について...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_1_3",
                                        number: "質問1-3",
                                        text: "その音楽を好きになったエピソードはどんな物ですか？",
                                        type: "long_text",
                                        placeholder: "その音楽との出会いや、好きになったきっかけ...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_1_4",
                                        number: "質問1-4",
                                        text: "その音楽がアナタにとって日常や人生に与えている影響はなんですか？",
                                        type: "long_text",
                                        placeholder: "音楽があなたの生活や考え方にどう影響しているか...",
                                        rows: 4
                                    }
                                ]
                            },
                            {
                                groupTitle: "●2　着想＞スポーツ",
                                questions: [
                                    {
                                        id: "inspiration_2_0",
                                        number: "質問2",
                                        text: "好きなスポーツは何？",
                                        type: "long_text",
                                        placeholder: "好きなスポーツの名前を教えてください...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_2_1",
                                        number: "質問2-1",
                                        text: "何故好きなのですか？",
                                        type: "long_text",
                                        placeholder: "そのスポーツを好きな理由を教えてください...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_2_2",
                                        number: "質問2-2",
                                        text: "そのスポーツを他の人に勧めるとしたらどう表現しますか？",
                                        type: "long_text",
                                        placeholder: "そのスポーツの魅力を人に伝えるとしたら...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_2_3",
                                        number: "質問2-3",
                                        text: "そのスポーツをクリエイティブな一言や一文に置き換えると何になりますか？",
                                        type: "long_text",
                                        placeholder: "スポーツの本質を創作的な言葉で表現すると...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_2_4",
                                        number: "質問2-4",
                                        text: "その一言(一文)から表現できる音楽名は何がありますか？",
                                        type: "long_text",
                                        placeholder: "その表現に合う音楽やアーティスト名を挙げてください...",
                                        rows: 4
                                    }
                                ]
                            },
                            {
                                groupTitle: "●3　着想＞映画",
                                questions: [
                                    {
                                        id: "inspiration_3_0",
                                        number: "質問3",
                                        text: "好きな映画のジャンルは何？具体的に好きな映画のタイトルは？",
                                        type: "long_text",
                                        placeholder: "好きな映画のジャンルと具体的なタイトルを教えてください...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_3_1",
                                        number: "質問3-1",
                                        text: "何故好きなのですか？",
                                        type: "long_text",
                                        placeholder: "その映画を好きな理由を教えてください...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_3_2",
                                        number: "質問3-2",
                                        text: "その映画を人にお勧めしたいですか？（yes / no）",
                                        type: "long_text",
                                        placeholder: "yes か no で答え、その理由も簡単に...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_3_3",
                                        number: "質問3-3",
                                        text: "何故そう思いますか？",
                                        type: "long_text",
                                        placeholder: "上記の答えを選んだ理由を詳しく...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_3_4",
                                        number: "質問3-4",
                                        text: "アナタが映画監督、もしくは脚本を書くならどんなジャンルの映画がいいですか？\n例）恋愛　戦争　アクション　SF　アニメーション　伝記\nその題名は？",
                                        type: "long_text",
                                        placeholder: "あなたが作りたい映画のジャンルと題名を教えてください...",
                                        rows: 5
                                    }
                                ]
                            },
                            {
                                groupTitle: "▲7　着想＞嫌いな音楽",
                                questions: [
                                    {
                                        id: "inspiration_7_0",
                                        number: "質問7",
                                        text: "嫌い・苦手・あまり関心の無い音楽は何がありますか？（回答無しは不可）",
                                        type: "long_text",
                                        placeholder: "嫌いや苦手な音楽のジャンルやアーティストを教えてください...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_7_1",
                                        number: "質問7-1",
                                        text: "何故嫌い（苦手・あまり関心が無い）のですか？",
                                        type: "long_text",
                                        placeholder: "その音楽が合わない理由を教えてください...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_7_2",
                                        number: "質問7-2",
                                        text: "その音楽の中で強いて「ここは良いじゃないか？」という所はどんな部分ですか？",
                                        type: "long_text",
                                        placeholder: "嫌いな音楽の中にも良い点があるとしたら...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_7_3",
                                        number: "質問7-3",
                                        text: "質問7の音楽を好む人に対してあなたはどう思いますか？",
                                        type: "long_text",
                                        placeholder: "その音楽を好きな人に対する印象や考えを...",
                                        rows: 4
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        
        this.init();
    }

    async init() {
        try {
            // データベースからデータを読み込み
            await this.loadData();
            
            // イベントリスナーを設定
            this.setupEventListeners();
            
            // 初期画面を表示
            this.showSection('welcome-section');
        } catch (error) {
            console.error('初期化エラー:', error);
            this.showError('システムの初期化に失敗しました。ページを再読み込みしてください。');
        }
    }

    async loadData() {
        try {
            // 各テーブルからデータを取得
            const [stagesResponse, modulesResponse, questionsResponse] = await Promise.all([
                fetch('tables/stages'),
                fetch('tables/modules'),
                fetch('tables/questions?sort=order')
            ]);

            this.stages = (await stagesResponse.json()).data;
            this.modules = (await modulesResponse.json()).data;
            this.questions = (await questionsResponse.json()).data;

            console.log('データ読み込み完了:', {
                stages: this.stages.length,
                modules: this.modules.length,
                questions: this.questions.length
            });
        } catch (error) {
            console.error('データ読み込みエラー:', error);
            throw error;
        }
    }

    setupEventListeners() {
        // ロゴクリックでトップに戻る
        document.getElementById('logo-home-btn').addEventListener('click', () => {
            console.log('🏠 ロゴクリック: トップページに戻ります');
            this.showSection('welcome-section');
        });

        // 診断開始ボタン
        document.getElementById('start-diagnosis-btn').addEventListener('click', () => {
            this.startDiagnosis();
        });

        // 診断やり直しボタン
        document.getElementById('restart-diagnosis-btn').addEventListener('click', () => {
            this.restartDiagnosis();
        });

        // ロードマップ表示ボタン
        document.getElementById('view-roadmap-btn').addEventListener('click', () => {
            this.showRoadmap();
        });

        // 診断に戻るボタン
        document.getElementById('back-to-diagnosis-btn').addEventListener('click', () => {
            this.showSection('result-section');
        });

        // 結果に戻るボタン
        document.getElementById('back-to-result-btn').addEventListener('click', () => {
            this.showSection('result-section');
        });

        // モジュール完了ボタン
        document.getElementById('mark-complete-btn').addEventListener('click', () => {
            this.markModuleComplete();
        });

        // ワークシート関連ボタン
        document.getElementById('worksheet-back-btn').addEventListener('click', () => {
            this.previousMilestone();
        });

        document.getElementById('worksheet-next-btn').addEventListener('click', () => {
            this.nextMilestone();
        });

        document.getElementById('worksheet-save-btn').addEventListener('click', () => {
            this.saveWorksheetProgress();
        });

        document.getElementById('back-to-module-detail-btn').addEventListener('click', () => {
            this.showSection('module-detail-section');
        });
    }

    showSection(sectionId) {
        // 全セクションを非表示
        const sections = ['welcome-section', 'diagnosis-section', 'result-section', 'roadmap-section', 'module-detail-section', 'worksheet-section'];
        sections.forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });

        // 指定されたセクションを表示
        document.getElementById(sectionId).classList.remove('hidden');
        
        // アニメーション効果
        document.getElementById(sectionId).classList.add('fade-in-up');
        
        // ページトップにスクロール
        window.scrollTo(0, 0);
    }

    startDiagnosis() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.showSection('diagnosis-section');
        this.showCurrentQuestion();
    }

    restartDiagnosis() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.recommendedModules = [];
        this.showSection('welcome-section');
    }

    showCurrentQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.analyzeDiagnosis();
            return;
        }

        const question = this.questions[this.currentQuestionIndex];
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        
        // プログレスバーを更新
        document.getElementById('progress-bar').style.width = `${progress}%`;
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.questions.length;

        // 質問を表示
        const container = document.getElementById('question-container');
        container.innerHTML = `
            <div class="question-card">
                <h4 class="text-xl font-semibold text-gray-800 mb-6">${question.question_text}</h4>
                <div class="space-y-3">
                    ${question.options.map((option, index) => `
                        <div class="answer-option" data-answer="${index === 0 ? 'yes' : 'no'}" tabindex="0">
                            <div class="flex items-center">
                                <div class="w-4 h-4 border-2 border-purple-300 rounded-full mr-3 flex-shrink-0"></div>
                                <span class="text-gray-700">${option}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="mt-8 text-center">
                    <button id="next-question-btn" class="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed" disabled>
                        <i class="fas fa-arrow-right mr-2"></i>
                        次の質問へ
                    </button>
                </div>
            </div>
        `;

        // 回答選択のイベントリスナー
        const options = container.querySelectorAll('.answer-option');
        const nextBtn = document.getElementById('next-question-btn');
        
        options.forEach(option => {
            option.addEventListener('click', () => {
                // 他の選択肢をリセット
                options.forEach(opt => opt.classList.remove('selected'));
                
                // 選択された選択肢をハイライト
                option.classList.add('selected');
                
                // 回答を記録
                const answer = option.dataset.answer;
                this.answers[this.currentQuestionIndex] = answer;
                
                // 次へボタンを有効化
                nextBtn.disabled = false;
            });

            // キーボード操作サポート
            option.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    option.click();
                }
            });
        });

        // 次の質問へボタンのイベントリスナー
        nextBtn.addEventListener('click', () => {
            this.currentQuestionIndex++;
            this.showCurrentQuestion();
        });
    }

    analyzeDiagnosis() {
        const recommendedModules = [];
        
        // 各質問の回答を分析してモジュールを推奨
        this.questions.forEach((question, index) => {
            const answer = this.answers[index];
            const scoring = question.scoring;
            
            // スコアリングルールを解析
            if (scoring.includes(`${answer}:`)) {
                const moduleMatch = scoring.match(new RegExp(`${answer}:(モジュール[\\d-]+)`));
                if (moduleMatch) {
                    const moduleId = this.convertModuleNameToId(moduleMatch[1]);
                    const module = this.modules.find(m => m.id === moduleId);
                    if (module) {
                        recommendedModules.push(module);
                    }
                }
            }
        });

        this.recommendedModules = recommendedModules;
        this.showResults();
    }

    convertModuleNameToId(moduleName) {
        // 「モジュール1」→ 「module1」、「モジュール2-1」→ 「module2-1」
        return moduleName.replace('モジュール', 'module').toLowerCase();
    }

    showResults() {
        this.showSection('result-section');
        
        const resultSummary = document.getElementById('result-summary');
        const recommendedModulesContainer = document.getElementById('recommended-modules');
        
        // 結果サマリー
        if (this.recommendedModules.length === 0) {
            resultSummary.innerHTML = `
                <div class="result-highlight text-2xl mb-4">素晴らしい！</div>
                <p>あなたは既に創作プロセスの基礎をしっかりと身につけているようです。<br>
                さらなるスキルアップのために、完全なロードマップをご確認ください。</p>
            `;
            recommendedModulesContainer.innerHTML = `
                <div class="col-span-2 text-center p-8 bg-green-50 rounded-xl border border-green-200">
                    <i class="fas fa-trophy text-4xl text-green-600 mb-4"></i>
                    <h4 class="text-xl font-semibold text-green-800 mb-2">創作準備完了！</h4>
                    <p class="text-green-700">すべての基礎スキルが身についています。早速作品創りに取り組みましょう！</p>
                </div>
            `;
        } else {
            const moduleCount = this.recommendedModules.length;
            resultSummary.innerHTML = `
                <div class="result-highlight text-2xl mb-4">診断完了</div>
                <p>あなたにおすすめのモジュールが<span class="font-bold text-purple-600">${moduleCount}個</span>見つかりました。<br>
                これらのモジュールから始めて、着実にスキルアップしていきましょう！</p>
            `;

            // 推奨モジュールをmodule_number順にソート
            const sortedModules = [...this.recommendedModules].sort((a, b) => {
                return a.module_number - b.module_number;
            });

            // 推奨モジュールを表示
            recommendedModulesContainer.innerHTML = sortedModules.map(module => `
                <div class="module-card cursor-pointer pulse-hover" data-module-id="${module.id}">
                    <div class="flex items-start space-x-4">
                        <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <span class="text-white font-bold">${module.module_number}</span>
                        </div>
                        <div class="flex-grow">
                            <h4 class="text-lg font-semibold text-white mb-2">${module.title}</h4>
                            <p class="text-white text-opacity-90 text-sm mb-3">${module.description}</p>
                            <div class="flex items-center justify-between">
                                <span class="text-xs text-white text-opacity-80">
                                    <i class="fas fa-clock mr-1"></i>
                                    ${module.estimated_time}
                                </span>
                                <span class="text-xs text-white text-opacity-80 bg-white bg-opacity-20 px-2 py-1 rounded">
                                    ${this.getDifficultyLabel(module.difficulty)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');

            // モジュールクリックイベントを追加
            recommendedModulesContainer.querySelectorAll('.module-card').forEach(card => {
                card.addEventListener('click', () => {
                    const moduleId = card.dataset.moduleId;
                    this.showModuleDetail(moduleId);
                });
            });
        }
    }

    getDifficultyLabel(difficulty) {
        const labels = {
            'beginner': '初級',
            'intermediate': '中級',
            'advanced': '上級'
        };
        return labels[difficulty] || difficulty;
    }

    showRoadmap() {
        this.showSection('roadmap-section');
        
        const container = document.getElementById('roadmap-container');
        
        // ステージを昇順にソート
        const sortedStages = [...this.stages].sort((a, b) => a.stage_number - b.stage_number);
        
        container.innerHTML = sortedStages.map(stage => {
            const stageModules = this.modules.filter(m => m.stage_id === stage.id);
            
            return `
                <div class="stage-card">
                    <div class="flex items-start space-x-6">
                        <div class="${stage.color} stage-icon">
                            <span class="font-bold">${stage.stage_number}</span>
                        </div>
                        <div class="flex-grow">
                            <h4 class="text-2xl font-bold text-gray-800 mb-3">${stage.name}</h4>
                            <p class="text-gray-600 mb-4">${stage.description}</p>
                            
                            <div class="bg-gray-50 rounded-lg p-4 mb-4">
                                <h5 class="font-semibold text-gray-700 mb-2">
                                    <i class="fas fa-user-circle mr-2"></i>
                                    対象者
                                </h5>
                                <p class="text-gray-600 text-sm">${stage.target_user}</p>
                            </div>
                            
                            ${stageModules.length > 0 ? `
                                <div class="mt-4">
                                    <h5 class="font-semibold text-gray-700 mb-3">
                                        <i class="fas fa-list mr-2"></i>
                                        含まれるモジュール
                                    </h5>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        ${stageModules.map(module => `
                                            <div class="bg-white border border-gray-200 rounded-lg p-3 hover:border-purple-300 transition-colors cursor-pointer" data-module-id="${module.id}">
                                                <div class="flex items-center justify-between">
                                                    <span class="font-medium text-gray-800">${module.title}</span>
                                                    <span class="text-xs text-gray-500">${this.getDifficultyLabel(module.difficulty)}</span>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // モジュールクリックイベントを追加
        container.querySelectorAll('[data-module-id]').forEach(element => {
            element.addEventListener('click', () => {
                const moduleId = element.dataset.moduleId;
                this.showModuleDetail(moduleId);
            });
        });
    }

    showModuleDetail(moduleId) {
        const module = this.modules.find(m => m.id === moduleId);
        const stage = this.stages.find(s => s.id === module.stage_id);
        
        if (!module || !stage) {
            this.showError('モジュールが見つかりません。');
            return;
        }

        this.showSection('module-detail-section');
        
        const container = document.getElementById('module-detail-content');
        container.innerHTML = `
            <div class="text-center mb-8">
                <div class="${stage.color} stage-icon mx-auto">
                    <span class="font-bold">${stage.stage_number}</span>
                </div>
                <h3 class="text-3xl font-bold text-gray-800 mb-2">${module.title}</h3>
                <p class="text-lg text-gray-600">${stage.name}</p>
            </div>

            <div class="space-y-6">
                <div class="bg-gray-50 rounded-lg p-6">
                    <h4 class="text-xl font-semibold text-gray-800 mb-3">
                        <i class="fas fa-info-circle mr-2"></i>
                        モジュール概要
                    </h4>
                    <p class="text-gray-700">${module.description}</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="bg-blue-50 rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-blue-800 mb-3">
                            <i class="fas fa-flag-checkered mr-2"></i>
                            マイルストーン
                        </h4>
                        <ul class="space-y-2">
                            ${module.milestones.map(milestone => `
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-blue-600 mr-2 mt-1 flex-shrink-0"></i>
                                    <span class="text-blue-700">${milestone}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <div class="bg-green-50 rounded-lg p-6">
                        <h4 class="text-lg font-semibold text-green-800 mb-3">
                            <i class="fas fa-tasks mr-2"></i>
                            アクションアイテム
                        </h4>
                        <ul class="space-y-2">
                            ${module.action_items.map(item => `
                                <li class="flex items-start">
                                    <i class="fas fa-arrow-right text-green-600 mr-2 mt-1 flex-shrink-0"></i>
                                    <span class="text-green-700">${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <div class="bg-purple-50 rounded-lg p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h4 class="text-lg font-semibold text-purple-800">学習情報</h4>
                            <p class="text-purple-600">予想所要時間: ${module.estimated_time}</p>
                        </div>
                        <div class="text-right">
                            <span class="inline-block bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                                ${this.getDifficultyLabel(module.difficulty)}
                            </span>
                        </div>
                    </div>
                </div>
                
                ${moduleId === 'module1' ? `
                    <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mt-6">
                        <h4 class="text-lg font-semibold text-yellow-800 mb-3">
                            <i class="fas fa-clipboard-list mr-2"></i>
                            ワークシート
                        </h4>
                        <p class="text-yellow-700 mb-4">
                            このモジュールには専用のワークシートが用意されています。
                            3つのマイルストーンに分かれた詳細な質問に答えて、自分自身の創作に対する理解を深めましょう。
                        </p>
                        <button id="start-worksheet-btn" class="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors">
                            <i class="fas fa-edit mr-2"></i>
                            ワークシートを開始
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        // 現在のモジュールIDを保存
        this.currentModuleId = moduleId;
        
        // ワークシートボタンのイベントリスナーを追加（module1の場合）
        if (moduleId === 'module1') {
            setTimeout(() => {
                const worksheetBtn = document.getElementById('start-worksheet-btn');
                if (worksheetBtn) {
                    worksheetBtn.addEventListener('click', () => {
                        this.startWorksheet();
                    });
                }
            }, 100);
        }
    }

    markModuleComplete() {
        // 実際のアプリケーションではユーザーの進捗をデータベースに保存
        alert('モジュールが完了としてマークされました！\n（デモ版のため、実際の保存は行われません）');
        this.showSection('result-section');
    }

    // ワークシート関連メソッド
    startWorksheet() {
        this.currentMilestone = 1;
        this.showSection('worksheet-section');
        this.showCurrentMilestone();
    }

    showCurrentMilestone() {
        const worksheetData = this.worksheetData.module1;
        const milestone = worksheetData.milestones[this.currentMilestone - 1];
        
        if (!milestone) return;

        // プログレスバー更新
        const progress = (this.currentMilestone / worksheetData.milestones.length) * 100;
        document.getElementById('worksheet-progress-bar').style.width = `${progress}%`;
        document.getElementById('current-milestone').textContent = this.currentMilestone;

        // コンテンツ表示
        const container = document.getElementById('worksheet-content');
        container.innerHTML = `
            <div class="milestone-container fade-in-up">
                <div class="mb-6">
                    <h4 class="text-2xl font-bold text-gray-800 mb-2">${milestone.title}</h4>
                    <h5 class="text-lg text-purple-600 font-semibold mb-3">${milestone.subtitle}</h5>
                    ${milestone.description ? `
                        <p class="text-gray-600 mb-4">${milestone.description}</p>
                    ` : ''}
                </div>

                <div class="space-y-6">
                    ${milestone.questions.map((question, index) => `
                        <div class="question-block bg-gray-50 rounded-lg p-6">
                            <label class="block text-gray-800 font-medium mb-3" for="${question.id}">
                                ${question.text}
                            </label>
                            ${question.example ? `
                                <div class="bg-blue-50 border-l-4 border-blue-400 p-3 mb-3">
                                    <p class="text-blue-700 text-sm">
                                        <strong>例：</strong> ${question.example}
                                    </p>
                                </div>
                            ` : ''}
                            <textarea 
                                id="${question.id}" 
                                name="${question.id}"
                                rows="6" 
                                class="w-full p-4 border border-gray-300 rounded-lg resize-y focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="${question.placeholder}"
                            >${this.worksheetAnswers[question.id] || ''}</textarea>
                            <div class="mt-2 text-sm text-gray-500">
                                <i class="fas fa-lightbulb mr-1"></i>
                                じっくり考えて、率直な気持ちを書いてください
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="mt-8 p-4 bg-green-50 rounded-lg">
                    <p class="text-green-800 text-sm">
                        <i class="fas fa-info-circle mr-2"></i>
                        <strong>重要：</strong> これらの質問に対する回答から、今からのアナタのクリエイションは始まっていきます
                    </p>
                </div>
            </div>
        `;

        // ナビゲーションボタンの状態更新
        document.getElementById('worksheet-back-btn').disabled = this.currentMilestone === 1;
        const nextBtn = document.getElementById('worksheet-next-btn');
        
        if (this.currentMilestone === worksheetData.milestones.length) {
            nextBtn.innerHTML = '<i class="fas fa-check mr-2"></i>完了する';
            nextBtn.className = 'bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors';
        } else {
            nextBtn.innerHTML = '<i class="fas fa-arrow-right mr-2"></i>次のマイルストーン';
            nextBtn.className = 'bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors';
        }

        // 自動保存機能
        setTimeout(() => {
            milestone.questions.forEach(question => {
                const textarea = document.getElementById(question.id);
                if (textarea) {
                    textarea.addEventListener('input', () => {
                        this.worksheetAnswers[question.id] = textarea.value;
                    });
                }
            });
        }, 100);
    }

    previousMilestone() {
        // Stage2プレビューモードの場合
        if (typeof this.currentStage2Section !== 'undefined') {
            if (this.currentStage2Section > 0) {
                this.saveStage2CurrentAnswers();
                this.currentStage2Section--;
                this.showStage2Content();
            }
            return;
        }
        
        // Stage1モード
        if (this.currentMilestone > 1) {
            this.saveCurrentAnswers();
            this.currentMilestone--;
            this.showCurrentMilestone();
        }
    }

    nextMilestone() {
        // Stage2プレビューモードの場合
        if (typeof this.currentStage2Section !== 'undefined') {
            this.saveStage2CurrentAnswers();
            const sections = this.worksheetData.stage2_preview.sections;
            
            if (this.currentStage2Section < sections.length - 1) {
                this.currentStage2Section++;
                this.showStage2Content();
            } else {
                this.completeStage2Preview();
            }
            return;
        }
        
        // Stage1モード
        const worksheetData = this.worksheetData.module1;
        this.saveCurrentAnswers();
        
        if (this.currentMilestone < worksheetData.milestones.length) {
            this.currentMilestone++;
            this.showCurrentMilestone();
        } else {
            // ワークシート完了
            this.completeWorksheet();
        }
    }
    
    saveStage2CurrentAnswers() {
        const section = this.worksheetData.stage2_preview.sections[this.currentStage2Section];
        
        if (section.questions) {
            section.questions.forEach(question => {
                const textarea = document.getElementById(question.id);
                if (textarea) {
                    this.stage2Answers[question.id] = textarea.value;
                }
            });
        } else if (section.questionGroups) {
            section.questionGroups.forEach(group => {
                group.questions.forEach(question => {
                    const textarea = document.getElementById(question.id);
                    if (textarea) {
                        this.stage2Answers[question.id] = textarea.value;
                    }
                });
            });
        }
    }

    saveCurrentAnswers() {
        const currentMilestone = this.worksheetData.module1.milestones[this.currentMilestone - 1];
        currentMilestone.questions.forEach(question => {
            const textarea = document.getElementById(question.id);
            if (textarea) {
                this.worksheetAnswers[question.id] = textarea.value;
            }
        });
    }

    async saveWorksheetProgress() {
        // Stage2プレビューモードの場合
        if (typeof this.currentStage2Section !== 'undefined') {
            this.saveStage2CurrentAnswers();
        } else {
            // Stage1モード
            this.saveCurrentAnswers();
        }
        
        try {
            // 実際の保存処理（デモ版では省略）
            const saveBtn = document.getElementById('worksheet-save-btn');
            const originalText = saveBtn.innerHTML;
            
            saveBtn.innerHTML = '<div class="loading"></div> 保存中...';
            saveBtn.disabled = true;
            
            // デモ用の遅延
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            saveBtn.innerHTML = '<i class="fas fa-check mr-2"></i>保存完了';
            setTimeout(() => {
                saveBtn.innerHTML = originalText;
                saveBtn.disabled = false;
            }, 2000);
            
            console.log('ワークシート保存:', this.worksheetAnswers);
        } catch (error) {
            console.error('保存エラー:', error);
            this.showError('保存に失敗しました。もう一度お試しください。');
        }
    }

    completeWorksheet() {
        const answeredCount = Object.keys(this.worksheetAnswers).filter(key => 
            this.worksheetAnswers[key] && this.worksheetAnswers[key].trim() !== ''
        ).length;
        
        const totalQuestions = this.worksheetData.module1.milestones.reduce(
            (total, milestone) => total + milestone.questions.length, 0
        );

        // Stage2プレビューへの遷移を提案
        this.showStage1CompletionModal(answeredCount, totalQuestions);
    }

    showStage1CompletionModal(answeredCount, totalQuestions) {
        // Stage1完了モーダルを表示
        const modalHTML = `
            <div id="completion-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in-up" style="animation: fadeIn 0.3s ease-out;">
                <div class="bg-white rounded-2xl shadow-2xl max-w-2xl mx-4 p-8">
                    <div class="text-center">
                        <div class="stage-1 stage-icon mx-auto mb-4">
                            <i class="fas fa-check text-3xl"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800 mb-4">
                            🎉 Stage1 完了おめでとうございます！
                        </h3>
                        <p class="text-lg text-gray-600 mb-2">
                            回答済み質問: <span class="font-bold text-purple-600">${answeredCount}/${totalQuestions}</span>
                        </p>
                        <p class="text-gray-600 mb-6">
                            素晴らしい自己分析でした。<br>
                            あなたのクリエイションに対する理解が深まりました。
                        </p>
                        
                        <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
                            <h4 class="text-xl font-semibold text-gray-800 mb-3">
                                🚀 次のステップへ
                            </h4>
                            <p class="text-gray-700 mb-4">
                                Stage2「Direction（テーマを決める）」の一部を<br>
                                <strong class="text-purple-600">特別に体験</strong>してみませんか？
                            </p>
                            <div class="text-left space-y-2 text-sm">
                                <div class="flex items-start">
                                    <i class="fas fa-heart text-pink-500 mr-3 mt-1"></i>
                                    <span class="text-gray-600"><strong>Muse（理想の女性像）</strong>の明確化</span>
                                </div>
                                <div class="flex items-start">
                                    <i class="fas fa-lightbulb text-yellow-500 mr-3 mt-1"></i>
                                    <span class="text-gray-600"><strong>着想フレームワーク</strong>でテーマ発見のヒント</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="space-y-3">
                            <button id="continue-to-stage2-btn" class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">
                                <i class="fas fa-arrow-right mr-2"></i>
                                Stage2プレビューを体験する
                            </button>
                            <button id="finish-stage1-btn" class="w-full bg-gray-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                                今は終了する
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // イベントリスナー追加
        document.getElementById('continue-to-stage2-btn').addEventListener('click', () => {
            document.getElementById('completion-modal').remove();
            this.showStage2Preview();
        });
        
        document.getElementById('finish-stage1-btn').addEventListener('click', () => {
            document.getElementById('completion-modal').remove();
            this.markModuleComplete();
        });
    }

    showStage2Preview() {
        this.currentStage2Section = 0;
        this.stage2Answers = {};
        this.showSection('worksheet-section');
        this.showStage2Content();
    }

    showStage2Content() {
        const stage2Data = this.worksheetData.stage2_preview;
        const sections = stage2Data.sections;
        const currentSection = sections[this.currentStage2Section];
        
        if (!currentSection) {
            this.completeStage2Preview();
            return;
        }

        // プログレスバー更新
        const progress = ((this.currentStage2Section + 1) / sections.length) * 100;
        document.getElementById('worksheet-progress-bar').style.width = `${progress}%`;
        document.getElementById('current-milestone').textContent = this.currentStage2Section + 1;
        
        // ヘッダー更新
        document.querySelector('#worksheet-section h3').textContent = stage2Data.title;
        document.querySelector('#worksheet-section p').textContent = stage2Data.description;
        
        // コンテンツ表示
        const container = document.getElementById('worksheet-content');
        
        if (currentSection.questions) {
            // Museセクション
            container.innerHTML = `
                <div class="milestone-container fade-in-up">
                    <div class="mb-6">
                        <h4 class="text-2xl font-bold text-gray-800 mb-2">${currentSection.title}</h4>
                        <h5 class="text-lg text-pink-600 font-semibold mb-3">${currentSection.subtitle}</h5>
                        <p class="text-gray-600 mb-4 bg-pink-50 p-4 rounded-lg border-l-4 border-pink-400">
                            ${currentSection.description}
                        </p>
                    </div>

                    <div class="space-y-6">
                        ${currentSection.questions.map((question, index) => `
                            <div class="question-block bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-6 border-2 border-pink-200">
                                <label class="block text-gray-800 font-medium mb-3" for="${question.id}">
                                    <span class="question-number">${index + 1}</span>
                                    ${question.text}
                                </label>
                                ${question.example ? `
                                    <div class="bg-white border-l-4 border-purple-400 p-3 mb-3">
                                        <p class="text-purple-700 text-sm">
                                            <strong>💡 例：</strong> ${question.example}
                                        </p>
                                    </div>
                                ` : ''}
                                <textarea 
                                    id="${question.id}" 
                                    name="${question.id}"
                                    rows="${question.rows || 5}" 
                                    class="w-full p-4 border-2 border-pink-200 rounded-lg resize-y focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                    placeholder="${question.placeholder}"
                                >${this.stage2Answers[question.id] || ''}</textarea>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (currentSection.questionGroups) {
            // 着想セクション
            container.innerHTML = `
                <div class="milestone-container fade-in-up">
                    <div class="mb-6">
                        <h4 class="text-2xl font-bold text-gray-800 mb-2">${currentSection.title}</h4>
                        <h5 class="text-lg text-yellow-600 font-semibold mb-3">${currentSection.subtitle}</h5>
                        <p class="text-gray-600 mb-4 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                            ${currentSection.description}
                        </p>
                    </div>

                    ${currentSection.questionGroups.map(group => `
                        <div class="mb-8 bg-white rounded-xl p-6 shadow-md">
                            <h6 class="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-yellow-300">
                                ${group.groupTitle}
                            </h6>
                            <div class="space-y-6">
                                ${group.questions.map((question, index) => `
                                    <div class="question-block bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-6 border-2 border-yellow-200">
                                        <label class="block text-gray-800 font-medium mb-3" for="${question.id}">
                                            <span class="inline-block bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">${question.number}</span>
                                            ${question.text}
                                        </label>
                                        <textarea 
                                            id="${question.id}" 
                                            name="${question.id}"
                                            rows="${question.rows || 5}" 
                                            class="w-full p-4 border-2 border-yellow-200 rounded-lg resize-y focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                            placeholder="${question.placeholder}"
                                        >${this.stage2Answers[question.id] || ''}</textarea>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        // 自動保存機能を追加
        this.setupStage2AutoSave(currentSection);
        
        // ナビゲーションボタンの状態更新
        document.getElementById('worksheet-back-btn').disabled = this.currentStage2Section === 0;
        const nextBtn = document.getElementById('worksheet-next-btn');
        
        if (this.currentStage2Section === sections.length - 1) {
            nextBtn.innerHTML = '<i class="fas fa-flag-checkered mr-2"></i>プレビュー完了';
            nextBtn.className = 'bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors';
        } else {
            nextBtn.innerHTML = '<i class="fas fa-arrow-right mr-2"></i>次のセクション';
            nextBtn.className = 'bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors';
        }
    }

    setupStage2AutoSave(section) {
        setTimeout(() => {
            if (section.questions) {
                section.questions.forEach(question => {
                    const textarea = document.getElementById(question.id);
                    if (textarea) {
                        textarea.addEventListener('input', () => {
                            this.stage2Answers[question.id] = textarea.value;
                        });
                    }
                });
            } else if (section.questionGroups) {
                section.questionGroups.forEach(group => {
                    group.questions.forEach(question => {
                        const textarea = document.getElementById(question.id);
                        if (textarea) {
                            textarea.addEventListener('input', () => {
                                this.stage2Answers[question.id] = textarea.value;
                            });
                        }
                    });
                });
            }
        }, 100);
    }

    completeStage2Preview() {
        const answeredCount = Object.keys(this.stage2Answers).filter(key => 
            this.stage2Answers[key] && this.stage2Answers[key].trim() !== ''
        ).length;
        
        // Stage2プレビュー完了モーダル
        const modalHTML = `
            <div id="stage2-completion-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-2xl mx-4 p-8">
                    <div class="text-center">
                        <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-star text-4xl text-white"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800 mb-4">
                            🎊 Stage2プレビュー完了！
                        </h3>
                        <p class="text-lg text-gray-600 mb-6">
                            回答いただいた質問: <span class="font-bold text-purple-600">${answeredCount}問</span><br>
                            素晴らしい着想と方向性が見えてきましたね！
                        </p>
                        
                        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 text-left">
                            <h4 class="text-lg font-semibold text-gray-800 mb-3">
                                📚 本格的なCreation Processで学べること
                            </h4>
                            <ul class="space-y-2 text-sm text-gray-700">
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                                    <span>Stage2完全版：テーマ決定の全プロセス</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                                    <span>Stage3：テーマの深掘りとマップ作成</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                                    <span>Stage4：デザイン理論と実践</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                                    <span>Stage5：撮影準備と実施</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                                    <span>個別フィードバック＆コミュニティ</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div class="space-y-3">
                            <button id="inquire-course-btn" class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">
                                <i class="fas fa-graduation-cap mr-2"></i>
                                本講座について問い合わせる
                            </button>
                            <button id="back-to-home-btn" class="w-full bg-gray-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                                <i class="fas fa-home mr-2"></i>
                                トップに戻る
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('inquire-course-btn').addEventListener('click', () => {
            alert('本講座への問い合わせ機能は準備中です。\n\n※実際の運用時には問い合わせフォームやメールリンクを設定してください。');
        });
        
        document.getElementById('back-to-home-btn').addEventListener('click', () => {
            document.getElementById('stage2-completion-modal').remove();
            this.showSection('welcome-section');
        });
    }

    showError(message) {
        alert(`エラー: ${message}`);
    }

    // ユーティリティメソッド
    formatDateTime(timestamp) {
        return new Date(timestamp).toLocaleString('ja-JP');
    }

    animateElement(element, animationClass) {
        element.classList.add(animationClass);
        setTimeout(() => {
            element.classList.remove(animationClass);
        }, 600);
    }
}

// アプリケーション初期化
document.addEventListener('DOMContentLoaded', () => {
    new CreationProcessApp();
});

// Service Worker登録（PWA対応）
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}