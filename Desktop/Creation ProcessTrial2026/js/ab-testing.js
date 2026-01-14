// Creation Process - A/Bテスト機能

class ABTesting {
    constructor() {
        this.activeTests = {};
        this.userVariants = {};
        this.init();
    }

    async init() {
        // アクティブなA/Bテストを読み込み
        await this.loadActiveTests();
        
        // ユーザーにバリアントを割り当て
        this.assignVariants();
    }

    async loadActiveTests() {
        try {
            const response = await fetch('tables/ab_tests?status=active');
            const data = await response.json();
            
            if (data.data) {
                data.data.forEach(test => {
                    this.activeTests[test.test_name] = test;
                });
            }
            
            console.log('🧪 アクティブなA/Bテスト:', Object.keys(this.activeTests));
        } catch (error) {
            console.error('A/Bテスト読み込みエラー:', error);
        }
    }

    assignVariants() {
        const sessionId = this.getSessionId();
        
        Object.entries(this.activeTests).forEach(([testName, test]) => {
            // セッションIDからバリアントを決定（一貫性を保つ）
            const variant = this.getVariantForSession(sessionId, test);
            this.userVariants[testName] = variant;
            
            // バリアント割り当てを記録
            this.recordVariantAssignment(test.id, sessionId, variant);
            
            console.log(`🎯 A/Bテスト "${testName}": バリアント ${variant}`);
        });
    }

    getVariantForSession(sessionId, test) {
        // セッションIDをハッシュ化して0-100の値に変換
        const hash = this.hashCode(sessionId + test.id);
        const percentage = Math.abs(hash % 100);
        
        // トラフィック分割率に基づいてバリアントを決定
        return percentage < test.traffic_split ? 'A' : 'B';
    }

    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash;
    }

    getSessionId() {
        let sessionId = sessionStorage.getItem('creation_process_session');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem('creation_process_session', sessionId);
        }
        return sessionId;
    }

    async recordVariantAssignment(testId, sessionId, variant) {
        try {
            await fetch('tables/ab_test_results', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    test_id: testId,
                    session_id: sessionId,
                    variant: variant,
                    converted: false,
                    assigned_at: new Date().toISOString()
                })
            });
        } catch (error) {
            console.error('バリアント割り当て記録エラー:', error);
        }
    }

    getVariant(testName) {
        return this.userVariants[testName] || 'A';
    }

    async recordConversion(testName, conversionType = 'default') {
        if (!this.activeTests[testName]) {
            console.warn(`A/Bテスト "${testName}" が見つかりません`);
            return;
        }

        const test = this.activeTests[testName];
        const sessionId = this.getSessionId();
        const variant = this.userVariants[testName];

        try {
            // コンバージョンを記録
            await fetch('tables/ab_test_results', {
                method: 'PATCH',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    converted: true,
                    conversion_type: conversionType,
                    converted_at: new Date().toISOString()
                })
            });

            console.log(`✅ コンバージョン記録: ${testName} (バリアント ${variant})`);
        } catch (error) {
            console.error('コンバージョン記録エラー:', error);
        }
    }

    // テスト適用メソッド
    applyTest(testName, elementId, property, valueA, valueB) {
        const variant = this.getVariant(testName);
        const element = document.getElementById(elementId);
        
        if (element) {
            element[property] = variant === 'A' ? valueA : valueB;
            console.log(`🎨 A/Bテスト適用: ${testName} - ${property} = ${variant === 'A' ? valueA : valueB}`);
        }
    }

    applyStyleTest(testName, elementId, styles) {
        const variant = this.getVariant(testName);
        const element = document.getElementById(elementId);
        
        if (element && styles[variant]) {
            Object.assign(element.style, styles[variant]);
            console.log(`🎨 スタイルテスト適用: ${testName} - バリアント ${variant}`);
        }
    }
}

// グローバルインスタンスとして公開
window.ABTesting = ABTesting;

// 自動初期化
if (typeof window !== 'undefined') {
    window.abTesting = new ABTesting();
}
