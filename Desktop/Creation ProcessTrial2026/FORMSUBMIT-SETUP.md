# FormSubmit 簡単セットアップガイド（3分で完了）

## 📧 概要

**FormSubmit** は完全無料のフォーム送信サービスです。
- ✅ アカウント登録不要
- ✅ APIキー不要
- ✅ 設定3分で完了
- ✅ 完全無料（制限なし）

---

## ✅ 既に実装済み！

以下のコードがすでに `index.html` に追加されています：

```html
<form action="https://formsubmit.co/creation-process.01@gmail.com" method="POST">
    <input type="hidden" name="_subject" value="【Creation Process】新規お問い合わせ">
    <input type="hidden" name="_captcha" value="false">
    <input type="hidden" name="_template" value="table">
    ...
</form>
```

---

## 🚀 次にやること（1回だけ）

### **Step 1: 初回認証（必須）**

1. **サイトにアクセス**
   - デプロイされたサイトを開く

2. **問い合わせフォームからテスト送信**
   - 適当な内容を入力
   - 「送信する」をクリック

3. **FormSubmitの確認ページが表示される**
   - 「Activate your email」という画面が表示されます

4. **メールをチェック**
   - `creation-process.01@gmail.com` を開く
   - FormSubmitからメールが届いています

5. **認証リンクをクリック**
   - メール内の「Activate Form」ボタンをクリック
   - ✅ 認証完了！

---

## 📧 認証完了後

認証後は、問い合わせフォームから送信すると：

### **届くメール:**

```
送信先: creation-process.01@gmail.com
件名: 【Creation Process】新規お問い合わせ

━━━━━━━━━━━━━━━━
📋 お問い合わせ内容
━━━━━━━━━━━━━━━━

name: 山田太郎
email: yamada@example.com
phone: 090-1234-5678
instagram: @yamada_hair
inquiry_type: 講座内容について
message: 詳細を教えてください
```

きれいな表形式でメールが届きます！

---

## 🎨 カスタマイズオプション

### **送信後のリダイレクト先を変更**

サンキューページに飛ばしたい場合：

```html
<input type="hidden" name="_next" value="https://your-site.com/thank-you.html">
```

### **件名を変更**

```html
<input type="hidden" name="_subject" value="【新規】お問い合わせ">
```

### **Cc/Bccを追加**

```html
<input type="hidden" name="_cc" value="another@email.com">
```

### **自動返信メールを有効化**

```html
<input type="hidden" name="_autoresponse" value="お問い合わせありがとうございます。24時間以内にご返信いたします。">
```

---

## 🆚 SendGrid vs FormSubmit

| 項目 | SendGrid | FormSubmit |
|------|----------|------------|
| **セットアップ時間** | 30分 | 3分 |
| **アカウント登録** | 必要 | 不要 |
| **APIキー** | 必要 | 不要 |
| **送信数制限** | 月100通 | 無制限 |
| **カスタマイズ** | 高 | 中 |
| **メールテンプレート** | 自由 | 固定形式 |
| **おすすめ度** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🎯 完了チェックリスト

- [x] `index.html` にFormSubmit設定追加済み
- [x] `js/app.js` でデータベース保存対応済み
- [ ] デプロイ
- [ ] 初回認証（テスト送信→メール認証）
- [ ] 動作確認

---

## 🚀 今すぐデプロイ

```bash
git add .
git commit -m "FormSubmit メール送信機能に変更（簡易版）"
git push
```

デプロイ後、初回認証を忘れずに！

---

## 💡 トラブルシューティング

### メールが届かない場合

1. **初回認証が完了しているか確認**
   - FormSubmitからの認証メールをチェック
   - 「Activate Form」をクリックしたか確認

2. **迷惑メールフォルダをチェック**
   - FormSubmitからのメールが迷惑メールに入っている可能性

3. **メールアドレスが正しいか確認**
   - `action="https://formsubmit.co/your-email@example.com"`
   - メールアドレスにタイポがないか確認

---

## 🎉 完了！

これで問い合わせフォームからのメール送信が3分で完了しました！

SendGridよりもはるかに簡単ですね！🚀
