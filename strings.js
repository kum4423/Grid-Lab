// ポップアップUIの表示言語文字列(日本語 / English)
"use strict";

const languageList = [
  { id: "ja", label: "日本語" },
  { id: "en", label: "English" },
];

const STRINGS = {
  ja: {
    tabHome: "ホームページ",
    tabChannel: "チャンネルページ",
    tabSettings: "設定",

    homePreviewLabel: "動画グリッドのプレビュー",
    sectionToggles: "表示切り替え",
    hideShort: "ショート動画を非表示",
    hideChannelProfile: "チャンネルアイコンを非表示",
    displayFullTitle: "動画タイトルを全文表示",
    displayFullTitleDesc: "2行で省略されるタイトルを折り返し表示します",
    dynamicVideo: "画面幅に応じて自動調整",
    dynamicVideoDesc: "ウィンドウを縮めたとき1行あたりの表示数を自動で減らします",

    sectionPerRow: "1行あたりの表示数",
    videoPerRow: "1行あたりの動画数",
    postPerRow: "1行あたりの投稿数",
    shelfItemPerRow: "1行あたりのショート数",
    shelfItemPerRowHint:
      "ホーム/登録チャンネルフィードに表示されるショート棚の1行あたりの表示数です",

    channelPreviewLabel: "チャンネルページのプレビュー",
    channelWideLayout: "幅いっぱいに表示(ワイドレイアウト)",
    channelVideoPerRow: "1行あたりの動画数",
    channelShelfItemPerRow: "1行あたりのショート数",

    sectionLanguage: "言語",

    themeGroupBasic: "ベーシック",
    themeGroupHue: "色相拡充",
    themeGroupConcept: "コンセプト",
    themeGroupLight: "ライト系",
    themeHint:
      "配色はこのポップアップの見た目だけを変更します。YouTube側の表示には影響しません。",
    themeModeLight: "(ライト)",
    themeModeDark: "(ダーク)",

    footerOriginal: "元プロジェクト",
    footerRate: "評価する",
  },
  en: {
    tabHome: "Home",
    tabChannel: "Channel",
    tabSettings: "Settings",

    homePreviewLabel: "Video grid preview",
    sectionToggles: "Display toggles",
    hideShort: "Hide Shorts",
    hideChannelProfile: "Hide channel icons",
    displayFullTitle: "Show full video titles",
    displayFullTitleDesc: "Wraps titles that would otherwise be truncated to 2 lines",
    dynamicVideo: "Auto-adjust to window width",
    dynamicVideoDesc: "Automatically reduces items per row when the window is narrowed",

    sectionPerRow: "Items per row",
    videoPerRow: "Videos per row",
    postPerRow: "Posts per row",
    shelfItemPerRow: "Shorts per row",
    shelfItemPerRowHint:
      "Number of items per row for the Shorts shelf shown on the home/subscriptions feed",

    channelPreviewLabel: "Channel page preview",
    channelWideLayout: "Use full width (wide layout)",
    channelVideoPerRow: "Videos per row",
    channelShelfItemPerRow: "Shorts per row",

    sectionLanguage: "Language",

    themeGroupBasic: "Basic",
    themeGroupHue: "More hues",
    themeGroupConcept: "Concept",
    themeGroupLight: "Light",
    themeHint:
      "This color theme only changes the look of this popup. It does not affect YouTube itself.",
    themeModeLight: "(Light)",
    themeModeDark: "(Dark)",

    footerOriginal: "Original project",
    footerRate: "Rate it",
  },
};

function t(lang, key) {
  const dict = STRINGS[lang] || STRINGS.ja;
  return dict[key] || STRINGS.ja[key] || key;
}
