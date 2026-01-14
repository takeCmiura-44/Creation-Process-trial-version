// Netlify Function - メール送信
// SendGrid API を使用してメール送信

const sgMail = require('@sendgrid/mail');

exports.handler = async (event, context) => {
  // CORS設定
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  // OPTIONSリクエスト対応
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  // POSTリクエストのみ許可
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    // SendGrid API キーを設定（環境変数から取得）
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    // リクエストボディをパース
    const { to_user, to_admin } = JSON.parse(event.body);

    const results = [];

    // ユーザー宛確認メール送信
    if (to_user) {
      const userMsg = {
        to: to_user.email,
        from: process.env.SENDER_EMAIL, // 認証済みの送信者メールアドレス
        subject: to_user.subject,
        text: to_user.text,
        html: to_user.html,
      };

      await sgMail.send(userMsg);
      results.push({ type: 'user', status: 'sent', to: to_user.email });
    }

    // 管理者宛通知メール送信
    if (to_admin) {
      const adminMsg = {
        to: to_admin.email,
        from: process.env.SENDER_EMAIL,
        subject: to_admin.subject,
        text: to_admin.text,
        html: to_admin.html,
      };

      await sgMail.send(adminMsg);
      results.push({ type: 'admin', status: 'sent', to: to_admin.email });
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        results: results,
        message: 'メール送信成功'
      })
    };

  } catch (error) {
    console.error('メール送信エラー:', error);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: error.message,
        message: 'メール送信失敗'
      })
    };
  }
};
