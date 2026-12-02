# シン・miyashita.com

## Getting Started

1. 任意の手段でNode.jsを入れる（v24以上）
https://nodejs.org/ja/
2. `$ git clone https://github.com/MiyashitaLab/shin-miyashita.com.git`
3. `$ npm install`

## Storybook

https://miyashitalab.github.io/miyashita-lab-website-2023/

## コンポーネントの作成

### パーツコンポーネント
ページ内で使用するコンポーネントを作成する。

`$ hygen component ui`

### ページコンポーネント
ページコンポーネントを作成する。
Next.jsの`/pages`ではルーティングとデータの取得のみを行い、表示はページコンポーネントに任せる。

`$ hygen component page`

## 学会参加報告の書き方（Contentful）

ニュースの「発表一覧」に「学会発表」エントリを追加すると、本文の後に論文カードが並んで表示される。

1. ニュースを作成し、本文には概要（日程・場所・発表件数・お礼など）だけを書く
2. 「発表一覧」→「Add content」→「学会発表」で発表ごとにエントリを作成
   - **管理用の名前**: Contentfulの一覧で見分けるための名前（例：`EC2025 AromaSynth`）。サイトには表示されない
   - **論文**: 研究ページに登録済みの論文を選ぶ。タイトル・著者・サムネイル・研究ページへのリンクが自動で入る
   - **表彰**: 賞・認定の名前（例：`対話発表賞（一般）`、`レコメンデモ認定`）。金色のバッジで表示され、表彰数も集計される
   - **発表形式**: `登壇発表` / `デモ発表` / `ポスター発表` など（任意）
   - タイトル・著者・サムネイル画像・リンクURL（上書き）: 論文が未登録のとき、または論文と違う内容を出したいときだけ入力
3. 並び順は「発表一覧」でドラッグして変更

論文や学会発表を更新すると、それを載せているニュースのページも自動で再生成される（webhookの `model` に `conferencePresentation` を渡す設定が必要）。

### スキーマの追加

Contentfulへのスキーマ追加はスクリプトで行う（既にあるものはスキップされる）。
Contentfulの画面から手で作る場合も、コンテンツタイプIDとフィールドIDは `scripts/contentful/add-conference-report.mjs` と同じにする（コードがIDで参照しているため）。
`.env.local` の `CONTENTFUL_MANAGEMENT_TOKEN` には有効なCMAトークンが必要。
`CONTENTFUL_ENVIRONMENT` を指定すればsandbox環境で先に試せる。

```shell
$ npm run contentful:add-conference-report             # ドライラン（変更内容の確認のみ）
$ npm run contentful:add-conference-report -- --apply  # 反映
```

## 依存関係

何のためにパッケージを追加したのかを忘れないようにするためのメモ。
package.jsonに追加したらここにも書く。

- tailwindcss, postcss, autoprefixer
  - tailwindcssを使うために必要
- @storybook/*, storybook
  - storybookを使うために必要
  - npx sb initで自動追加された
- tiny-segmenter
  - 適切な箇所で日本語文を改行するために使う
- classnames
  - classNameを扱いやすくするために使う
- sharp
  - next.jsの画像最適化が高速になるのでインストールが推奨されている
- contentful
  - contentfulのデータを取得するのに使う
- contentful-management
  - entryのsnapshotを取得するのに使う
  - unpublishやslugを変えた場合、revalidateに変更前の値が必要なのでsnapshotの取得が必要
- react-pdf
  - reactでスライドPDFを表示するのに使う
- react-markdown, rehype-raw, remark-gfm
  - markdownをreactで表示するのに使う
- cf-content-types-generator
  - contentfulのモデルスキーマからTypeScriptの型データを生成するのに使う
- hygen
  - コンポーネントの雛形を作るために使う
- eslint-plugin-tailwindcss
  - tailwindcssのクラス名をeslintでチェックするために必要
- eslint-config-next
  - next.jsのeslint設定
  - @typescript-eslint/parserはこれに含まれている
- @faker-js/faker
  - story用ダミーデータを生成するのに使う
