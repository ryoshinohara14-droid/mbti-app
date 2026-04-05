# 16タイプ診断アプリ

## ファイル構成

```
mbti-final/
├── package.json
├── app.json
├── babel.config.js
├── tsconfig.json
├── app/
│   ├── _layout.tsx      # Stack ナビ設定
│   ├── index.tsx        # Home画面
│   ├── quiz.tsx         # Quiz画面
│   ├── result.tsx       # Result画面
│   └── type-detail.tsx  # TypeDetail画面
└── src/
    ├── data/
    │   ├── questions.ts
    │   └── resultData.ts
    ├── utils/
    │   ├── diagnosis.ts
    │   └── theme.ts
    └── components/
        └── ProgressBar.tsx
```

## 既存Expoテンプレートへの適用手順

```bash
# 1. 不要な初期ファイルを削除
rm -rf app/ components/ constants/ hooks/

# 2. このZIPの内容をすべてコピー

# 3. 依存インストール
npm install

# 4. 起動
npx expo start
```

## 起動方法

| 方法 | 手順 |
|------|------|
| Expo Go (実機) | QRコードをスキャン |
| iOS シミュレーター | i キー |
| Android エミュレーター | a キー |
| ブラウザ確認 | w キー |
