<div align="center">

<img src="images/gridLab-128.png" width="96" alt="Grid Labのアイコン">

# Grid Lab

**YouTubeの並びを、好きな列数に。**<br>
ホームとチャンネルページのレイアウトを調整する Firefox アドオン

[![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-入手する-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/ja/firefox/addon/grid-lab/)
![Firefox](https://img.shields.io/badge/Firefox-140%2B-20123A?style=flat-square&logo=firefoxbrowser&logoColor=white)
![Manifest](https://img.shields.io/badge/Manifest-V3-1f5fbf?style=flat-square)
![Themes](https://img.shields.io/badge/Themes-20-8A2BE2?style=flat-square)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/dark.png">
  <img src="docs/light.png" width="880" alt="Grid Labのポップアップ。ホームページ、チャンネルページ、設定の3画面">
</picture>

</div>

---

## ✨ できること

1行あたりの表示数を変えると、サムネイルの大きさもそれに合わせて変わります。

### 🏠 ホームページ

| | 機能 | 内容 |
|:-:|---|---|
| 🎞️ | **動画の列数** | 1行あたり 1〜15 |
| 📝 | **投稿の列数** | 1行あたり 1〜6 |
| 📱 | **ショートの列数** | 1行あたり 1〜12 |
| 📐 | **自動調整** | 画面幅に応じて列数を減らす |
| 🙈 | **非表示** | ショート動画・チャンネルアイコン |
| 🔤 | **タイトル全文表示** | 省略されるタイトルを折り返して表示 |

### 📺 チャンネルページ

| | 機能 | 内容 |
|:-:|---|---|
| 🎞️ | **動画の列数** | 1行あたり 1〜15 |
| 📱 | **ショートの列数** | 1行あたり 1〜15 |
| ↔️ | **ワイドレイアウト** | 画面の幅いっぱいに表示 |

## 🎨 配色テーマ

ポップアップの配色は20種類。表示言語は **日本語 / English** を切り替えられます。

<div align="center">
  <img src="docs/themes.png" width="880" alt="配色テーマの例。Nord、Catppuccin、Mint Light、Lavender Light">
</div>

テーマはポップアップの見た目だけを変えます。YouTube側の表示には影響しません。

<details>
<summary><b>テーマ一覧</b></summary>

<div align="center">
  <img src="docs/themes-all-1.png" width="880" alt="全20テーマ(1/2): YouTube Red、Ocean Blue、Forest Green、Grape Purple、Sunset Amber、Teal、Sepia、Rose Pink、Slate">
  <img src="docs/themes-all-2.png" width="880" alt="全20テーマ(2/2): Nord、Crimson、OLED Black、Catppuccin、Dracula、Solarized Dark、Pure White、Mint Light、Lavender Light、Sky Light">
</div>

| グループ | テーマ |
|---|---|
| ベーシック | YouTube Red（ダーク / ライト）、Ocean Blue、Forest Green、Grape Purple、Sunset Amber、Teal、Sepia |
| 色相拡充 | Rose Pink、Slate、Nord、Crimson |
| コンセプト | OLED Black、Catppuccin、Dracula、Solarized Dark |
| ライト系 | Pure White、Mint Light、Lavender Light、Sky Light |
</details>

## 🚀 はじめかた

**[Firefox Add-ons からインストール](https://addons.mozilla.org/ja/firefox/addon/grid-lab/)** して、YouTubeを開くだけです。

## 🎮 使い方

1. ツールバーの Grid Lab アイコンをクリック
2. **ホームページ / チャンネルページ** のタブを選ぶ
3. スライダーとスイッチで調整（列数はプレビューで確認できます）

右上の **ON / OFF** で、拡張機能全体を切り替えられます。

## 🛠️ 困ったときは

<details>
<summary><b>設定が反映されない</b></summary>

インストール直後やON/OFFの切り替え直後は、開いているYouTubeのタブに反映されないことがあります。タブを再読み込みしてください。
</details>

<details>
<summary><b>表示が崩れる</b></summary>

YouTube側のページ構造が変わると、表示に影響が出ることがあります（元プロジェクトと同様の制約です）。
</details>

## 👩‍💻 開発者向け

<details>
<summary><b>一時的なアドオンとして読み込む</b></summary>

```bash
git clone https://github.com/kum4423/Grid-Lab.git
```

1. Firefoxで `about:debugging#/runtime/this-firefox` を開く
2. 「一時的なアドオンを読み込む」をクリック
3. フォルダ内の `manifest.json` を選択

一時的なアドオンは、Firefoxを再起動すると消えます。
</details>

<details>
<summary><b>自分で署名してインストールする</b></summary>

Mozilla公式の `web-ext` で、自己配布用の署名を取得できます。
APIキーは [AMO開発者ハブ](https://addons.mozilla.org/developers/addon/api/key/) で発行します。
`manifest.json` の `browser_specific_settings.gecko.id` は、自分のIDに変更してください。

```bash
npm install -g web-ext
cd Grid-Lab
web-ext sign --channel=unlisted --api-key=<AMO_JWT_ISSUER> --api-secret=<AMO_JWT_SECRET>
```

できた `.xpi` を Firefox にドラッグ＆ドロップするとインストールできます。
</details>

<details>
<summary><b>技術的な仕組み</b></summary>

- Manifest V3。YouTubeのページには `content_script.js` を静的に注入
- 列数は `ytd-rich-item-renderer` の幅を CSS の `width: ... !important` で上書きして変更。YouTubeがインラインで `style.width` を設定するため、CSSカスタムプロパティやprototype patchには依存しない
- ショートの非表示、タイトル全文表示、ワイドレイアウトも `<style>` タグの注入で実現
- ポップアップはビルド不要の React（ローカルに同梱、CDN不使用）
- テーマは `<html data-theme="...">` と CSSカスタムプロパティで切り替え。追加するときは `popup.html` に配色、`storage-key.js` の `themeList` に項目、`popup.js` のグループにIDを足す
- 選んだテーマは `popupTheme` キーで保存し、YouTube側の設定（`settingKey`）とは独立
</details>

## 📄 ライセンス

[sapondanaisriwan/youtube-row-fixer](https://github.com/sapondanaisriwan/youtube-row-fixer)（MIT License）を参考に、Firefox向けに作り直したものです。
