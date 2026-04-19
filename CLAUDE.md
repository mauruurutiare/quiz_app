# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz_app** — 中学生向け英単語クイズアプリ。HTML/CSS/JavaScript のみで構成されたフロントエンド完結型アプリ。

## 技術スタック

- HTML / CSS / JavaScript（バニラ、フレームワークなし）
- ビルドツール・パッケージマネージャなし
- ブラウザで直接 `index.html` を開いて動作する

## 実行方法

```bash
# ブラウザで直接開く（Live Server 推奨）
# VS Code の Live Server 拡張機能を使う場合
# index.html を右クリック → "Open with Live Server"

# または Python の簡易サーバー
python -m http.server 8080
# → http://localhost:8080 を開く
```

## 対象ユーザー

- 中学生（10〜15歳）
- 英単語の暗記・確認を目的としたユーザー
- UI はシンプルで直感的に操作できることを優先する

## コーディング方針

- ES6+ 構文（`const`/`let`、アロー関数、テンプレートリテラルなど）を使用する
- 外部ライブラリは原則使用しない
- CSS はクラスベースで管理し、インラインスタイルは避ける
- 問題データ（単語・意味）は JavaScript ファイル内の配列またはオブジェクトで管理する
