# メール送信API仕様書

## 概要
Creation Processシステムでのメール自動送信機能の実装仕様

---

## エンドポイント

### POST /api/send-email

メール送信を実行するAPIエンドポイント

#### リクエスト

```json
{
  "to_user": {
    "email": "user@example.com",
    "subject": "【Creation Process】お問い合わせを受け付けました",
    "html": "<!DOCTYPE html>...",
    "text": "プレーンテキスト版..."
  },
  "to_admin": {
    "email": "admin@creationprocess.com",
    "subject": "【新規問い合わせ】山田太郎様から問い合わせがありました",
    "html": "<!DOCTYPE html>...",
    "text": "プレーンテキスト版..."
  }
}
```

#### レスポンス

**成功時（200 OK）:**
```json
{
  "success": true,
  "message": "メール送信完了",
  "sent": {
    "user": {
      "email": "user@example.com",
      "message_id": "msg_abc123",
      "status": "sent"
    },
    "admin": {
      "email": "admin@creationprocess.com",
      "message_id": "msg_def456",
      "status": "sent"
    }
  },
  "timestamp": "2024-11-30T12:00:00.000Z"
}
```

**エラー時（500 Internal Server Error）:**
```json
{
  "success": false,
  "error": "メール送信に失敗しました",
  "details": "SMTP connection failed"
}
```

---

## 推奨メール送信サービス

### 1. SendGrid（推奨）

**特徴:**
- 無料枠: 月100通まで
- 高い到達率
- 詳細な分析機能
- 日本語サポート

**実装例:**
```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: 'user@example.com',
  from: 'noreply@creationprocess.com',
  subject: emailData.subject,
  html: emailData.html,
  text: emailData.text
};

await sgMail.send(msg);
```

**料金:**
- 無料: 月100通
- Essentials: $19.95/月（50,000通）
- Pro: $89.95/月（100,000通）

---

### 2. AWS SES (Simple Email Service)

**特徴:**
- 超低コスト
- AWSとの統合が容易
- スケーラブル

**実装例:**
```javascript
const AWS = require('aws-sdk');
const ses = new AWS.SES({region: 'ap-northeast-1'});

const params = {
  Source: 'noreply@creationprocess.com',
  Destination: {
    ToAddresses: ['user@example.com']
  },
  Message: {
    Subject: {
      Data: emailData.subject,
      Charset: 'UTF-8'
    },
    Body: {
      Html: {
        Data: emailData.html,
        Charset: 'UTF-8'
      }
    }
  }
};

await ses.sendEmail(params).promise();
```

**料金:**
- $0.10 per 1,000 emails（受信）
- $0.12 per GB（送信）

---

### 3. Resend（新興サービス）

**特徴:**
- 開発者フレンドリー
- React Email統合
- モダンなAPI

**実装例:**
```javascript
const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'noreply@creationprocess.com',
  to: 'user@example.com',
  subject: emailData.subject,
  html: emailData.html
});
```

**料金:**
- 無料: 月3,000通
- Pro: $20/月（50,000通）

---

## バックエンド実装サンプル（Node.js + Express）

```javascript
// server.js
const express = require('express');
const sgMail = require('@sendgrid/mail');
const app = express();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.use(express.json());

app.post('/api/send-email', async (req, res) => {
  try {
    const { to_user, to_admin } = req.body;
    
    // ユーザー宛メール送信
    if (to_user) {
      await sgMail.send({
        to: to_user.email,
        from: 'noreply@creationprocess.com',
        subject: to_user.subject,
        html: to_user.html,
        text: to_user.text
      });
    }
    
    // 管理者宛メール送信
    if (to_admin) {
      await sgMail.send({
        to: to_admin.email,
        from: 'system@creationprocess.com',
        subject: to_admin.subject,
        html: to_admin.html,
        text: to_admin.text
      });
    }
    
    res.json({
      success: true,
      message: 'メール送信完了',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('メール送信エラー:', error);
    res.status(500).json({
      success: false,
      error: 'メール送信に失敗しました',
      details: error.message
    });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

---

## 環境変数設定

```env
# SendGrid
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxx

# AWS SES
AWS_ACCESS_KEY_ID=xxxxxxxxxxxxxxxxxxxxx
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxx
AWS_REGION=ap-northeast-1

# Resend
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx

# From email
FROM_EMAIL=noreply@creationprocess.com
ADMIN_EMAIL=admin@creationprocess.com
```

---

## セキュリティ考慮事項

1. **API キーの保護**
   - 環境変数に格納
   - GitHubにコミットしない
   - .envファイルを.gitignoreに追加

2. **レート制限**
   - スパム防止のため送信頻度を制限
   - 1ユーザーあたり1時間に3通まで

3. **メールアドレス検証**
   - 正規表現による形式チェック
   - 存在確認（オプション）

4. **コンテンツフィルタリング**
   - XSS攻撃対策
   - HTMLサニタイゼーション

---

## テスト方法

### 開発環境でのテスト

```javascript
// テスト送信
const testData = {
  name: 'テストユーザー',
  email: 'test@example.com',
  inquiry_type: 'course_info',
  message: 'これはテストメッセージです'
};

const email = EmailTemplates.inquiryConfirmation(testData);
console.log('Subject:', email.subject);
console.log('HTML:', email.html);
```

### 本番環境でのテスト

1. SendGridのSandbox Modeを使用
2. テストメールアドレスを設定
3. 送信ログを確認

---

## モニタリング・分析

### 追跡すべきメトリクス

1. **配信率**: 送信成功 / 送信試行
2. **開封率**: メール開封 / 配信成功
3. **クリック率**: リンククリック / メール開封
4. **バウンス率**: 配信失敗 / 送信試行

### ログ記録

```javascript
{
  "event": "email_sent",
  "type": "inquiry_confirmation",
  "recipient": "user@example.com",
  "status": "delivered",
  "message_id": "msg_abc123",
  "timestamp": "2024-11-30T12:00:00.000Z"
}
```

---

## トラブルシューティング

### メールが届かない場合

1. **迷惑メールフォルダを確認**
2. **SPF/DKIM設定を確認**
3. **送信元ドメインの認証**
4. **メール送信ログを確認**

### エラーコード

- `550`: メールアドレスが存在しない
- `552`: メールボックス容量超過
- `554`: 送信拒否（スパム判定）

---

## 今後の拡張機能

1. **メールテンプレートエディタ**
2. **A/Bテストメール**
3. **自動フォローアップメール**
4. **セグメント配信**
5. **メール配信スケジューリング**

---

**最終更新**: 2024-11-30
