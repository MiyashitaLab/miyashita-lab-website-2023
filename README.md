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

ニュースの「発表論文」に論文を追加すると、本文の後に論文カード（研究紹介）が並んで表示される。
ページは「本文 → 研究紹介（論文カード） → 本文（発表論文の後）」の順に表示される。

1. 発表した論文を研究ページ用に登録する（今まで通り）。受賞・認定があれば論文の **表彰** 欄に入力する（例：`対話発表賞（一般）`、`レコメンデモ認定`。複数あればEnterで追加）
2. ニュースを作成し、**本文** には概要（日程・場所・発表件数・お礼など）だけを書く
3. 「発表論文」→「Add existing content」で論文を選ぶ。タイトル・著者・サムネイル・表彰・研究ページへのリンクが自動で入り、発表数・表彰数も集計される
4. 並び順は「発表論文」でドラッグして変更
5. 【各賞について】など、カードの後に載せたい内容は **本文（発表論文の後）** に書く（任意）

論文を更新すると、それを載せているニュースのページも自動で再生成される。

### スキーマの追加

Contentfulへのスキーマ追加はスクリプトで行う（既にあるものはスキップされる）。
Contentfulの画面から手で作る場合も、コンテンツタイプIDとフィールドIDは `scripts/contentful/add-conference-report.mjs` と同じにする（コードがIDで参照しているため）。
`.env.local` の `CONTENTFUL_MANAGEMENT_TOKEN` には有効なCMAトークンが必要。
`CONTENTFUL_ENVIRONMENT` を指定すればsandbox環境で先に試せる。

```shell
$ npm run contentful:add-conference-report             # ドライラン（変更内容の確認のみ）
$ npm run contentful:add-conference-report -- --apply  # 反映
```

## メンバーページの研究セクションの書き方（Contentful）

メンバーの「研究セクション」に追加すると、自己紹介と業績の間に、見出し付きで論文カードが並ぶ。
見出しと論文は自由に決められるので、年別・国際/国内別など好きな分け方ができる。

1. メンバーの「研究セクション」→「Create new entry」でセクションを作る
2. **管理用の名前** に、他の人と区別できる名前を付ける（例：`宮下芳明_2025年`。サイトには表示されない）
3. **見出し** を書き、**論文** を選ぶ。必要なら **説明文** も書く（任意、Markdown）
4. セクションと論文の並び順はドラッグで変更
5. セクションとメンバーの両方をPublishする

同じ論文を複数のセクションに載せてもよい。新しい論文は自動では追加されないので、各自でセクションに追加する。

スキーマの追加は、学会参加報告と同じくスクリプトで行う。

```shell
$ npm run contentful:add-research-section             # ドライラン（変更内容の確認のみ）
$ npm run contentful:add-research-section -- --apply  # 反映
```

セクションの編集をすぐ反映するには、ContentfulのWebhookが `researchSection` でも `/api/isr` を呼ぶようにする（呼ばれない場合も、メンバーページは60秒間隔で再生成される）。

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
