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

## メンバーページに論文カードを載せる（Contentful）

メンバーの **業績 (achievement)** に、論文ページのURLだけの行を書くと、論文カードに変わる。
見出しは自由に書けるので、年別・国際/国内別など好きな分け方ができる。

```markdown
## 国際会議
https://www.miyashita.com/researches/xxxx
https://www.miyashita.com/researches/yyyy

## 国内会議
https://www.miyashita.com/researches/zzzz
```

- URLは、論文ページを開いてアドレスバーからコピーする
- 並び順や分け方を変えるときは、行を切り貼りする
- `[タイトル](URL)` と書いた場合や、同じ行に他の文字がある場合は、カードにならず今まで通りリンクになる
- 論文が見つからないURLは、ただのリンクとして表示される
- 論文を更新したときは、メンバーページの再生成（60秒間隔）で反映される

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
