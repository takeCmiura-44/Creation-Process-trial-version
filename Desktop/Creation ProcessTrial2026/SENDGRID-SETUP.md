# SendGrid メール送信機能セットアップガイド

## 📧 概要

このガイドでは、SendGridの無料プランを使用して、問い合わせフォームからのメール自動送信を設定します。

**無料プラン内容:**
- 月100通まで無料
- クレジットカード登録不要
- 本格的なメール配信機能

---

## 🚀 Step 1: SendGrid アカウント作成

### 1. SendGrid にアクセス
https://sendgrid.com/

### 2. アカウント作成
1. 「Start for Free」をクリック
2. メールアドレス、パスワードを入力
3. アカウント作成完了

### 3. プラン選択
- **Free** プランを選択（月100通まで無料）
- クレジットカード不要

---

## 🔑 Step 2: API キー取得

### 1. SendGrid ダッシュボードにログイン

### 2. API Keys ページに移動
- 左メニュー → **Settings** → **API Keys**

### 3. API Key を作成
1. 「Create API Key」ボタンをクリック
2. API Key Name: `creation-process-api`
3. API Key Permissions: **Full Access** を選択
4. 「Create & View」をクリック

### 4. API Key をコピー
⚠️ **重要**: API Keyは一度しか表示されません！必ずコピーして保存してください。

例: `SG.xxxxxxxxxxxxxxxxxxxxx...`

---

## ✉️ Step 3: 送信者メールアドレスの認証

メール送信には、**認証済みの送信者メールアドレス**が必要です。

### 1. Sender Authentication ページに移動
- 左メニュー → **Settings** → **Sender Authentication**

### 2. Single Sender Verification を選択
- 「Get Started」をクリック

### 3. 送信者情報を入力
```
From Name: Creation Process
From Email Address: your-email@example.com ← あなたのメールアドレス
Reply To: your-email@example.com
Company Address: （任意）
City: （任意）
Country: Japan
```

### 4. 確認メールを受信
- 入力したメールアドレスに確認メールが届きます
- メール内のリンクをクリックして認証完了

---

## 🔧 Step 4: Netlify で環境変数を設定

### Netlify にデプロイしている場合

1. **Netlify ダッシュボード**にログイン

2. **プロジェクトを選択**

3. **Site settings** → **Environment variables**

4. **Add a variable** をクリックして以下を追加:

#### 変数1: SENDGRID_API_KEY
```
Key: SENDGRID_API_KEY
Value: SG.xxxxxxxxxxxxxxxxxxxxx
```
（Step 2で取得したAPIキー）

#### 変数2: SENDER_EMAIL
```
Key: SENDER_EMAIL
Value: your-email@example.com
```
（Step 3で認証したメールアドレス）

5. **Save** をクリック

---

## 📝 Step 5: 管理者メールアドレスの設定

`js/app.js` の621行目付近を編集:

```javascript
to_admin: {
    email: 'your-email@example.com', // ← あなたのメールアドレスに変更
    subject: notificationEmail.subject,
    html: notificationEmail.html,
    text: notificationEmail.text
}
```

**変更例:**
```javascript
to_admin: {
    email: 'tanaka@example.com', // 問い合わせ通知を受け取るメールアドレス
    ...
}
```

---

## 🔄 Step 6: デプロイと動作確認

### 1. ファイルをコミット & プッシュ
```bash
git add .
git commit -m "SendGrid メール送信機能を追加"
git push
```

### 2. Netlify で自動デプロイ
- Netlify が自動的にデプロイを開始
- 環境変数が読み込まれます

### 3. 動作確認
1. デプロイ完了後、サイトにアクセス
2. 診断完了 → ロードマップ → 問い合わせフォーム
3. テストデータを入力して送信
4. メールが届くか確認:
   - ✅ ユーザー宛: 確認メール
   - ✅ 管理者宛: 通知メール

---

## 🐛 トラブルシューティング

### メールが届かない場合

#### 1. ブラウザのコンソールを確認
1. F12キーで開発者ツールを開く
2. Console タブを確認
3. エラーメッセージを確認

#### 2. Netlify Functions のログを確認
1. Netlify ダッシュボード
2. Functions タブ
3. `send-email` のログを確認

#### 3. SendGrid のアクティビティログを確認
1. SendGrid ダッシュボード
2. Activity → Activity Feed
3. 送信履歴とエラーを確認

### よくあるエラー

#### エラー1: "The from email does not contain a valid address"
**原因**: 送信者メールアドレスが認証されていない  
**解決**: Step 3 の送信者認証を完了させる

#### エラー2: "Unauthorized"
**原因**: APIキーが無効または設定されていない  
**解決**: Step 4 の環境変数設定を確認

#### エラー3: 関数が見つからない (404)
**原因**: Netlify Functions がデプロイされていない  
**解決**: 
```bash
npm install
netlify dev  # ローカルでテスト
```

---

## 💡 ローカル開発環境での設定

### 1. Node.js インストール（未インストールの場合）
https://nodejs.org/

### 2. 依存関係をインストール
```bash
npm install
```

### 3. 環境変数ファイルを作成
`.env.example` をコピーして `.env` を作成:

```bash
cp .env.example .env
```

### 4. `.env` を編集
```
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxx
SENDER_EMAIL=your-email@example.com
```

### 5. Netlify CLI をインストール（未インストールの場合）
```bash
npm install -g netlify-cli
```

### 6. ローカルサーバー起動
```bash
netlify dev
```

### 7. ブラウザでアクセス
http://localhost:8888

---

## 📊 SendGrid 使用量の確認

### ダッシュボードで確認
1. SendGrid ダッシュボード
2. **Dashboard** → **Statistics**
3. 送信数、開封率などを確認

### 無料プランの制限
- 月100通まで
- 超過した場合、送信が停止されます
- アップグレード案内が表示されます

---

## 🎉 完了！

これで、問い合わせフォームからのメール自動送信が機能するようになりました。

### 送信されるメール

#### ユーザー宛（確認メール）
```
件名: 【Creation Process】お問い合わせを受け付けました

[氏名]様

この度は「Creation Process」にお問い合わせいただき、
誠にありがとうございます。

以下の内容で承りました。
24時間以内にご返信いたしますので、
しばらくお待ちください。

...
```

#### 管理者宛（通知メール）
```
件名: 【新規問い合わせ】Creation Process

新しい問い合わせがありました。

━━━━━━━━━━━━━━━━
📋 問い合わせ内容
━━━━━━━━━━━━━━━━

お名前: [氏名]
メールアドレス: [メール]
電話番号: [電話]
Instagram: [@アカウント]
問い合わせ種別: [種別]

...
```

---

## 📞 サポート

問題が解決しない場合は、以下をご確認ください:

1. **SendGrid ドキュメント**: https://docs.sendgrid.com/
2. **Netlify ドキュメント**: https://docs.netlify.com/
3. **このプロジェクトの README.md**

---

**設定完了後は、このファイル（SENDGRID-SETUP.md）を参考に、定期的にメール送信状況を確認してください。**
