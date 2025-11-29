# GitHub 連携手順

このプロジェクトを GitHub と連携させる手順です。

## 1. Git ユーザー情報の設定（初回のみ）

以下のコマンドで Git のユーザー情報を設定してください：

```bash
git config --global user.name "あなたの名前"
git config --global user.email "your-email@example.com"
```

または、このリポジトリのみに設定する場合：

```bash
git config user.name "あなたの名前"
git config user.email "your-email@example.com"
```

## 2. 初回コミットの作成

ユーザー情報を設定した後、以下のコマンドで初回コミットを作成します：

```bash
git add .
git commit -m "Initial commit"
```

## 3. GitHub リポジトリの作成

1. [GitHub](https://github.com)にログインします
2. 右上の「+」アイコンをクリックし、「New repository」を選択
3. リポジトリ名を入力（例：`react-nextjs-training`）
4. 説明を追加（任意）
5. 公開設定を選択（Public または Private）
6. **「Initialize this repository with a README」のチェックは外す**（既にローカルにファイルがあるため）
7. 「Create repository」をクリック

## 4. リモートリポジトリの追加

GitHub でリポジトリを作成した後、表示される URL を使用してリモートを追加します：

```bash
git remote add origin https://github.com/あなたのユーザー名/react-nextjs-training.git
```

または、SSH を使用する場合：

```bash
git remote add origin git@github.com:あなたのユーザー名/react-nextjs-training.git
```

## 5. ブランチ名の設定（必要に応じて）

デフォルトブランチを`main`に設定：

```bash
git branch -M main
```

## 6. コードのプッシュ

以下のコマンドで GitHub にコードをプッシュします：

```bash
git push -u origin main
```

## 完了！

これでプロジェクトが GitHub と連携されました。今後は以下のコマンドで変更をプッシュできます：

```bash
git add .
git commit -m "コミットメッセージ"
git push
```

## トラブルシューティング

### 認証エラーが発生する場合

GitHub の認証方法が変更されている場合があります。以下のいずれかの方法で認証できます：

1. **Personal Access Token (PAT) を使用**

   - GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
   - 新しいトークンを生成し、パスワードの代わりに使用

2. **GitHub CLI を使用**

   ```bash
   gh auth login
   ```

3. **SSH キーを使用**
   - SSH キーを生成して GitHub に登録
