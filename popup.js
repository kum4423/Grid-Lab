"use strict";

const { useState, useEffect, useRef } = React;
const h = React.createElement;

const MANIFEST_VERSION = (() => {
  try {
    return chrome.runtime.getManifest().version;
  } catch (e) {
    return "";
  }
})();

// ---------- storage hook ----------
function useStorageState(key) {
  const [value, setValue] = useState(defaultSetting[key]);
  const [isLoaded, setIsLoaded] = useState(false);
  const skipNextWrite = useRef(true);

  useEffect(() => {
    let cancelled = false;
    getStorage(key).then((v) => {
      if (cancelled) return;
      setValue(v);
      setIsLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [key]);

  useEffect(() => {
    if (skipNextWrite.current) {
      // 初回ロード直後の書き込みはスキップ(ロードした値をそのまま書き戻さない)
      skipNextWrite.current = false;
      return;
    }
    if (!isLoaded) return;
    setStorage({ [key]: value });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return [value, setValue, isLoaded];
}

// ---------- small UI atoms ----------
function Switch({ checked, onChange }) {
  return h(
    "label",
    { className: "switch" },
    h("input", {
      type: "checkbox",
      checked: !!checked,
      onChange: (e) => onChange(e.target.checked),
    }),
    h("span", { className: "switch-track" })
  );
}

function SwitchRow({ storageKey, label, description }) {
  const [value, setValue, isLoaded] = useStorageState(storageKey);
  if (!isLoaded) return null;
  return h(
    "div",
    { className: "row" },
    h(
      "div",
      { className: "row-switch", onClick: () => setValue(!value) },
      h(
        "div",
        { className: "row-switch-text" },
        h("span", { className: "row-label" }, label),
        description ? h("span", { className: "row-desc" }, description) : null
      ),
      h(Switch, {
        checked: value,
        onChange: (v) => setValue(v),
      })
    )
  );
}

function SliderRow({ storageKey, label, min, max, hint, onLiveChange }) {
  const [value, setValue, isLoaded] = useStorageState(storageKey);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (isLoaded && onLiveChange) onLiveChange(draft);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, isLoaded]);

  if (!isLoaded) return null;

  return h(
    "div",
    { className: "row" },
    h(
      "div",
      { className: "row-slider-head" },
      h("span", { className: "row-label" }, label),
      h("span", { className: "row-value" }, draft)
    ),
    h("input", {
      type: "range",
      min,
      max,
      step: 1,
      value: draft,
      // 溝の塗り(アクセント色)の長さ。popup.css の --pct で使う
      style: { "--pct": ((draft - min) / (max - min)) * 100 + "%" },
      onChange: (e) => setDraft(Number(e.target.value)),
      onMouseUp: () => setValue(draft),
      onTouchEnd: () => setValue(draft),
      onKeyUp: () => setValue(draft),
    }),
    hint ? h("p", { className: "hint" }, hint) : null
  );
}

// ---------- live preview ----------
function Preview({ columns, label }) {
  const cols = Math.max(1, Math.min(columns || 1, 8));
  return h(
    "div",
    { className: "preview" },
    h("div", { className: "preview-label" }, label),
    h(
      "div",
      {
        className: "preview-grid",
        style: { gridTemplateColumns: `repeat(${cols}, 1fr)` },
      },
      Array.from({ length: cols }).map((_, i) =>
        h(
          "div",
          { className: "preview-card", key: i },
          h("div", { className: "preview-thumb" }),
          h(
            "div",
            { className: "preview-meta" },
            h("div", { className: "preview-line" }),
            h("div", { className: "preview-line short" })
          )
        )
      )
    )
  );
}

// ---------- theme picker ----------
function ThemeSwatch({ theme, selected, onSelect, lang }) {
  return h(
    "button",
    {
      type: "button",
      className: "theme-swatch" + (selected ? " selected" : ""),
      "data-theme": theme.id,
      onClick: () => onSelect(theme.id),
      title:
        theme.label +
        (theme.mode === "light"
          ? t(lang, "themeModeLight")
          : t(lang, "themeModeDark")),
    },
    h(
      "span",
      { className: "theme-swatch-preview" },
      h("span", { className: "theme-swatch-dot" }),
      h("span", { className: "theme-swatch-bar" })
    ),
    h("span", { className: "theme-swatch-label" }, theme.label),
    selected
      ? h("i", { className: "theme-swatch-check", "aria-hidden": "true" }, "✓")
      : null
  );
}

function ThemeTab({ theme, setTheme, lang, setLang }) {
  const groups = [
    {
      label: t(lang, "themeGroupBasic"),
      ids: ["red", "red-light", "blue", "green", "purple", "amber", "teal", "sepia"],
    },
    {
      label: t(lang, "themeGroupHue"),
      ids: ["rose", "slate", "nord", "crimson"],
    },
    {
      label: t(lang, "themeGroupConcept"),
      ids: ["oled", "catppuccin", "dracula", "solarized"],
    },
    {
      label: t(lang, "themeGroupLight"),
      ids: ["white", "mint", "lavender", "sky"],
    },
  ];

  const themeMap = Object.fromEntries(themeList.map((th) => [th.id, th]));

  return h(
    React.Fragment,
    null,
    h("div", { className: "section-title" }, t(lang, "sectionLanguage")),
    h(
      "div",
      { className: "lang-switch" },
      languageList.map((l) =>
        h(
          "button",
          {
            type: "button",
            key: l.id,
            className: "lang-btn" + (lang === l.id ? " active" : ""),
            onClick: () => setLang(l.id),
          },
          l.label
        )
      )
    ),

    groups.map(({ label, ids }) =>
      h(
        React.Fragment,
        { key: label },
        h("div", { className: "section-title" }, label),
        h(
          "div",
          { className: "theme-grid" },
          ids.map((id) =>
            h(ThemeSwatch, {
              key: id,
              theme: themeMap[id],
              selected: theme === id,
              onSelect: setTheme,
              lang,
            })
          )
        )
      )
    ),
    h(
      "p",
      { className: "hint", style: { marginTop: "10px" } },
      t(lang, "themeHint")
    )
  );
}

// ---------- tab icons (線画。色は currentColor / .active で変わる) ----------
const TAB_ICONS = {
  home: ["M3 10.5 12 3l9 7.5", "M5 9.5V20h5v-6h4v6h5V9.5"],
  channel: ["M3 6.5h18v11H3z", "M10 9.8v4.4l4-2.2z"],
  settings: ["M4 7h9", "M17 7h3", "M4 17h3", "M11 17h9", "M15 5v4", "M9 15v4"],
};

function TabIcon({ name }) {
  return h(
    "svg",
    { className: "tab-icon", viewBox: "0 0 24 24", "aria-hidden": "true" },
    TAB_ICONS[name].map((d) => h("path", { key: d, d }))
  );
}

// ---------- tabs ----------
function HomeTab({ lang }) {
  const [previewCols, setPreviewCols] = useState(defaultSetting[KeyVideoPerRow]);

  return h(
    React.Fragment,
    null,
    h(Preview, { columns: previewCols, label: t(lang, "homePreviewLabel") }),

    h("div", { className: "section-title" }, t(lang, "sectionToggles")),
    h(
      "div",
      { className: "panel" },
      h(SwitchRow, { storageKey: KeyHideShort, label: t(lang, "hideShort") }),
      h(SwitchRow, {
        storageKey: KeyHideChannelProfile,
        label: t(lang, "hideChannelProfile"),
      }),
      h(SwitchRow, {
        storageKey: KeyDisplayFullTitle,
        label: t(lang, "displayFullTitle"),
        description: t(lang, "displayFullTitleDesc"),
      }),
      h(SwitchRow, {
        storageKey: KeyDynamicVideo,
        label: t(lang, "dynamicVideo"),
        description: t(lang, "dynamicVideoDesc"),
      })
    ),

    h("div", { className: "section-title" }, t(lang, "sectionPerRow")),
    h(
      "div",
      { className: "panel" },
      h(SliderRow, {
        storageKey: KeyVideoPerRow,
        label: t(lang, "videoPerRow"),
        min: 1,
        max: 15,
        onLiveChange: setPreviewCols,
      }),
      h(SliderRow, {
        storageKey: KeyPostPerRow,
        label: t(lang, "postPerRow"),
        min: 1,
        max: 6,
      }),
      h(SliderRow, {
        storageKey: KeyShelfItemPerRow,
        label: t(lang, "shelfItemPerRow"),
        min: 1,
        max: 12,
        hint: t(lang, "shelfItemPerRowHint"),
      })
    )
  );
}

function ChannelTab({ lang }) {
  const [previewCols, setPreviewCols] = useState(
    defaultSetting[KeyChannelPageVideoPerRow]
  );

  return h(
    React.Fragment,
    null,
    h(Preview, { columns: previewCols, label: t(lang, "channelPreviewLabel") }),

    h("div", { className: "section-title" }, t(lang, "sectionToggles")),
    h(
      "div",
      { className: "panel" },
      h(SwitchRow, {
        storageKey: KeyChannelPageWideLayout,
        label: t(lang, "channelWideLayout"),
      })
    ),

    h("div", { className: "section-title" }, t(lang, "sectionPerRow")),
    h(
      "div",
      { className: "panel" },
      h(SliderRow, {
        storageKey: KeyChannelPageVideoPerRow,
        label: t(lang, "channelVideoPerRow"),
        min: 1,
        max: 15,
        onLiveChange: setPreviewCols,
      }),
      h(SliderRow, {
        storageKey: KeyChannelPageShelfItemPerRow,
        label: t(lang, "channelShelfItemPerRow"),
        min: 1,
        max: 15,
      })
    )
  );
}

// ---------- root ----------
function App() {
  const [tab, setTab] = useState("home");
  const [enabled, setEnabled, isLoaded] = useStorageState(KeyExtensionStatus);
  const [theme, setTheme, themeLoaded] = useStorageState(KeyPopupTheme);
  const [lang, setLang, langLoaded] = useStorageState(KeyPopupLanguage);

  useEffect(() => {
    if (!themeLoaded) return;
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme, themeLoaded]);

  useEffect(() => {
    if (!langLoaded) return;
    document.documentElement.setAttribute("lang", lang);
  }, [lang, langLoaded]);

  if (!isLoaded || !themeLoaded || !langLoaded) return null;

  return h(
    React.Fragment,
    null,
    h(
      "div",
      { className: "header" },
      h(
        "div",
        { className: "brand" },
        h("img", {
          className: "brand-mark",
          src: "images/gridLab-64.png",
          width: 28,
          height: 28,
          alt: "",
        }),
        h(
          "div",
          { className: "brand-title" },
          "Grid Lab",
          h("small", null, "YouTube layout tweaks  v" + MANIFEST_VERSION)
        )
      ),
      h(
        "div",
        { className: "master-toggle" },
        h("span", { className: "master-toggle-label" }, enabled ? "ON" : "OFF"),
        h(Switch, { checked: enabled, onChange: setEnabled })
      )
    ),

    h(
      "div",
      { className: "tabs" },
      h(
        "button",
        {
          className: "tab-btn" + (tab === "home" ? " active" : ""),
          onClick: () => setTab("home"),
        },
        h(TabIcon, { name: "home" }),
        t(lang, "tabHome")
      ),
      h(
        "button",
        {
          className: "tab-btn" + (tab === "channel" ? " active" : ""),
          onClick: () => setTab("channel"),
        },
        h(TabIcon, { name: "channel" }),
        t(lang, "tabChannel")
      ),
      h(
        "button",
        {
          className: "tab-btn" + (tab === "settings" ? " active" : ""),
          onClick: () => setTab("settings"),
        },
        h(TabIcon, { name: "settings" }),
        t(lang, "tabSettings")
      )
    ),

    h(
      "main",
      { className: tab !== "settings" && !enabled ? "disabled" : "" },
      tab === "home"
        ? h(HomeTab, { lang })
        : tab === "channel"
        ? h(ChannelTab, { lang })
        : h(ThemeTab, { theme, setTheme, lang, setLang })
    ),

    h(
      "footer",
      null,
      h(
        "a",
        {
          href: "https://github.com/sapondanaisriwan/youtube-row-fixer",
          target: "_blank",
          rel: "noopener noreferrer",
        },
        t(lang, "footerOriginal")
      ),
      h(
        "a",
        {
          href: "https://github.com/sapondanaisriwan/youtube-row-fixer",
          target: "_blank",
          rel: "noopener noreferrer",
        },
        t(lang, "footerRate")
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));
