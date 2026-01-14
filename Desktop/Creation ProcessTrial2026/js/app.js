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
        
        // ユーザーID管理
        this.userId = this.getUserId();
        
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
                        subtitle: "クリエイション（創作）を始めた理由を確認した事はありますか？",
                        description: "以下の質問に答える事をスタートラインに自分に向き合って頂きます。",
                        questions: [
                            {
                                id: "q1_1",
                                text: "クリエイション（創作）を始めた理由は何ですか？　何故始めたのですか？キッカケは何ですか？",
                                type: "long_text",
                                placeholder: "あなたがクリエイション（創作）を始めたきっかけについて詳しく教えてください..."
                            },
                            {
                                id: "q1_2", 
                                text: "クリエイション（創作）は好きですか？　どれくらい好きですか？　同じくらい好きな物は何ですか？",
                                type: "long_text",
                                placeholder: "クリエイション（創作）への愛情の度合いと、同程度に好きなものについて教えてください..."
                            }
                        ]
                    },
                    {
                        id: 2,
                        title: "マイルストーン②",
                        subtitle: "クリエイション（創作）を通して目指す目標とは何ですか？",
                        description: "",
                        questions: [
                            {
                                id: "q2_1",
                                text: "アナタにとってクリエイション（創作）の目的はなんですか？抽象的な物を含め、より具体的な物も書いてください",
                                type: "long_text",
                                placeholder: "例）抽象：自分が感動したいから　　具体：世界で有名になりたい",
                                example: "抽象：自分が感動したいから　　具体：世界で有名になりたい"
                            },
                            {
                                id: "q2_2",
                                text: "アナタにとってクリエイション（創作）とは何ですか？",
                                type: "long_text",
                                placeholder: "クリエイション（創作）があなたにとってどのような意味を持つのか教えてください..."
                            }
                        ]
                    },
                    {
                        id: 3,
                        title: "マイルストーン③",
                        subtitle: "クリエイション（創作）で成し遂げたい事柄はありますか？",
                        description: "",
                        questions: [
                            {
                                id: "q3_1",
                                text: "クリエイション（創作）で達成したい事はなんですか？",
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
                                text: "一貫したコンセプトをもってクリエイション（創作）をしてますか？具体的に言語化できれば記入してください",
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
                description: "Stage1で自己認識を深めたあなたへ。次はクリエイション（創作）の方向性を定めるステップです。",
                sections: [
                    {
                        id: "muse",
                        title: "マイルストーン① - Muse（理想の女性像）",
                        subtitle: "museはきまっていますか？",
                        description: "museとは創作をする上での理想の対象像の事を言います。美容師のクリエイション（創作）で難関の1つがモデルファーストである事は周知の事実。理想の人間像を持つ事はクリエイション（創作）にとって大きな指針の1つです。",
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
                        description: "テーマを決める事は得意ですか？もしかしたら苦手かもしれませんね？\nでも大丈夫！ここではテーマを決めるための前準備である【着想】についてアナタを整えていきます。このアクションは着想を得る為のフレームワークに相当します。この「考え方」や「モノの視点の角度の付け方」が身に付けば苦手意識がある（かもしれない）テーマ決めも辛くなくなります。テーマの深堀にも大きく役立ちます。　　「考え方」や「視点の角度の付け方」が好きと嫌いの二種類あり、それぞれに対しての設問があります。結構な量になりますが無料版では３分の１の量にしていますので、まずは気軽に取り組んでください。\n\n下記の質問に簡潔に答えてください。これまでの回答に重複する部分が出てきてもokです。",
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
                                        text: "質問7の音楽ジャンルで有名な歌い手、もしくはグループをリサーチして一つ書き出してください",
                                        type: "long_text",
                                        placeholder: "例: ○○（アーティスト名）",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_7_4",
                                        number: "質問7-4",
                                        text: "アナタはその歌い手/グループプロデューサーです。どうプロデュースする？",
                                        type: "long_text",
                                        placeholder: "例）チベットの神聖な山奥でＭＶ撮影をして配信\n例）水中ライブ♪",
                                        rows: 4
                                    }
                                ]
                            },
                            {
                                id: "inspiration_8",
                                groupTitle: "8 着想＞嫌いな映画",
                                description: "",
                                questions: [
                                    {
                                        id: "inspiration_8_0",
                                        number: "質問8",
                                        text: "嫌い・苦手・あまり関心の無い映画ジャンルは何？具体的に嫌いな映画のタイトルは？",
                                        type: "long_text",
                                        placeholder: "嫌いな映画ジャンルと具体的なタイトルを書いてください...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_8_1",
                                        number: "質問8-1",
                                        text: "アナタが「嫌い・苦手・あまり関心の無い」映画のタイトルを一つ上げてください",
                                        type: "long_text",
                                        placeholder: "映画タイトルを一つ書いてください...",
                                        rows: 2
                                    },
                                    {
                                        id: "inspiration_8_2",
                                        number: "質問8-2",
                                        text: "その映画を見た時どんな感情がうまれますか？(見てない場合はどんな感情が生まれそうか想像して下さい)",
                                        type: "long_text",
                                        placeholder: "その映画を見た時の感情を書いてください...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_8_3",
                                        number: "質問8-3",
                                        text: "好きな映画ジャンルと対比して苦手なジャンルの映画には何が欠けていると感じますか？または逆に何が過剰だとおもいますか？",
                                        type: "long_text",
                                        placeholder: "例）人間味を欠いたグロテスクなシーンが過剰",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_8_4",
                                        number: "質問8-4",
                                        text: "その映画ジャンルを好きになる可能性があるとしたら、どんな工夫や要素が加われば興味関心をもてそうですか？",
                                        type: "long_text",
                                        placeholder: "どんな要素があれば興味を持てそうか...",
                                        rows: 4
                                    }
                                ]
                            },
                            {
                                id: "inspiration_9",
                                groupTitle: "9 着想＞自分が好きになれそうにない職業",
                                description: "(すべての仕事が尊いものではありまが、ここではその感情を一度横に置きシンプルかつ勝手な思い込みでそう感じる仕事名を上げてください＞最後の質問でポジティブに変換していきます)",
                                questions: [
                                    {
                                        id: "inspiration_9_0",
                                        number: "質問9",
                                        text: "好きになれそうにない職業はなんですか？",
                                        type: "long_text",
                                        placeholder: "職業名を書いてください...",
                                        rows: 3
                                    },
                                    {
                                        id: "inspiration_9_1",
                                        number: "質問9-1",
                                        text: "何故好きになれそうにありませんか？どの部分が嫌いだとかんじますか？",
                                        type: "long_text",
                                        placeholder: "例）民間の配達員　人との関りが無さそう\n例）工事現場の交通誘導の人　　しんどそう/暇そう",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_9_2",
                                        number: "質問9-2",
                                        text: "その職業にあなたが一生就いたとしたら、今、瞬間的にどんな感情がうまれましたか？",
                                        type: "long_text",
                                        placeholder: "瞬間的に湧いた感情を書いてください...",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_9_3",
                                        number: "質問9-3",
                                        text: "その職業には、自分の価値観や理想と反する部分がありますか？あるとしたらどんな点ですか？",
                                        type: "long_text",
                                        placeholder: "例）自由度が少なすぎる",
                                        rows: 4
                                    },
                                    {
                                        id: "inspiration_9_4",
                                        number: "質問9-4",
                                        text: "その職業にも自分が見落としている「良い部分」や「やりがい」があるとしたら、それはどんな点だと思いますか？",
                                        type: "long_text",
                                        placeholder: "その職業の良い部分を想像して書いてください...",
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
            // 保存された回答を復元（最優先）
            await this.loadAnswersFromDatabase();
            
            // データベースからデータを読み込み
            await this.loadData();
            
            // イベントリスナーを設定
            this.setupEventListeners();
            
            // 初期画面を表示
            this.showSection('welcome-section');
            
            // DOMが完全に読み込まれるまで待機してから保存データチェック
            setTimeout(() => {
                console.log('🔍 保存データチェック開始...');
                this.checkSavedProgress();
            }, 300);
        } catch (error) {
            console.error('初期化エラー:', error);
            // エラーがあってもボタン表示を試みる
            setTimeout(() => {
                console.log('🔍 エラー後も保存データチェック実行...');
                this.checkSavedProgress();
            }, 300);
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
            // 保存データがあればボタンを表示
            this.checkSavedProgress();
        });

        // 診断開始ボタン
        document.getElementById('start-diagnosis-btn').addEventListener('click', () => {
            this.startDiagnosis();
        });

        // 続きから再開ボタン
        document.getElementById('resume-btn').addEventListener('click', () => {
            console.log('🎯 再開ボタンがクリックされました');
            this.resumeFromSavedData();
        });

        // 無料版では診断やり直し・結果画面は使用しない

        // 結果に戻るボタン → ロードマップに戻る
        document.getElementById('back-to-result-btn').addEventListener('click', () => {
            this.showSection('roadmap-section');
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
            this.showSection('roadmap-section');
        });

        // ロードマップからの問い合わせボタン（上部）
        const inquireFromTopBtn = document.getElementById('inquire-from-top-btn');
        if (inquireFromTopBtn) {
            inquireFromTopBtn.addEventListener('click', () => {
                this.showInquiryForm();
            });
        }

        // ロードマップからの問い合わせボタン（下部）
        const inquireBtn = document.getElementById('inquire-full-course-btn');
        if (inquireBtn) {
            inquireBtn.addEventListener('click', () => {
                this.showInquiryForm();
            });
        }

        // ロードマップからトップに戻る
        const backHomeBtn = document.getElementById('back-to-home-final-btn');
        if (backHomeBtn) {
            backHomeBtn.addEventListener('click', () => {
                this.showSection('welcome-section');
            });
        }
    }
    
    showInquiryForm() {
        // トラッキング: 問い合わせフォーム表示
        this.trackEvent('inquiry_form_viewed', {
            timestamp: new Date().toISOString()
        });
        
        this.showSection('inquiry-section');
        this.setupInquiryForm();
    }
    
    setupInquiryForm() {
        const form = document.getElementById('inquiry-form');
        const backBtn = document.getElementById('inquiry-back-btn');
        const submitBtn = document.getElementById('inquiry-submit-btn');
        
        // 戻るボタン
        backBtn.onclick = () => {
            this.showRoadmap();
        };
        
        // フォーム送信（FormSubmit使用）
        // FormSubmitが自動的に処理するため、カスタム処理は不要
        // ただし、データベース保存とトラッキングは残す
        form.onsubmit = async (e) => {
            // FormSubmitに送信させつつ、データベースにも保存
            const formData = new FormData(form);
            const inquiryData = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone') || '',
                instagram: formData.get('instagram') ? '@' + formData.get('instagram') : '',
                inquiry_type: formData.get('inquiry_type'),
                message: formData.get('message'),
                session_id: this.getSessionId(),
                status: 'new',
                submitted_at: new Date().toISOString()
            };
            
            try {
                // データベースに保存
                await fetch('tables/inquiries', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(inquiryData)
                });
                
                // トラッキング
                this.trackEvent('inquiry_submitted', {
                    inquiry_type: inquiryData.inquiry_type,
                    timestamp: new Date().toISOString()
                });
            } catch (error) {
                console.error('データベース保存エラー:', error);
            }
            
            // FormSubmitに送信を任せる（フォームは通常通り送信される）
        };
    }
    
    async submitInquiry(form) {
        const submitBtn = document.getElementById('inquiry-submit-btn');
        const originalText = submitBtn.innerHTML;
        
        try {
            // ボタンを無効化
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<div class="loading"></div> 送信中...';
            
            // フォームデータを取得
            const formData = new FormData(form);
            const inquiryData = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone') || '',
                instagram: formData.get('instagram') ? '@' + formData.get('instagram') : '',
                inquiry_type: formData.get('inquiry_type'),
                message: formData.get('message'),
                session_id: this.getSessionId(),
                status: 'new',
                submitted_at: new Date().toISOString()
            };
            
            // データベースに保存
            const response = await fetch('tables/inquiries', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(inquiryData)
            });
            
            if (!response.ok) {
                throw new Error('送信に失敗しました');
            }
            
            const result = await response.json();
            console.log('問い合わせ送信成功:', result);
            
            // トラッキング: 問い合わせ送信完了
            this.trackEvent('inquiry_submitted', {
                inquiry_type: inquiryData.inquiry_type,
                has_phone: !!inquiryData.phone,
                has_instagram: !!inquiryData.instagram,
                timestamp: new Date().toISOString()
            });
            
            // メール送信
            await this.sendInquiryEmails(inquiryData);
            
            // 成功メッセージを表示
            this.showInquirySuccess(inquiryData);
            
            // フォームをリセット
            form.reset();
            
        } catch (error) {
            console.error('問い合わせ送信エラー:', error);
            alert('送信に失敗しました。もう一度お試しください。');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }
    
    async sendInquiryEmails(inquiryData) {
        try {
            // ユーザー宛確認メール
            const confirmationEmail = window.EmailTemplates.inquiryConfirmation(inquiryData);
            
            // 管理者宛通知メール
            const notificationEmail = window.EmailTemplates.inquiryNotification(inquiryData);
            
            console.log('📧 メール送信開始...');
            
            // Netlify Functions 経由でメール送信
            const response = await fetch('/.netlify/functions/send-email', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    to_user: {
                        email: inquiryData.email,
                        subject: confirmationEmail.subject,
                        html: confirmationEmail.html,
                        text: confirmationEmail.text
                    },
                    to_admin: {
                        email: 'creation-process.01@gmail.com', // 問い合わせ通知を受け取るメールアドレス
                        subject: notificationEmail.subject,
                        html: notificationEmail.html,
                        text: notificationEmail.text
                    }
                })
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('✅ メール送信成功:', result);
                
                // トラッキング: メール送信成功
                this.trackEvent('emails_sent', {
                    recipient: inquiryData.email,
                    types: ['confirmation', 'notification'],
                    timestamp: new Date().toISOString()
                });
            } else {
                console.error('❌ メール送信失敗:', result.error);
            }
            
        } catch (error) {
            console.error('メール送信エラー:', error);
            // エラーが発生してもユーザーの送信は成功扱いにする
            // （データベースには保存済み）
        }
    }
    
    showInquirySuccess(inquiryData) {
        const modalHTML = `
            <div id="inquiry-success-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-lg mx-4 p-8">
                    <div class="text-center">
                        <div class="w-20 h-20 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center">
                            <i class="fas fa-check text-4xl text-white"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-4">
                            送信完了しました！
                        </h3>
                        <p class="text-gray-600 mb-6">
                            <strong>${inquiryData.name}</strong> 様<br>
                            お問い合わせありがとうございます。<br><br>
                            <span class="text-purple-600 font-semibold">${inquiryData.email}</span><br>
                            宛に確認メールをお送りしました。<br><br>
                            24時間以内にご返信いたしますので、<br>
                            しばらくお待ちください。
                        </p>
                        
                        <div class="bg-blue-50 rounded-lg p-4 mb-6 text-left text-sm">
                            <p class="text-blue-800">
                                <i class="fas fa-info-circle mr-2"></i>
                                <strong>次のステップ</strong>
                            </p>
                            <ul class="mt-2 space-y-1 text-blue-700 ml-6">
                                <li>• メールをご確認ください</li>
                                <li>• 迷惑メールフォルダもご確認ください</li>
                                <li>• 返信をお待ちください</li>
                            </ul>
                        </div>
                        
                        <button id="close-success-modal-btn"
                            class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
                            閉じる
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('close-success-modal-btn').addEventListener('click', () => {
            document.getElementById('inquiry-success-modal').remove();
            this.showSection('welcome-section');
        });
    }

    showSection(sectionId) {
        // 全セクションを非表示
        const sections = ['welcome-section', 'diagnosis-section', 'result-section', 'roadmap-section', 'module-detail-section', 'worksheet-section', 'inquiry-section'];
        sections.forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });

        // 指定されたセクションを表示
        document.getElementById(sectionId).classList.remove('hidden');
        
        // アニメーション効果
        document.getElementById(sectionId).classList.add('fade-in-up');
        
        // ページトップにスクロール
        window.scrollTo(0, 0);
        
        // ロードマップ表示時のイベントリスナー再設定
        if (sectionId === 'roadmap-section') {
            setTimeout(() => {
                const inquireBtn = document.getElementById('inquire-full-course-btn');
                if (inquireBtn) {
                    inquireBtn.addEventListener('click', () => {
                        this.showInquiryForm();
                    });
                }

                const backHomeBtn = document.getElementById('back-to-home-final-btn');
                if (backHomeBtn) {
                    backHomeBtn.addEventListener('click', () => {
                        this.showSection('welcome-section');
                    });
                }
            }, 100);
        }
    }

    startDiagnosis() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        
        // トラッキング: 診断開始
        this.trackEvent('diagnosis_started', {
            timestamp: new Date().toISOString()
        });
        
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
        // トラッキング: 診断完了
        this.trackEvent('diagnosis_completed', {
            total_questions: this.questions.length,
            answers: this.answers,
            timestamp: new Date().toISOString()
        });
        
        // 無料版：診断完了後に直接Foundationワークシートへ
        this.showDiagnosisComplete();
    }
    
    showDiagnosisComplete() {
        // 診断完了メッセージを表示してからFoundationへ
        const modalHTML = `
            <div id="diagnosis-complete-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in-up">
                <div class="bg-white rounded-2xl shadow-2xl max-w-xl mx-4 p-8">
                    <div class="text-center">
                        <div class="w-16 h-16 mx-auto mb-4 bg-purple-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-check text-3xl text-white"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800 mb-4">
                            診断完了
                        </h3>
                        <p class="text-gray-600 mb-6">
                            それでは、創作プロセスの基礎から<br>
                            一緒に始めていきましょう。
                        </p>
                        <button id="start-foundation-btn" class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">
                            <i class="fas fa-arrow-right mr-2"></i>
                            Foundation（基礎）を始める
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('start-foundation-btn').addEventListener('click', () => {
            document.getElementById('diagnosis-complete-modal').remove();
            this.startWorksheet();
        });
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
        // トラッキング: ロードマップ表示
        this.trackEvent('roadmap_viewed', {
            timestamp: new Date().toISOString()
        });
        
        this.showSection('roadmap-section');
        
        const container = document.getElementById('roadmap-container');
        
        // ステージを昇順にソート
        const sortedStages = [...this.stages].sort((a, b) => a.stage_number - b.stage_number);
        
        container.innerHTML = sortedStages.map(stage => {
            let stageModules = this.modules.filter(m => m.stage_id === stage.id);
            
            // Stage 2の場合、モジュールの順序を入れ替え（体験版用）
            if (stage.stage_number === 2) {
                stageModules = stageModules.sort((a, b) => {
                    // 優先順位を数値で設定
                    const getPriority = (module) => {
                        if (module.title.includes('ストーリー') || module.title.includes('メッセージ')) {
                            return 1; // 「ストーリー・メッセージ」→ 1番目
                        } else if (module.title.includes('Muse') || module.title.includes('ミューズ')) {
                            return 2; // 「Muse」→ 2番目
                        } else if (module.title.includes('テーマ')) {
                            return 3; // 「テーマの決め方」→ 3番目
                        }
                        return 999; // その他
                    };
                    
                    return getPriority(a) - getPriority(b);
                });
            }
            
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
                                        ${stageModules.map(module => {
                                            // モジュール名の上書き（体験版用）
                                            let displayTitle = module.title;
                                            
                                            // タイトルベースで判定（より確実）
                                            if (module.title.includes('ストーリー') || module.title.includes('メッセージ')) {
                                                displayTitle = '着想を得る方法（2方向からのアプローチ）';
                                            } else if (module.title.includes('テーマの決め方')) {
                                                displayTitle = '違和感から得る自分への問いかけ';
                                            }
                                            
                                            return `
                                                <div class="bg-white border border-gray-200 rounded-lg p-3 hover:border-purple-300 transition-colors cursor-pointer" data-module-id="${module.id}">
                                                    <div class="flex items-center justify-between">
                                                        <span class="font-medium text-gray-800">${displayTitle}</span>
                                                        <span class="text-xs text-gray-500">${this.getDifficultyLabel(module.difficulty)}</span>
                                                    </div>
                                                </div>
                                            `;
                                        }).join('')}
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

        // モジュール名の上書き（体験版用）
        let displayTitle = module.title;
        
        // タイトルベースで判定（より確実）
        if (module.title.includes('ストーリー') || module.title.includes('メッセージ')) {
            displayTitle = '着想を得る方法（2方向からのアプローチ）';
        } else if (module.title.includes('テーマの決め方')) {
            displayTitle = '違和感から得る自分への問いかけ';
        }

        this.showSection('module-detail-section');
        
        const container = document.getElementById('module-detail-content');
        container.innerHTML = `
            <div class="text-center mb-8">
                <div class="${stage.color} stage-icon mx-auto">
                    <span class="font-bold">${stage.stage_number}</span>
                </div>
                <h3 class="text-3xl font-bold text-gray-800 mb-2">${displayTitle}</h3>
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
                
                ${this.renderUserAnswers(moduleId, stage)}
            </div>
        `;

        // 現在のモジュールIDを保存
        this.currentModuleId = moduleId;
    }

    markModuleComplete() {
        // 体験版：ロードマップに戻る
        this.showSection('roadmap-section');
    }

    // ワークシート関連メソッド
    startWorksheet() {
        this.currentMilestone = 1;
        
        // トラッキング: Foundation開始
        this.trackEvent('foundation_started', {
            timestamp: new Date().toISOString()
        });
        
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
                        <strong>重要：</strong> これらの質問に対する回答から、今からのアナタのクリエイション（創作）は始まっていきます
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
        
        // データベースに保存
        this.saveAnswersToDatabase('direction', this.stage2Answers);
    }

    saveCurrentAnswers() {
        const currentMilestone = this.worksheetData.module1.milestones[this.currentMilestone - 1];
        currentMilestone.questions.forEach(question => {
            const textarea = document.getElementById(question.id);
            if (textarea) {
                this.worksheetAnswers[question.id] = textarea.value;
            }
        });
        
        // データベースに保存
        this.saveAnswersToDatabase('foundation', this.worksheetAnswers);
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

        // トラッキング: Foundation完了
        this.trackEvent('foundation_completed', {
            answered_count: answeredCount,
            total_questions: totalQuestions,
            completion_rate: (answeredCount / totalQuestions * 100).toFixed(2) + '%',
            timestamp: new Date().toISOString()
        });

        // Stage2プレビューへの遷移を提案
        this.showStage1CompletionModal(answeredCount, totalQuestions);
    }

    showStage1CompletionModal(answeredCount, totalQuestions) {
        // Foundation完了モーダル（無料版）
        const modalHTML = `
            <div id="completion-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in-up">
                <div class="bg-white rounded-2xl shadow-2xl max-w-xl mx-4 p-8">
                    <div class="text-center">
                        <div class="stage-1 stage-icon mx-auto mb-4">
                            <i class="fas fa-check text-3xl"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800 mb-4">
                            🎉 Foundation 完了！
                        </h3>
                        <p class="text-lg text-gray-600 mb-8">
                            回答済み質問: <span class="font-bold text-purple-600">${answeredCount}/${totalQuestions}</span>
                        </p>
                        
                        <div class="bg-white rounded-xl p-8 mb-6 border-2 border-gray-200">
                            <div class="relative z-10">
                                <h4 class="text-2xl font-bold text-gray-800 mb-3">
                                    ✨ さらに自分を深めてみる？
                                </h4>
                                <p class="text-gray-700 mb-4">
                                    次は<strong class="text-pink-600">Direction（テーマを決める）</strong>で<br>
                                    あなたの創作の方向性を見つけましょう
                                </p>
                                <div class="flex items-center justify-center space-x-4 text-sm text-gray-600 mb-6">
                                    <div class="flex items-center">
                                        <i class="fas fa-heart text-pink-500 mr-2"></i>
                                        <span>Muse発見</span>
                                    </div>
                                    <div class="flex items-center">
                                        <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                                        <span>着想探求</span>
                                    </div>
                                </div>
                                
                                <button id="continue-to-direction-btn" class="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-4 rounded-lg text-lg font-bold hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 transition-all shadow-lg transform hover:scale-105 animate-pulse relative overflow-hidden group whitespace-nowrap">
                                    <span class="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                    <span class="absolute inset-0 bg-white opacity-20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
                                    <span class="relative z-10">
                                        <i class="fas fa-arrow-right mr-2 animate-bounce"></i>
                                        続けてDirectionを体験する
                                    </span>
                                </button>
                            </div>
                        </div>
                        
                        <div class="space-y-3">
                            <button id="finish-foundation-btn" class="w-full bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-500 transition-colors">
                                今は終了する
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // イベントリスナー追加（クリック行動を記録）
        document.getElementById('continue-to-direction-btn').addEventListener('click', () => {
            // 興味関心データを記録
            this.recordUserInterest('continued_to_direction', true);
            document.getElementById('completion-modal').remove();
            this.showStage2Preview();
        });
        
        document.getElementById('finish-foundation-btn').addEventListener('click', () => {
            // 興味関心データを記録
            this.recordUserInterest('continued_to_direction', false);
            document.getElementById('completion-modal').remove();
            this.showThankYouMessage();
        });
    }
    
    recordUserInterest(action, value) {
        // ユーザーの興味関心データを記録
        const eventData = {
            action: action,
            value: value,
            timestamp: new Date().toISOString()
        };
        
        // 統合トラッキングシステムに送信
        this.trackEvent('user_interest', eventData);
    }
    
    async trackEvent(eventType, eventData) {
        try {
            const analyticsData = {
                session_id: this.getSessionId(),
                event_type: eventType,
                event_data: JSON.stringify(eventData),
                user_agent: navigator.userAgent,
                ip_address: await this.getIPAddress(),
                referrer: document.referrer || 'direct',
                timestamp: new Date().toISOString()
            };
            
            console.log('📊 トラッキング:', eventType, eventData);
            
            // APIに送信
            const response = await fetch('tables/user_analytics', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(analyticsData)
            });
            
            if (response.ok) {
                console.log('✅ トラッキング成功');
            } else {
                console.warn('⚠️ トラッキング失敗');
            }
        } catch (error) {
            console.error('トラッキングエラー:', error);
        }
    }
    
    async getIPAddress() {
        try {
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            return data.ip;
        } catch (error) {
            return 'unknown';
        }
    }
    
    getSessionId() {
        // セッションIDを取得または生成
        let sessionId = sessionStorage.getItem('creation_process_session');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem('creation_process_session', sessionId);
        }
        return sessionId;
    }
    
    showThankYouMessage() {
        alert('ご参加ありがとうございました！\n\n今日学んだことを、ぜひあなたの創作活動に活かしてください。');
        this.showSection('welcome-section');
    }

    showStage2Preview() {
        this.currentStage2Section = 0;
        this.stage2Answers = {};
        
        // トラッキング: Direction開始
        this.trackEvent('direction_started', {
            timestamp: new Date().toISOString()
        });
        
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
                        <div class="text-gray-600 mb-4 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400 whitespace-pre-wrap">
                            ${currentSection.description}
                        </div>
                    </div>

                    ${currentSection.questionGroups.map(group => `
                        <div class="mb-8 bg-white rounded-xl p-6 shadow-md">
                            <h6 class="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-yellow-300">
                                ${group.groupTitle}
                            </h6>
                            <div class="space-y-6">
                                ${group.questions.map((question, index) => `
                                    <div class="question-block bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-6 border-2 border-yellow-300">
                                        <label class="block text-gray-800 font-medium mb-3" for="${question.id}">
                                            <span class="inline-block bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">${question.number}</span>
                                            ${question.text}
                                        </label>
                                        <textarea 
                                            id="${question.id}" 
                                            name="${question.id}"
                                            rows="${question.rows || 5}" 
                                            class="w-full p-4 border-2 border-yellow-300 rounded-lg resize-y focus:ring-2 focus:ring-yellow-500 focus:border-transparent bg-white"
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
        const backBtn = document.getElementById('worksheet-back-btn');
        if (this.currentStage2Section === 0) {
            // Museセクション（最初）では戻るボタンを完全に非表示
            backBtn.style.display = 'none';
        } else {
            // それ以外のセクションでは表示
            backBtn.style.display = 'inline-flex';
            backBtn.disabled = false;
        }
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
        
        // トラッキング: Direction完了
        this.trackEvent('direction_completed', {
            answered_count: answeredCount,
            timestamp: new Date().toISOString()
        });
        
        // Direction完了→完全ロードマップ表示（無料版）
        const modalHTML = `
            <div id="stage2-completion-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-2xl mx-4 p-8">
                    <div class="text-center">
                        <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-star text-4xl text-white"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800 mb-4">
                            🎊 Direction 完了！
                        </h3>
                        <p class="text-lg text-gray-600 mb-8">
                            回答いただいた質問: <span class="font-bold text-purple-600">${answeredCount}問</span>
                        </p>
                        
                        <div class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-yellow-300">
                            <h4 class="text-xl font-bold text-gray-800 mb-3">
                                🗺️ Creation Process 全体像を見る
                            </h4>
                            <p class="text-gray-700 mb-6">
                                ここまで体験いただいたのは、<br>
                                5つのステージのうちの<strong class="text-purple-600">最初の2つ</strong>だけです。
                            </p>
                            
                            <button id="view-full-roadmap-btn" class="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:from-purple-700 hover:via-pink-700 hover:to-orange-700 transition-all shadow-lg transform hover:scale-105">
                                <i class="fas fa-map-marked-alt mr-2"></i>
                                完全なロードマップを見る
                            </button>
                        </div>
                        
                        <button id="back-to-home-btn" class="w-full bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-500 transition-colors">
                            <i class="fas fa-home mr-2"></i>
                            トップに戻る
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('view-full-roadmap-btn').addEventListener('click', () => {
            document.getElementById('stage2-completion-modal').remove();
            this.showRoadmap();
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

    // ユーザーの回答を表示（閲覧専用）
    renderUserAnswers(moduleId, stage) {
        if (moduleId === 'module1') {
            // Foundation (Stage 1) の回答を表示
            const worksheetData = this.worksheetData.module1;
            const hasAnswers = Object.keys(this.worksheetAnswers).length > 0;
            
            if (!hasAnswers) {
                return ''; // 回答がない場合は何も表示しない
            }

            let answersHTML = `
                <div class="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mt-6">
                    <h4 class="text-xl font-bold text-blue-800 mb-4">
                        <i class="fas fa-eye mr-2"></i>
                        📝 あなたの回答（閲覧のみ）
                    </h4>
                    <p class="text-blue-700 mb-6">
                        体験版で回答した内容を確認できます。内容の修正はできません。
                    </p>
            `;

            // 各マイルストーンの回答を表示
            worksheetData.milestones.forEach(milestone => {
                answersHTML += `
                    <div class="bg-white rounded-lg p-5 mb-4 border-l-4 border-blue-500">
                        <h5 class="font-bold text-lg text-gray-800 mb-3">
                            ${milestone.title} - ${milestone.subtitle}
                        </h5>
                `;

                milestone.questions.forEach(question => {
                    const answer = this.worksheetAnswers[question.id] || '';
                    const hasAnswer = answer.trim() !== '';

                    answersHTML += `
                        <div class="mb-4">
                            <label class="block text-sm font-semibold text-gray-700 mb-2">
                                ${question.text}
                            </label>
                            ${hasAnswer ? `
                                <div class="bg-gray-100 border border-gray-300 rounded-lg p-4 text-gray-800 whitespace-pre-wrap">
                                    ${this.escapeHtml(answer)}
                                </div>
                            ` : `
                                <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-400 italic">
                                    未回答
                                </div>
                            `}
                        </div>
                    `;
                });

                answersHTML += `</div>`;
            });

            answersHTML += `</div>`;
            return answersHTML;
        }

        // Stage 2 (Direction) の回答を表示
        // モジュールがStage 2に属する場合のみ表示
        const stage2Data = this.worksheetData.stage2_preview;
        const hasStage2Answers = Object.keys(this.stage2Answers).length > 0;
        const isStage2 = stage && (stage.stage_number === 2);
        
        if (stage2Data && hasStage2Answers && isStage2) {
            let answersHTML = `
                <div class="bg-purple-50 border-2 border-purple-300 rounded-lg p-6 mt-6">
                    <h4 class="text-xl font-bold text-purple-800 mb-4">
                        <i class="fas fa-eye mr-2"></i>
                        📝 あなたのDirection回答（閲覧のみ）
                    </h4>
                    <p class="text-purple-700 mb-6">
                        体験版で回答したDirection（テーマを決める）の内容を確認できます。内容の修正はできません。
                    </p>
            `;

            // 各セクションの回答を表示
            stage2Data.sections.forEach(section => {
                answersHTML += `
                    <div class="bg-white rounded-lg p-5 mb-4 border-l-4 border-purple-500">
                        <h5 class="font-bold text-lg text-gray-800 mb-3">
                            ${section.title}
                        </h5>
                `;

                // Museセクション（通常の質問）
                if (section.questions) {
                    section.questions.forEach(question => {
                        const answer = this.stage2Answers[question.id] || '';
                        const hasAnswer = answer.trim() !== '';

                        answersHTML += `
                            <div class="mb-4">
                                <label class="block text-sm font-semibold text-gray-700 mb-2">
                                    ${question.text}
                                </label>
                                ${hasAnswer ? `
                                    <div class="bg-gray-100 border border-gray-300 rounded-lg p-4 text-gray-800 whitespace-pre-wrap">
                                        ${this.escapeHtml(answer)}
                                    </div>
                                ` : `
                                    <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-400 italic">
                                        未回答
                                    </div>
                                `}
                            </div>
                        `;
                    });
                }

                // 着想フレームワーク（グループ化された質問）
                if (section.questionGroups) {
                    section.questionGroups.forEach(group => {
                        answersHTML += `
                            <div class="mb-4">
                                <h6 class="font-semibold text-md text-gray-700 mb-3">
                                    ${group.groupTitle}
                                </h6>
                        `;

                        group.questions.forEach(question => {
                            const answer = this.stage2Answers[question.id] || '';
                            const hasAnswer = answer.trim() !== '';

                            answersHTML += `
                                <div class="mb-3">
                                    <label class="block text-sm font-medium text-gray-600 mb-2">
                                        ${question.number}: ${question.text}
                                    </label>
                                    ${hasAnswer ? `
                                        <div class="bg-gray-100 border border-gray-300 rounded-lg p-3 text-gray-800 whitespace-pre-wrap text-sm">
                                            ${this.escapeHtml(answer)}
                                        </div>
                                    ` : `
                                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-400 italic text-sm">
                                            未回答
                                        </div>
                                    `}
                                </div>
                            `;
                        });

                        answersHTML += `</div>`;
                    });
                }

                answersHTML += `</div>`;
            });

            answersHTML += `</div>`;
            return answersHTML;
        }

        // Stage 3-5 の場合：体験版では未体験
        const isStage3OrLater = stage && (stage.stage_number >= 3);
        
        if (isStage3OrLater) {
            return `
                <div class="bg-gray-50 border-2 border-gray-300 rounded-lg p-6 mt-6">
                    <h4 class="text-xl font-bold text-gray-700 mb-4">
                        <i class="fas fa-lock mr-2"></i>
                        🔒 体験版では未体験
                    </h4>
                    <p class="text-gray-600 mb-4">
                        このステージは体験版には含まれていません。<br>
                        完全版では、さらに深い学習コンテンツを提供しています。
                    </p>
                    <button onclick="document.getElementById('inquire-full-course-btn').click()" class="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">
                        <i class="fas fa-envelope mr-2"></i>
                        完全版について問い合わせる
                    </button>
                </div>
            `;
        }

        return '';
    }

    // ユーザーID管理
    getUserId() {
        let userId = localStorage.getItem('creation_process_user_id');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('creation_process_user_id', userId);
        }
        return userId;
    }

    // 保存された進捗を確認（シンプル版）
    checkSavedProgress() {
        const foundationCount = Object.keys(this.worksheetAnswers).length;
        const directionCount = Object.keys(this.stage2Answers).length;
        const hasData = foundationCount > 0 || directionCount > 0;

        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📊 保存データチェック');
        console.log('Foundation回答数:', foundationCount);
        console.log('Direction回答数:', directionCount);
        console.log('ボタン表示:', hasData ? '✅ YES' : '❌ NO');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

        const resumeBtn = document.getElementById('resume-btn');
        if (resumeBtn) {
            if (hasData) {
                resumeBtn.classList.remove('hidden');
                console.log('✅ ボタンを表示しました！');
            } else {
                resumeBtn.classList.add('hidden');
                console.log('ℹ️ データがないのでボタンは非表示');
            }
        } else {
            console.error('❌ resume-btnが見つかりません');
        }
    }



    // 保存データから再開
    resumeFromSavedData() {
        const hasFoundation = Object.keys(this.worksheetAnswers).length > 0;
        const hasDirection = Object.keys(this.stage2Answers).length > 0;

        if (hasDirection) {
            // Direction（Stage 2）まで進んでいる場合
            // 最後に入力していたセクションを判定
            const stage2Data = this.worksheetData.stage2_preview;
            let lastSection = 0;
            
            // どのセクションまで入力しているか確認
            for (let i = 0; i < stage2Data.sections.length; i++) {
                const section = stage2Data.sections[i];
                let hasAnswers = false;
                
                if (section.questions) {
                    hasAnswers = section.questions.some(q => 
                        this.stage2Answers[q.id] && this.stage2Answers[q.id].trim() !== ''
                    );
                } else if (section.questionGroups) {
                    hasAnswers = section.questionGroups.some(group => 
                        group.questions.some(q => 
                            this.stage2Answers[q.id] && this.stage2Answers[q.id].trim() !== ''
                        )
                    );
                }
                
                if (hasAnswers) {
                    lastSection = i;
                }
            }
            
            // 最後のセクションから再開
            this.currentStage2Section = lastSection;
            this.showSection('worksheet-section');
            this.showStage2Content();
        } else if (hasFoundation) {
            // Foundation（Stage 1）の途中の場合
            // 最後に入力していたマイルストーンを判定
            const worksheetData = this.worksheetData.module1;
            let lastMilestone = 1;
            
            // どのマイルストーンまで入力しているか確認
            for (let i = 0; i < worksheetData.milestones.length; i++) {
                const milestone = worksheetData.milestones[i];
                const hasAnswers = milestone.questions.some(q => 
                    this.worksheetAnswers[q.id] && this.worksheetAnswers[q.id].trim() !== ''
                );
                if (hasAnswers) {
                    lastMilestone = i + 1;
                }
            }
            
            // 最後のマイルストーンから再開
            this.currentMilestone = lastMilestone;
            this.showSection('worksheet-section');
            this.showCurrentMilestone();
        } else {
            // データがない場合は診断から開始
            this.showSection('diagnosis-section');
            this.showCurrentQuestion();
        }
    }

    // データベースに回答を保存（デモ版では無効化）
    async saveAnswersToDatabase(answerType, answers) {
        // デモ版ではローカルストレージに保存（ブラウザ内のみ）
        try {
            if (answerType === 'foundation') {
                localStorage.setItem('worksheetAnswers', JSON.stringify(answers));
                console.log('Foundation保存（ローカル）:', Object.keys(answers).length + '件');
            } else if (answerType === 'direction') {
                localStorage.setItem('stage2Answers', JSON.stringify(answers));
                console.log('Direction保存（ローカル）:', Object.keys(answers).length + '件');
            }
        } catch (error) {
            console.error('ローカルストレージ保存エラー:', error);
        }
    }

    // データベースから回答を復元（デモ版では無効化）
    async loadAnswersFromDatabase() {
        // デモ版ではローカルストレージから復元（ブラウザ内のみ）
        try {
            console.log('デモ版: ローカルストレージから復元開始');
            
            const savedFoundation = localStorage.getItem('worksheetAnswers');
            const savedDirection = localStorage.getItem('stage2Answers');
            
            let hasData = false;
            
            if (savedFoundation) {
                this.worksheetAnswers = JSON.parse(savedFoundation);
                console.log('Foundation復元（ローカル）:', Object.keys(this.worksheetAnswers).length + '件');
                hasData = true;
            }
            
            if (savedDirection) {
                this.stage2Answers = JSON.parse(savedDirection);
                console.log('Direction復元（ローカル）:', Object.keys(this.stage2Answers).length + '件');
                hasData = true;
            }
            
            if (hasData) {
                console.log('ローカルストレージから復元しました');
            } else {
                console.log('保存データが見つかりませんでした');
            }
            
            return hasData;
        } catch (error) {
            console.error('ローカルストレージ復元エラー:', error);
            return false;
        }
    }

    // HTMLエスケープ処理
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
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