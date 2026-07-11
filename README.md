# そらはな｜本当に心が苦しくなったときの 自分との対話ワーク

Vercelにそのままデプロイできる構成（Vite + React + Tailwind + Vercel Serverless Function）です。

## 構成

- `src/App.jsx` … アプリ本体（画面フロー・お守りカード・LINE誘導など）
- `api/summarize.js` … AIまとめを生成するサーバー関数。**Anthropicの APIキーはここだけで使い、ブラウザには出ません**
- `.env.example` … ローカルで `vercel dev` を使うときの参考

## ローカルで見た目を確認する

```bash
npm install
npm run dev
```

`http://localhost:5173` で見た目やフローが確認できます。
※ AIまとめの部分はローカルの `vite dev` では動きません（`/api` はVercel環境でのみ有効）。
　 動作まで確認したい場合は `npm i -g vercel` の上で `vercel dev` を使ってください。

## Vercelへのデプロイ手順

1. このフォルダをGitHubリポジトリにpushする
2. [vercel.com](https://vercel.com) でGitHubリポジトリをImport
3. Vercelの管理画面 → Settings → Environment Variables で以下を追加
   - Key: `ANTHROPIC_API_KEY`
   - Value: ご自身のAnthropic APIキー（`https://console.anthropic.com` で発行）
   - Environment: Production / Preview / Development すべてにチェック
4. Deploy をクリック
5. 発行されたURL（例: `https://sorahana-kokoro.vercel.app`）にアクセスして動作確認

デプロイ後にAPIキーを変更・更新した場合は、Vercel側で再デプロイ（Redeploy）が必要です。

## 独自ドメインをつける場合

Vercelの Settings → Domains から、お持ちのドメイン（例: `kokoro.sorahana.jp` など）を追加できます。
DNSの設定方法もVercelの画面にそのまま表示されるので、その指示に従ってください。

## 費用について

`/api/summarize` が呼ばれるたびにAnthropic APIの利用料が発生します（Claude Sonnetの通常料金）。
アクセスが増えてきたら、Anthropic ConsoleでUsageを確認することをおすすめします。

## LINE誘導について

お守りカード画面・終わりの画面にある「そらはなに相談する」ボタンは
`https://lin.ee/rdSh3MZ` に固定でリンクしています。変更する場合は
`src/App.jsx` 内の `LINE_URL` を書き換えてください。
