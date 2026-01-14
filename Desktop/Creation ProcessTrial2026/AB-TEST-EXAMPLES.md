# A/Bテスト実装例

## 概要
Creation ProcessシステムでのA/Bテスト機能の使用方法

---

## 基本的な使い方

### 1. A/Bテストを作成

```javascript
// データベースにA/Bテストを登録
await fetch('tables/ab_tests', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        test_name: 'foundation_button_text',
        description: 'Foundation完了後のボタン文言テスト',
        variant_a: JSON.stringify({
            text: '続けて Direction を体験する',
            color: 'purple'
        }),
        variant_b: JSON.stringify({
            text: 'さらに深く学ぶ',
            color: 'pink'
        }),
        traffic_split: 50,  // 50%ずつ
        status: 'active',
        start_date: new Date().toISOString()
    })
});
```

### 2. テストを適用

```javascript
// アプリケーションコードで使用
if (window.abTesting) {
    // ボタンテキストのA/Bテスト
    const buttonText = window.abTesting.getVariant('foundation_button_text') === 'A'
        ? '続けて Direction を体験する'
        : 'さらに深く学ぶ';
    
    document.getElementById('continue-btn').textContent = buttonText;
}
```

### 3. コンバージョンを記録

```javascript
// ユーザーがDirectionを開始した時
await window.abTesting.recordConversion('foundation_button_text', 'direction_started');
```

---

## 実装例

### 例1: ボタンテキストのテスト

**目的**: Foundation完了後のボタン文言で、より高いDirection継続率を目指す

```javascript
// Foundation完了モーダルで適用
function showFoundationCompletionModal() {
    const variant = window.abTesting.getVariant('button_text_test');
    
    const buttonText = variant === 'A'
        ? '✨ さらに自分を深めてみる？'
        : '🚀 次のステージへ進む';
    
    // モーダル表示
    // ...ボタンクリック時にコンバージョン記録
    button.addEventListener('click', async () => {
        await window.abTesting.recordConversion('button_text_test', 'clicked');
    });
}
```

---

### 例2: 色・デザインのテスト

**目的**: ボタンの色がクリック率に与える影響を測定

```javascript
// CSSスタイルのA/Bテスト
window.abTesting.applyStyleTest('button_color_test', 'continue-btn', {
    A: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
    },
    B: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        boxShadow: '0 4px 12px rgba(240, 147, 251, 0.4)'
    }
});
```

---

### 例3: コピー（文章）のテスト

**目的**: 説明文の長さがユーザー行動に与える影響

```javascript
const descriptions = {
    A: {
        short: true,
        text: 'あなたの創作の方向性を見つけましょう'
    },
    B: {
        short: false,
        text: '次はDirection（テーマを決める）であなたの創作の方向性を見つけましょう。Muse発見と着想探求の2つのセクションで、さらに深い自己理解を得られます。'
    }
};

const variant = window.abTesting.getVariant('description_length_test');
document.getElementById('description').textContent = descriptions[variant].text;
```

---

### 例4: レイアウトのテスト

**目的**: モーダルのレイアウトで、より高いエンゲージメントを実現

```javascript
const layouts = {
    A: {
        columns: 1,
        imagePosition: 'top'
    },
    B: {
        columns: 2,
        imagePosition: 'left'
    }
};

const variant = window.abTesting.getVariant('modal_layout_test');
const layout = layouts[variant];

// レイアウト適用
if (layout.columns === 2) {
    modalContent.classList.add('grid', 'grid-cols-2');
}
```

---

## テスト結果の分析

### ダッシュボードでの確認

```sql
-- バリアント別のコンバージョン率を計算
SELECT 
    variant,
    COUNT(*) as total_users,
    SUM(CASE WHEN converted = true THEN 1 ELSE 0 END) as conversions,
    ROUND(SUM(CASE WHEN converted = true THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as conversion_rate
FROM ab_test_results
WHERE test_id = 'test_001'
GROUP BY variant;
```

### 統計的有意性の確認

```javascript
// 結果分析用のヘルパー関数
function calculateSignificance(variantA, variantB) {
    // カイ二乗検定を実装
    const n1 = variantA.total;
    const n2 = variantB.total;
    const p1 = variantA.conversions / n1;
    const p2 = variantB.conversions / n2;
    
    const pooled = (variantA.conversions + variantB.conversions) / (n1 + n2);
    const se = Math.sqrt(pooled * (1 - pooled) * (1/n1 + 1/n2));
    const z = (p1 - p2) / se;
    
    // p値を計算（簡易版）
    const pValue = 2 * (1 - normalCDF(Math.abs(z)));
    
    return {
        isSignificant: pValue < 0.05,
        pValue: pValue,
        zScore: z
    };
}
```

---

## ベストプラクティス

### 1. テスト設計

✅ **DO**
- 1つのテストで1つの要素だけを変更
- 明確な仮説を立てる
- 十分なサンプルサイズを確保（最低100ユーザー/バリアント）
- 統計的有意性を確認してから結論を出す

❌ **DON'T**
- 複数の要素を同時に変更しない
- 短期間で結論を出さない
- 少数のデータで判断しない

### 2. 実装

✅ **DO**
- セッションごとに一貫したバリアントを表示
- コンバージョンイベントを明確に定義
- ログを詳細に記録

❌ **DON'T**
- ページリロードでバリアントを変更しない
- 途中でテスト設定を変更しない

### 3. 分析

✅ **DO**
- 複数のメトリクスを追跡
- セグメント別に分析
- 長期的な影響を考慮

❌ **DON'T**
- 単一のメトリクスだけで判断しない
- 外れ値を無視しない

---

## 実装済みテスト例

### テスト1: Foundation完了ボタン

**仮説**: より感情的な文言の方が継続率が高い

- **バリアントA**: "続けて Direction を体験する"（論理的）
- **バリアントB**: "✨ さらに自分を深めてみる？"（感情的）
- **メトリクス**: Direction開始率
- **期待される結果**: バリアントBが10%高い継続率

### テスト2: 問い合わせボタンの配置

**仮説**: ロードマップ表示後すぐの方が問い合わせ率が高い

- **バリアントA**: ロードマップ下部に配置
- **バリアントB**: ロードマップ直後にモーダル表示
- **メトリクス**: 問い合わせ送信率
- **期待される結果**: バリアントBが15%高い問い合わせ率

---

## トラブルシューティング

### バリアントが表示されない

```javascript
// デバッグ方法
console.log('Active tests:', window.abTesting.activeTests);
console.log('User variants:', window.abTesting.userVariants);
console.log('Session ID:', window.abTesting.getSessionId());
```

### コンバージョンが記録されない

```javascript
// コンバージョン記録のデバッグ
window.abTesting.recordConversion('test_name', 'conversion_type')
    .then(() => console.log('✅ コンバージョン記録成功'))
    .catch(err => console.error('❌ エラー:', err));
```

---

## 今後の拡張

1. **多変量テスト（MVT）**: 複数の要素を同時にテスト
2. **パーソナライゼーション**: ユーザー属性に基づく最適化
3. **自動最適化**: 機械学習による自動バリアント選択
4. **リアルタイム調整**: パフォーマンスに基づく自動トラフィック調整

---

**最終更新**: 2024-11-30
