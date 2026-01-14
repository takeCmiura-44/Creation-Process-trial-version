// Creation Process - メールテンプレート

const EmailTemplates = {
    // 問い合わせ確認メール（ユーザー宛）
    inquiryConfirmation: (data) => ({
        subject: `【Creation Process】お問い合わせを受け付けました`,
        html: `
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: 'Helvetica Neue', Arial, 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', Meiryo, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .info-box { background: white; padding: 20px; border-left: 4px solid #667eea; margin: 20px 0; border-radius: 5px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>✨ Creation Process</h1>
            <p>お問い合わせありがとうございます</p>
        </div>
        <div class="content">
            <p><strong>${data.name}</strong> 様</p>
            <p>この度は Creation Process にお問い合わせいただき、誠にありがとうございます。</p>
            <p>以下の内容でお問い合わせを受け付けました。</p>
            
            <div class="info-box">
                <h3>📝 お問い合わせ内容</h3>
                <p><strong>種別:</strong> ${this.getInquiryTypeLabel(data.inquiry_type)}</p>
                <p><strong>メールアドレス:</strong> ${data.email}</p>
                ${data.phone ? `<p><strong>電話番号:</strong> ${data.phone}</p>` : ''}
                ${data.instagram ? `<p><strong>Instagram:</strong> ${data.instagram}</p>` : ''}
                <p><strong>お問い合わせ内容:</strong></p>
                <p style="white-space: pre-wrap;">${data.message}</p>
            </div>
            
            <div class="info-box" style="border-left-color: #10b981;">
                <h3>📧 次のステップ</h3>
                <ul>
                    <li>24時間以内に担当者よりご返信いたします</li>
                    <li>返信メールが迷惑メールフォルダに振り分けられていないかご確認ください</li>
                    <li>ご不明な点がございましたら、このメールに直接ご返信ください</li>
                </ul>
            </div>
            
            <p style="text-align: center; margin-top: 30px;">
                今しばらくお待ちくださいませ。
            </p>
        </div>
        <div class="footer">
            <p>© 2024 Creation Process. All rights reserved.</p>
            <p>美容師のための創作学習システム</p>
        </div>
    </div>
</body>
</html>
        `,
        text: `
${data.name} 様

この度は Creation Process にお問い合わせいただき、誠にありがとうございます。

以下の内容でお問い合わせを受け付けました。

【お問い合わせ内容】
種別: ${this.getInquiryTypeLabel(data.inquiry_type)}
メールアドレス: ${data.email}
${data.phone ? `電話番号: ${data.phone}\n` : ''}${data.instagram ? `Instagram: ${data.instagram}\n` : ''}
お問い合わせ内容:
${data.message}

【次のステップ】
・24時間以内に担当者よりご返信いたします
・返信メールが迷惑メールフォルダに振り分けられていないかご確認ください
・ご不明な点がございましたら、このメールに直接ご返信ください

今しばらくお待ちくださいませ。

© 2024 Creation Process. All rights reserved.
        `
    }),

    // 問い合わせ通知メール（管理者宛）
    inquiryNotification: (data) => ({
        subject: `【新規問い合わせ】${data.name}様から問い合わせがありました`,
        html: `
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: 'Helvetica Neue', Arial, 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', Meiryo, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .info-box { background: white; padding: 20px; border-left: 4px solid #f59e0b; margin: 20px 0; border-radius: 5px; }
        .urgent { background: #fef2f2; border-left-color: #dc2626; }
        .button { display: inline-block; background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔔 新規問い合わせ通知</h1>
            <p>Creation Process</p>
        </div>
        <div class="content">
            <div class="info-box urgent">
                <h3>⚠️ 対応が必要です</h3>
                <p><strong>24時間以内</strong>に返信してください</p>
            </div>
            
            <div class="info-box">
                <h3>👤 お客様情報</h3>
                <p><strong>氏名:</strong> ${data.name}</p>
                <p><strong>メールアドレス:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                ${data.phone ? `<p><strong>電話番号:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>` : ''}
                ${data.instagram ? `<p><strong>Instagram:</strong> <a href="https://instagram.com/${data.instagram.replace('@', '')}" target="_blank">${data.instagram}</a></p>` : ''}
            </div>
            
            <div class="info-box">
                <h3>📝 問い合わせ内容</h3>
                <p><strong>種別:</strong> ${this.getInquiryTypeLabel(data.inquiry_type)}</p>
                <p><strong>セッションID:</strong> ${data.session_id}</p>
                <p><strong>受信日時:</strong> ${new Date(data.submitted_at).toLocaleString('ja-JP')}</p>
                <hr>
                <p style="white-space: pre-wrap;">${data.message}</p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
                <a href="mailto:${data.email}" class="button">返信する</a>
            </div>
        </div>
    </div>
</body>
</html>
        `,
        text: `
【新規問い合わせ通知】

⚠️ 24時間以内に返信してください

【お客様情報】
氏名: ${data.name}
メールアドレス: ${data.email}
${data.phone ? `電話番号: ${data.phone}\n` : ''}${data.instagram ? `Instagram: ${data.instagram}\n` : ''}

【問い合わせ内容】
種別: ${this.getInquiryTypeLabel(data.inquiry_type)}
セッションID: ${data.session_id}
受信日時: ${new Date(data.submitted_at).toLocaleString('ja-JP')}

${data.message}

返信先: ${data.email}
        `
    }),

    // Foundation完了お祝いメール
    foundationCompletionCelebration: (data) => ({
        subject: `🎉 Foundation完了おめでとうございます！ - Creation Process`,
        html: `
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Helvetica Neue', Arial, 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', Meiryo, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .celebration { text-align: center; font-size: 48px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 おめでとうございます！</h1>
        </div>
        <div class="content">
            <div class="celebration">🎊✨🎨</div>
            <p><strong>${data.name}</strong> 様</p>
            <p>Foundation（基礎）を完了されましたこと、心よりお祝い申し上げます！</p>
            <p>あなたの創作への情熱と真剣さが、素晴らしい回答に表れていました。</p>
            <p>次は Direction で、さらに深い創作の世界へ進んでいきましょう。</p>
        </div>
    </div>
</body>
</html>
        `
    }),

    // ヘルパーメソッド
    getInquiryTypeLabel(type) {
        const labels = {
            'course_info': '講座内容について',
            'enrollment': '受講申し込み',
            'pricing': '料金について',
            'other': 'その他'
        };
        return labels[type] || type;
    }
};

// エクスポート（ブラウザ環境用）
if (typeof window !== 'undefined') {
    window.EmailTemplates = EmailTemplates;
}

// エクスポート（Node.js環境用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EmailTemplates;
}
