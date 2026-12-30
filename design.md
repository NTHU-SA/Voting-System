---
version: alpha
name: Neutral Tool UI
description: 白底、中性灰文字、紫調灰表面，搭配單一紫色強調色、以細邊框分層的工具型介面。適用於資料密集的 Web App、後台、目錄瀏覽與規劃工具。
colors:
  # ── 強調色（全站唯一）。主視覺色票：#6E619C
  primary: "#6E619C"
  primary-hover: "#5D4F8B"
  primary-active: "#4D4076"
  on-primary: "#FFFFFF"
  # ── 表面：白底，第二層用紫調灰。主視覺色票：#DCDBE6
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-sunken: "#F3F3F7"
  surface-hover: "#F3F3F7"
  surface-active: "#DCDBE6"
  border: "#2D26501F"
  # ── 文字（四階中性灰）。主視覺色票：#303031、#8A8B8C
  text-primary: "#303031"
  text-secondary: "#4D4D4E"
  text-tertiary: "#6C6C6D"
  text-muted: "#8A8B8C"
  # ── 狀態：原色用於圓點與填色；-text 用於亮色模式的文字、圖示與錯誤外框（暗色模式優先用原色，對比不足時見 Colors）
  success: "#5CC184"
  success-text: "#16884F"
  warning: "#E7C869"
  warning-text: "#8D7102"
  danger: "#E17E6D"
  danger-text: "#B85A4A"
  danger-hover: "#A44839"
  info: "#67B5E1"
  info-text: "#2C7DA7"
  highlight: "#9281D4"
  highlight-text: "#7A69BA"
  # ── 分類資料色：依 1 → 8 順序分配，不自動循環，冷暖交錯
  data-1: "#9281D4"  # 薰衣草紫
  data-2: "#E17E6D"  # 珊瑚紅
  data-3: "#A4E9DB"  # 薄荷綠
  data-4: "#E7C869"  # 芥末黃（新增）
  data-5: "#67B5E1"  # 天空藍（新增）
  data-6: "#E391B8"  # 莓果粉（新增）
  data-7: "#5CC184"  # 草綠
  data-8: "#C5997A"  # 駝色
  on-data: "#1F1F20"  # 資料色色塊上的文字，8 色上都 ≥ 4.5:1
  # ── 數量色階（品牌單色階）：主色色相、由淺到深，用於熱力圖與「多寡」；暗色模式反過來由深到淺
  seq-1: "#B8B3CF"
  seq-2: "#9991BD"
  seq-3: "#796EA5"
  seq-4: "#5A4F81"
  seq-5: "#39344D"
  seq-1-dark: "#4E4866"
  seq-2-dark: "#6A618E"
  seq-3-dark: "#887CB5"
  seq-4-dark: "#A9A1CE"
  seq-5-dark: "#CECBE0"
  # ── 暗色模式對應
  primary-hover-dark: "#796DA8"
  primary-text-dark: "#9A8FC8"
  background-dark: "#141317"
  surface-dark: "#141317"
  surface-sunken-dark: "#0B0B0E"
  surface-hover-dark: "#242329"
  surface-active-dark: "#35343B"
  border-dark: "#FFFFFF1A"
  text-primary-dark: "#F1F3F5"
  text-secondary-dark: "#D1D1D2"
  text-tertiary-dark: "#A4A4A6"
  text-muted-dark: "#717173"
  # ── 主視覺色塊（品牌單色）：只用主視覺色票的明暗。炭黑是主角，代表形狀用 primary，霧紫與淡紫灰陪襯；只用於主視覺色塊與代表形狀，不用於 UI 元件、文字、圖表
  shape-ink: "#303031"
  shape-mist: "#ACA6C2"
  shape-pale: "#DCDBE6"
  # ── 暗色模式明暗對調：炭黑色塊變成淡紫灰，淡紫灰變成深灰
  shape-ink-dark: "#DCDBE6"
  shape-mist-dark: "#646076"
  shape-pale-dark: "#3D3C43"
  # ── 頁尾：整頁捲動的頁面共用深色頁尾
  footer-bg: "#303031"
  footer-bg-dark: "#222224"
typography:
  display:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.25
  headline-lg:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.35
  headline-md:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.35
    fontFeature: '"cv05", "cv06", "cv12", "cv13", "ss07"'
  wordmark:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: '"cv05", "cv06", "cv12", "cv13", "ss07"'
  title-lg:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
  title-md:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.4
  title-sm:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"cv05", "cv06", "cv12", "cv13", "ss07"'
  body-lg:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  control-lg:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
  control:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
  control-sm:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1
  caption:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  overline:
    fontFamily: Inter, Noto Sans TC, system-ui, sans-serif
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  4xl: 48px
  5xl: 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 14px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 14px
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-primary}"
  button-secondary-active:
    backgroundColor: "{colors.surface-active}"
    textColor: "{colors.text-primary}"
  button-tertiary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 14px
  button-danger:
    backgroundColor: "{colors.danger-text}"
    textColor: "{colors.on-primary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 14px
  button-danger-hover:
    backgroundColor: "{colors.danger-hover}"
    textColor: "{colors.on-primary}"
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.control-lg}"
    rounded: "{rounded.lg}"
    height: 44px
    padding: 0 18px
  button-secondary-lg:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.control-lg}"
    rounded: "{rounded.lg}"
    height: 44px
    padding: 0 18px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.control-sm}"
    rounded: "{rounded.sm}"
    height: 28px
    padding: 0 10px
  button-secondary-sm:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.control-sm}"
    rounded: "{rounded.sm}"
    height: 28px
    padding: 0 10px
  icon-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-tertiary}"
    rounded: "{rounded.md}"
    size: 36px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 12px
  input-touch:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 0 12px
  option-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 14px
  step-marker:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.full}"
    size: 28px
  step-marker-sm:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.full}"
    size: 20px
  step-marker-current:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  form-action-bar:
    backgroundColor: "{colors.surface}"
    padding: 12px 16px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  card-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-secondary}"
  badge:
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  toast:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 12px
  notice:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 12px
  calendar-event:
    backgroundColor: "{colors.data-1}"
    textColor: "{colors.on-data}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 4px 6px
  nav-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 14px
  nav-item-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-primary}"
  menu:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 4px
  menu-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-tertiary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0 12px
  menu-item-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-primary}"
  segmented-control:
    backgroundColor: "{colors.surface-hover}"
    rounded: "{rounded.full}"
    padding: 3px
  segmented-control-item:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 6px 10px
  segmented-control-item-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
  checkbox:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 16px
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.lg}"
    width: 512px
  tooltip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    width: 256px
  nav-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    padding: 12px
  side-panel:
    backgroundColor: "{colors.surface}"
    width: 384px
  footer:
    backgroundColor: "{colors.footer-bg}"
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.body-md}"
    padding: 64px 40px 48px
---

## Overview

清大學生會的服務以完成任務為優先。亮色介面用白底、中性灰文字、紫調灰表面，讓紫色的主要操作與選取狀態容易辨識。資料密集的工具與公開表單共用同一套視覺語言。

- 以 YAML 為色彩、字體、間距、圓角與元件預設值的來源。元件引用語意 token，在主題層切換明暗配色。
- 先用留白、文字深淺和細邊框建立層次。只在需要群組、選取或獨立操作時加容器。
- 先判斷使用者來做什麼，再決定是否需要介紹、導覽或步驟。不要為了套版增加操作。

## Colors

### 介面與文字

| 角色 | 選用方式 |
|---|---|
| `background`、`surface` | 頁面和卡片、面板、導覽、浮層同底色，以 1px `border` 分隔 |
| `surface-sunken` | 公告、表頭、步驟目前所在列等需要和頁面區隔的區域 |
| `surface-hover`、`surface-active` | 中性控制項的移入、按下底色，保留 YAML 已指定的靜態用法 |
| `primary` | 唯一的 UI 強調色，用於主要動作、連結、焦點、選取與勾選。避免大面積鋪色 |
| `primary-hover`、`primary-active` | 主按鈕互動時逐階加深，文字與圖示用 `on-primary` |
| `text-primary` | 標題、欄位值、主要資訊 |
| `text-secondary` | 段落、次要內容、導覽文字 |
| `text-tertiary` | 輔助說明、時間、未選取圖示 |
| `text-muted` | 停用或裝飾性內容、已有可見標籤的非必要 placeholder。搜尋無結果、分組標題與格式提示用可讀文字色 |

在 `surface-active` 上使用紫色文字時改用 `primary-hover`。所有文字都要以實際底色驗證對比，必要資訊不足 4.5:1 時改用對比足夠的中性文字階，保留圖示或文字說明其語意。

### 狀態、分類與數量

| 要表達什麼 | 配色 |
|---|---|
| 目前狀態 | 成功 `success`、警告 `warning`、錯誤或破壞性操作 `danger`、資訊 `info`、新功能 `highlight` |
| 項目身分 | 依 `data-1` → `data-8` 分配，篩選或排序後同一項目維持原色 |
| 數量多寡 | `seq-1` → `seq-5` 由少到多，暗色用對應 `-dark` 階。零值用 `surface-hover`，附少到多的圖例 |

- 狀態原色用於圓點和進度。亮色模式的短文字、圖示、錯誤框優先用 `*-text`，暗色模式優先用原色。狀態一律搭配文字。
- 自動分配超過八類時改用文字分組，或將可合理合併的項目以中性灰標為「其他」。不循環配色，使用者自選的標籤可以重複。
- 課表等實色色塊用 `data-1` 至 `data-8` 搭配 `on-data` 文字。分類圖表在主題層另定義 `chart-1` 至 `chart-8`，沿用分類順序，保留原色。分類色不暗示狀態，品牌 `shape-*` 不承載資料。

### Badge 淡底配對

分類標籤使用下表。將表中的淡底色定義在主題層，元件只讀對應的分類與主題。亮色八組文字統一用 `text-secondary`，暗色第一組用 `text-secondary-dark`，其餘用對應原色。

| 分類 | 亮色底 | 暗色底 | 暗色文字 |
|---|---|---|---|
| `data-1` | `#EEEBF8` | `#302B41` | `text-secondary-dark` |
| `data-2` | `#FAEAE8` | `#412B2A` | `data-2` |
| `data-3` | `#F0FBF9` | `#344242` | `data-3` |
| `data-4` | `#FBF6E7` | `#423B29` | `data-4` |
| `data-5` | `#E7F3FA` | `#263743` | `data-5` |
| `data-6` | `#FBEDF4` | `#422F3A` | `data-6` |
| `data-7` | `#E5F5EB` | `#24392F` | `data-7` |
| `data-8` | `#F6EFEA` | `#3B302D` | `data-8` |

### 暗色模式

- 頁面、表面及其狀態、邊框、文字、形狀與頁尾改用 YAML 對應的 `-dark` token。頁首依[視窗寬度](#學生會頁首)選用白色標誌。
- 主按鈕保持 `primary` 底和 `on-primary` 字，hover 用 `primary-hover-dark`。連結、選取線與焦點改用 `primary-text-dark`。
- 未指定主題時跟隨系統。若提供手動切換，保留跟隨系統的選項並記住選擇。

## Typography

載入 Inter 與 Noto Sans TC 可變字體，依 YAML 排序，英文和數字用 Inter，中文用 Noto Sans TC。可自行託管或使用字體服務。只對有 `fontFeature` 的樣式套用該設定。

| 情境 | 選用方式 |
|---|---|
| 介紹頁主標 | `display`，窄螢幕縮至 32px。需要分行時依語意斷句 |
| 一般頁面 | `headline-lg`，窄螢幕縮至 24px。下接 `title-lg` 小節與 `title-md` 分組 |
| 密集工具、詳細區、完成畫面 | `headline-md` 作為最高層標題，避免在 `headline-lg` 下重複使用 |
| 產品名稱、卡片與步驟 | 系統名用 `wordmark`，卡片與步驟標題用 `title-sm` |
| 段落 | 預設 `body-md`，導言可用 `body-lg`，密集列表與說明用 `body-sm`。中文完整句子至少 14px |
| 標籤與控制項 | 欄位標籤用 `label-md`，按鈕依尺寸用 `control-sm`、`control`、`control-lg` |
| 短資訊 | `caption` 限時間、數字與短標籤，`overline` 用於眉標或分組標題 |

- 表格數值、時間、計數與編號用 Inter 加 `tabular-nums`。需要抄錄的代碼另開 `"zero"` 區分 0 和 O。等寬字體留給程式碼。
- 長段落以 680px 為寬度上限。單行欄位省略時，提供可由鍵盤或觸控取得的完整內容。

## Layout

### 間距與響應式布局

採用 4px 網格。一般排版從 `spacing` 選值，緊鄰圖文用 `xs` 或 `sm`，元件與群組用 `md` 至 `xl`，大區塊用 `2xl` 以上。元件內距、線寬與固定尺寸依元件規格。

- 整頁捲動時，內容容器置中、最大寬度 1200px。頁首、內容與頁尾共用左右邊界，背景可延伸至視窗邊緣。
- 大於 992px 時左右留白 40px，至多 992px 時改為 24px，至多 520px 時改為 16px。
- 空間不足時收合導覽或側欄。768px 以下優先單欄操作，520px 以下主要按鈕可撐滿寬度。
- 滿版工作台可讓各欄獨立捲動，主區自適應，依可用視窗高度扣除頁首。避免同一區域出現兩個垂直捲軸。

### 首頁

| 使用者的需求 | 第一屏 |
|---|---|
| 單一且熟悉的任務 | 直接顯示表單或操作介面 |
| 操作前需要知道條件或後果 | 在操作上方放簡短說明 |
| 多個獨立任務 | 依優先順序提供清楚的入口 |
| 需要先理解服務或比較方案 | 可安排獨立介紹頁（Landing Page），清楚指出下一步 |
| 每天重複的工作 | 直接進入工作畫面 |

完整 Hero 與物理堆疊只在明確需要時加入。功能數量和需要解釋的程度分開判斷。

### 網站圖示（favicon）

使用者同時開啟多個學生會服務時，應能從分頁圖示認出各項服務。每個服務選一個代表主要用途的白色圖形，例如體育問卷用跑者、帳號中心用鑰匙。底色固定用 `primary`（`#6E619C`），圖形用 `on-primary`（白色）。不要使用學生會標誌、文字或多個小圖形。

優先使用正方形 SVG，在各頁的 `<head>` 以 `<link rel="icon" type="image/svg+xml" href="/favicon.svg">` 載入。在亮、暗色分頁上分別檢查 16×16px 和 32×32px 的圖示，確認縮小後仍能辨識輪廓。

### 學生會頁首

使用學生會官方標誌，維持原比例，替代文字為「國立清華大學學生會」。可在專案內託管下列圖檔。

| 視窗寬度 | 亮色模式 | 暗色模式 | 左側排列 |
|---|---|---|---|
| 桌機（>768px） | [紫色橫式標誌](https://static.nthusa.tw/brand/banners/purple-h.png) | [白色橫式標誌](https://static.nthusa.tw/brand/banners/white-h.png) | 橫式標誌、1px 垂直分隔線、系統名，間隔 16px |
| 手機（≤768px） | [紫色小標誌](https://static.nthusa.tw/brand/logos/purple.png) | [白色小標誌](https://static.nthusa.tw/brand/logos/white.png) | 28px 小標誌與系統名間隔 12px，單行排列、垂直置中，省略學生會全名與分隔線 |

- 右側依需求放導覽、語言、主題與操作。空間不足時先收合次要導覽，保留系統名與必要操作。以 320px 寬度檢查登入前後的頁首，確認沒有換行、截字或重疊，觸控目標至少 44×44px。
- 頁首用 `surface` 和底部細邊框。若已用系統名作為頁面主標，內容區直接從說明或任務開始。

### 共用頁尾

所有整頁捲動的頁面都使用完整深色頁尾，包含首頁、表單、內容頁與可整頁捲動的後台。各欄獨立捲動的滿版工作台可省略。

- 使用 `footer`，暗色主題換成 `footer-bg-dark`。標題、hover 與焦點用 `text-primary-dark`，說明和連結用 `text-secondary-dark`。
- 桌機依序為系統名稱與簡介、快速連結、追蹤我們，欄寬 `2fr 1fr 1fr`，欄距 40px。
- 「追蹤我們」固定包含學生會社群連結，品牌圖示使用 Simple Icons：
  - [Facebook](https://www.facebook.com/nthusa/)
  - [Instagram](https://www.instagram.com/nthu_sa/)
  - [GitHub](https://github.com/NTHU-SA)
- 底部分隔線下方放中英文版權文字：
  - `© 2026 國立清華大學學生會`
  - `National Tsinghua University Student Association`
- ≤768px 時簡介跨欄、兩組連結並排，≤520px 改單欄。底部計入安全區與固定操作列高度，確保連結和版權可捲到完整可見的位置。

## Elevation & Depth

靜態區塊與卡片用 1px `border` 分層。陰影留給浮層與分段控制的選中項目。

| 層級 | 元素 | 亮色模式陰影 |
|---|---|---|
| 1 | Tooltip | `0 0 12px rgb(0 0 0 / 6%)` |
| 2 | 下拉選單、Popover | `0 4px 12px rgb(0 0 0 / 10%)` |
| 3 | 大型選單、可搜尋的下拉 | `0 8px 16px rgb(0 0 0 / 12%)` |

- 暗色浮層可加深陰影並加一圈 `border-dark`。對話框遮罩使用 90% 不透明度的 `background`，呈現霧面效果。
- 浮層依序高於一般內容、固定導覽與遮罩。對話框內的選單和 Tooltip 必須在對話框上方，背景頁首不得蓋住對話框。

## Shapes

| 圓角 | 適用元件 |
|---|---|
| `sm` | 小按鈕、Badge、Tooltip、課表色塊 |
| `md` | 預設按鈕、輸入框、選單項目 |
| `lg` | 大按鈕、卡片、選單、對話框與面板 |
| `full` | 分段控制、開關、步驟標記、狀態燈 |

### 系統識別

| 系統 | 代表形狀 | 家族 |
|---|---|---|
| 申訴 | 四角星 | 海報系 |
| 空間借用 | 拱門 | 堆疊系 |
| 投票 | 扇貝圓 | 柔軟系 |
| 資訊 | 膠囊 | 堆疊系 |

代表形狀可用於標題旁或品牌構圖，填色用 `primary`。選用時沿用官方圖形比例，不加漸層、文字或陰影。保留標題文字即可辨識系統，無須每頁放圖。其餘裝飾用 `shape-ink`、`shape-mist` 與 `shape-pale`，避開操作區。

## Motion

- 顏色、底色與邊框的預設過渡為 100ms ease-in-out。只在支援 hover 的裝置套用移入效果。
- 一般微動效位移不超過 2px。對話框可從 0.9 倍淡入，抽屜滑動、頁籤指示線和開關依實際位置移動。一般互動轉場控制在 400ms 內。
- 尊重 `prefers-reduced-motion`。停用位移、縮放與裝飾動畫，平滑捲動改為直接定位，可保留淡入淡出。

## Components

先使用 YAML 的 `components` 預設值，再按下列情境選擇變體。沒有對應資料或動作時可省略該部分。

### 共用狀態與尺寸

- 同列控制項對齊。一般高度 36px，密集列表用 28px，主要觸控操作用 44px，圖示與文字相距 8px。
- hover 與按下使用對應狀態 token。鍵盤焦點用 2px `primary` 外框，外移 2px，暗色模式用 `primary-text-dark`。輸入框可直接強化邊框，保留清楚的焦點。
- 停用時阻止操作，以降低透明度或中性底與 `text-muted` 區別。載入時保留元件寬度，以進度提示取代原圖示，避免重複送出。

### Button

| 動作 | 變體 |
|---|---|
| 完成當前任務 | `button-primary`，每個操作區最多一個 |
| 次要動作 | `button-secondary`，`surface` 底、`border` 外框、`text-secondary` 字 |
| 需要較醒目的次要動作 | `button-tertiary`，`surface` 底、`border` 外框、主色文字（暗色模式用 `primary-text-dark`） |
| 破壞性操作 | `button-danger`，用 `danger-text` 底配 `on-primary` 字，hover 用 `danger-hover` |
| 工具列或密集列內操作 | ghost 樣式，平時無框無底，保留 hover 與焦點 |
| 只有圖示 | `icon-button`，與同列控制項同高，提供可存取名稱 |

### Input / Select 與表單

- 每個欄位上方放可見標籤，清楚說明哪些欄位必填。格式或用途提示靠近欄位，避免只寫在 placeholder。
- Input 與 Select 共用外觀。≤768px 或主要指標為粗略觸控時用 `input-touch`，高度 44px、輸入字級至少 16px。
- 熟悉的短選項如年級可使用 Select。需要比較描述時用 `option-card`，整張可點，選中時加強外框並顯示選取標記。長清單可提供搜尋。
- 初次輸入時不打斷使用者。已填的格式欄位可在離開時驗證，下一步或送出時檢查當前欄位，將焦點移到第一個錯誤，避開固定頁首。
- 已報錯的欄位在修正時重新檢查，正確後立即解除錯誤。保留已填內容。分步、附件、檢查頁與草稿依任務決定。

### Card / Badge / Step Marker

- **Card** 用細邊框包住同一項目的標題、描述和次要資訊。可點擊時才用 `card-hover`，選中改用 `primary` 外框。
- **Badge** 用於標籤、分類與篩選條件，沿用 Colors 的淡底配對，不加同色外框。列表中的狀態用行內回饋。
- **Step Marker** 單行條文或簡短流程用 `step-marker-sm`，標題配說明用 `step-marker`。標記與第一行置中，間隔 12px。當前步驟用 `step-marker-current`，完成後可用勾號替代數字。

### 導覽與選擇

| 元件 | 行為 |
|---|---|
| Navigation / Tabs | 當前項目用主要文字色和 2px 選取線。切換頁籤時保留焦點與選取狀態的區別 |
| Segmented Control | 少數互斥檢視共用膠囊底，選中項用 `surface` 與輕微陰影，同層選項等寬 |
| Switch | 立即生效的開關。關閉用中性軌道，開啟用 `primary`，以圓鈕位置輔助辨識 |
| Checkbox | 可複選或確認同意的項目。未勾選時有外框，已勾選時用主色底和勾號，文字也能點擊 |
| Accordion | 可獨立展開的小節用細線分隔，標題列整列可操作，箭頭與展開狀態同步 |

### 浮層

- **Menu / Dropdown** 使用 `menu` 和 `menu-item`。長清單限制高度並允許捲動，危險操作用明確動詞標示。
- **Dialog** 使用 `dialog`，寬度受視窗限制，兩側各留至少 24px。標題交代目的，底部動作靠右。
- **Drawer** 從操作所屬的一側滑入，適合窄螢幕的篩選或輔助面板。模態浮層開啟時管理焦點，關閉後回到觸發元件。
- **Tooltip** 提供簡短補充，支援 hover 與鍵盤焦點。必要資訊直接顯示或提供可觸控的入口。

### Feedback

| 情境 | 呈現方式 |
|---|---|
| 清單、表格或卡片的狀態 | 行內 8px 狀態圓點＋短文字，數值另用 `tabular-nums`，例如「快滿 78/80」 |
| 操作已完成 | `toast` 用中性表面、狀態圖示和具體結果，例如「已複製案件編號」。可逆操作可附「復原」 |
| 欄位錯誤 | 調整外框，在欄位下方指出問題與修正方式，例如「請補上信箱的網域名稱」 |
| 持續需要知道的通知 | `notice` 用中性底、狀態圖示與一般文字，省略外框，例如草稿保存說明 |
| 多項服務的運作狀態 | 各列用狀態圓點和中性文字寫出服務名稱與狀態 |

避免淡色底再加同色外框。載入整區資料用骨架屏，短暫操作用旋轉指示器。空狀態說明目前沒有什麼資料，有可行的下一步再提供按鈕。

### Icons

介面圖示使用 [Lucide](https://lucide.dev/)（圓頭線性，預設 16px、筆畫 2px，行內次要資訊可用 14px）；品牌與社群圖示（如 Facebook、Instagram、GitHub）使用 [Simple Icons](https://simpleicons.org/)（單色實心，尺寸與同列介面圖示對齊）。圖示跟隨文字色，純裝飾圖示不交給螢幕閱讀器朗讀。

## Accessibility

- 可讀文字與實際背景對比至少 4.5:1。選取、錯誤、狀態和圖表資訊須有文字、數值或其他可辨識線索。
- 所有操作都可用鍵盤完成，焦點清楚可見，順序符合閱讀動線。圖示按鈕提供 `aria-label`，裝飾圖形設 `aria-hidden="true"`。
- 觸控目標至少 44×44px。小型控制項可擴大點擊範圍，彼此不得重疊。
- 原生欄位連結 `label`，選項群組使用 `fieldset` 與 `legend` 或等效語意。出錯時以 `aria-invalid` 標記，使用 `aria-describedby` 關聯說明。
- 分步時提供有序清單與目前步驟資訊。換步後聚焦步驟標題，讓讀屏使用者得知進度。動態回饋應能被輔助技術讀取。
