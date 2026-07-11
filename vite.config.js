import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // ローカル開発時、`vercel dev` を使わない場合は
      // 別途 Vercel CLI か本番環境で /api を確認してください
    },
  },
});
