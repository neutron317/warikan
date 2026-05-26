# 割り勘アプリ

グループごとに支払いを管理し、精算計算を自動で行う割り勘アプリです。

## URL

https://warikan-eva.pages.dev

## 技術スタック

| 役割 | 技術 |
|---|---|
| フロントエンド | React / TypeScript / Vite / Tailwind CSS |
| バックエンド | Ruby on Rails（API モード） |
| データベース | PostgreSQL |
| フロントエンドホスティング | Cloudflare Pages |
| バックエンドホスティング | Render |

## 構成

```
warikan/
├── app/          # Rails バックエンド
│   ├── models/   # Group / Member / Payment
│   └── controllers/api/  # REST API
├── frontend/     # React フロントエンド
│   ├── src/
│   │   ├── pages/      # GroupList / GroupDetail
│   │   └── components/ # GroupInfo / MemberList / MemberItem など
│   └── functions/
│       └── api/  # Cloudflare Pages Functions（API プロキシ）
└── db/           # マイグレーション / シードデータ
```

## アーキテクチャ

```
ブラウザ
  ↓
Cloudflare Pages（React）
  ↓ /api/* へのリクエストを転送
Render（Rails API）
  ↓
PostgreSQL
```
