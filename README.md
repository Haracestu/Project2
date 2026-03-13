# Project2 (專案二) — StockSense

## 📋 項目概述

**StockSense** 是一個使用純 HTML、CSS 和 JavaScript 開發的靜態網站，旨在幫助股票初學者快速理解上市公司的基本面資訊、近期表現與投資風險，從而降低投資研究的門檻。

- **技術棧**: 純前端靜態網站（HTML5、CSS3、JavaScript ES6+）
- **部署平台**: GitHub Pages
- **目標用戶**: 股票初學者
- **開發方法**: TDD（測試驅動開發）
- **語言**: 繁體中文

---

## 🎯 核心功能與進度

### ✅ 功能 #001：StockSense 主系統（基礎功能）
**分支**: `001-stocksense-advisor` | **狀態**: 開發中  
**規格**: [specs/001-stocksense-advisor/spec.md](specs/001-stocksense-advisor/spec.md) | **計劃**: [specs/001-stocksense-advisor/plan.md](specs/001-stocksense-advisor/plan.md) | **任務**: [specs/001-stocksense-advisor/tasks.md](specs/001-stocksense-advisor/tasks.md)

**核心功能**:
- [x] T001-T007: 專案基本設定（目錄結構、HTML、CSS、JavaScript 檔案已建立）
- ⏳ 公司查詢與資料顯示
- ⏳ 趨勢視覺化（Chart.js）
- ⏳ AI 分析與投資建議
- ⏳ 觀察清單（LocalStorage）

---

### 📌 功能 #002：新上市股票監控與通知系統
**分支**: `002-new-listing-alerts` | **狀態**: 規格定義完成，待規劃  
**規格**: [specs/002-new-listing-alerts/spec.md](specs/002-new-listing-alerts/spec.md) | **計劃**: (待生成) | **任務**: (待生成)

**功能描述**:
- 監控新上市股票（最近 30 天內上市）
- 網頁推送通知（實時）
- 郵件通知（每日摘要或實時）
- 顯示首日漲跌幅、公司簡介、產業分類
- 與 StockSense 主系統整合

**前置條件**: 需先生成計劃文件（plan.md）與任務列表（tasks.md）

---

## 📁 項目結構

```
Project2/
├── README.md                          # 本文件 - 項目總覽與開發指南
├── index.html                         # 主頁面（純前端靜態網站）
├── GEMINI.md                          # 專案背景文件
│
├── scripts/                           # JavaScript 模組
│   ├── main.js                        # 主程式入口
│   ├── api.js                         # 資料獲取與 API 層
│   └── ui.js                          # UI 互動與渲染
│
├── styles/                            # 樣式文件
│   └── main.css                       # 主樣式表
│
├── specs/                             # 規格文件與文檔
│   ├── 001-stocksense-advisor/        # 主系統規格
│   │   ├── spec.md                    # 功能規格書
│   │   ├── plan.md                    # 實作計劃
│   │   ├── tasks.md                   # 具體任務列表（使用複選框追蹤）
│   │   ├── data-model.md              # 資料模型文件
│   │   ├── research.md                # 研究筆記
│   │   ├── quickstart.md              # 快速入門指南
│   │   └── checklists/
│   │       └── requirements.md        # 需求檢查清單
│   │
│   └── 002-new-listing-alerts/        # 新上市股票通知規格
│       ├── spec.md                    # 功能規格書
│       ├── plan.md                    # (待生成)
│       ├── tasks.md                   # (待生成)
│       └── checklists/
│           └── requirements.md
│
└── .specify/                          # 規格工程相關文件
    └── memory/
        └── constitution.md            # 開發憲法（v1.2.0）
```

---

## 🔧 開發工作流

### 1. 繼續開發 #001（StockSense 主系統）

```bash
# 查看當前進度
cat specs/001-stocksense-advisor/tasks.md

# 切換到開發分支
git checkout 001-stocksense-advisor 2>/dev/null || git checkout -b 001-stocksense-advisor

# 實施下一個任務（按 tasks.md 的待辦項追蹤）
# - 撰寫測試
# - 實現功能
# - 更新 tasks.md 中的複選框（[x] = 完成, [ ] = 待做）

# 提交變更
git add .
git commit -m "feat: implement [feature-name] task X (tests passing)"
```

### 2. 啟動 #002（新上市股票通知）

```bash
# 第一步：生成實作計劃
# 運行 speckit.plan 代理來生成 plan.md

# 第二步：生成任務列表
# 運行 speckit.tasks 代理來生成 tasks.md

# 第三步：轉換為 GitHub Issues（可選）
# 運行 speckit.taskstoissues 代理

# 第四步：開始實作
git checkout -b 002-new-listing-alerts
```

---

## 📝 開發原則（詳見 `.specify/memory/constitution.md` v1.2.0）

### ✅ 五大核心原則

1. **語言與溝通**: 所有文件、程式碼、註解使用繁體中文
2. **技術架構**: 純前端靜態網站，可部署 GitHub Pages，無後端邏輯
3. **設計哲學**: 
   - 遵循 **YAGNI**（You Ain't Gonna Need It）原則，不過度設計
   - 遵循 **KISS**（Keep It Simple, Stupid）原則，保持簡潔
   - 優先實現核心功能
4. **測試驅動開發（TDD）**: 
   - 先撰寫測試（測試應失敗）
   - 再實現功能
   - 最後重構
   - 每個使用者故事獨立可測試
5. **實裝階段檔案管理**:
   - ✅ **禁止覆蓋規格文件**: spec.md、plan.md、data-model.md、research.md、checklists/ 必須保留
   - ✅ **保護 tasks.md**: 複選框機制與已完成標記保持完整
   - ✅ **模板套用**: 框架套用時應保證相容性
   - ✅ **完整性驗證**: 實裝前後備份與驗證

### 📌 Git 提交約定

| 階段 | 分支 | 提交格式 | 說明 |
|------|------|---------|------|
| Specify | feature-X | `docs: specify [feature-name] (requirements clarified)` | 規格定義完成 |
| Plan | feature-X | `docs: plan [feature-name] (design + tasks ready)` | 計劃與任務列表完成 |
| Implement | feature-X | `feat: implement [feature-name] task X (tests passing)` | 實現單個任務 |
| Merge | main | `Merge pull request #... ([feature-name])` | 合併至主分支 |

---

## 🚀 快速開始

### 本地預覽
```bash
# 直接在瀏覽器打開
open index.html
# 或
firefox index.html
# 或
chrome index.html
```

### 進行開發
1. **選擇功能**: 從 `specs/` 中選擇要開發的功能
2. **檢查規格**: 詳讀 spec.md、plan.md、tasks.md
3. **撰寫測試**: 遵循 TDD 流程，先寫測試
4. **實現功能**: 編寫功能代碼，通過測試
5. **更新任務**: 在 tasks.md 中標記完成的任務
6. **提交代碼**: 按 Git 提交約定提交

### 測試框架
```bash
# Jest 已在 plan.md 中定義為測試工具
# 執行測試
npm test

# 監視模式（開發時使用）
npm test -- --watch
```

---

## 📊 項目狀態總結

| 功能 | 規格 | 計劃 | 任務 | 開發進度 | 下一步 |
|------|------|------|------|---------|--------|
| #001: StockSense 主系統 | ✅ 完成 | ✅ 完成 | ✅ 完成 | 20% (7/42 任務) | 繼續實現 UI 層 |
| #002: 新上市股票通知 | ✅ 完成 | ⏳ 待生成 | ⏳ 待生成 | 0% | 運行 speckit.plan |

---

## 🔗 重要文件連結

- 📖 [開發憲法](/.specify/memory/constitution.md) - 開發原則與標準
- 📋 [#001 規格書](./specs/001-stocksense-advisor/spec.md)
- 📋 [#002 規格書](./specs/002-new-listing-alerts/spec.md)
- ⚙️ [#001 計劃](./specs/001-stocksense-advisor/plan.md)
- ✅ [#001 任務](./specs/001-stocksense-advisor/tasks.md)

---

## 💡 AI 接手指南（給未來的開發者）

如果您是新的 AI 開發者接手此項目，請按以下步驟快速上手：

1. **讀本文件** ← 您在這裡
2. **讀開發憲法** → `.specify/memory/constitution.md`
3. **選擇功能** → 查看「項目狀態總結」，選擇要繼續完成的功能
4. **檢查規格** → 詳讀相應功能的 spec.md、plan.md、tasks.md
5. **檢查進度** → 查看 tasks.md 中已完成（[x]）與待做（[ ]）的任務
6. **詢問澄清** → 如規格不清，運行 `speckit.clarify` 代理
7. **開始開發** → 按 TDD 流程實現下一個任務
8. **提交變更** → 按 Git 提交約定提交

---

## 📞 常見問題

**Q: 為什麼不能修改規格文件？**  
A: 規格文件是需求的單一事實來源。一旦修改，會造成開發目標模糊。若需變更需求，應透過 clarify 代理提出問題，重新簽核規格。

**Q: 如何處理跨功能的依賴？**  
A: 每個使用者故事設計為獨立可部署。若有依賴，應在計劃階段清楚標記，優先完成被依賴的功能。

**Q: 何時需要運行 speckit 代理？**  
A: - `speckit.specify` - 新功能編寫規格時  
   - `speckit.plan` - 規格完成後生成計劃  
   - `speckit.tasks` - 計劃完成後生成任務列表  
   - `speckit.implement` - 準備全自動實現所有任務時  
   - `speckit.clarify` - 規格不清或有疑問時

**Q: LocalStorage 用於觀察清單，如何保證資料安全？**  
A: 當前階段使用 LocalStorage 作為本地存儲，用戶刪除瀏覽器快取會丟失資料。未來可考慮與後端同步（但違反純前端原則，需重新評估）。

---

## 📄 如何開始

1. 複製 (clone) 此儲存庫到您的本機電腦。
2. 直接在您的網頁瀏覽器中開啟 `index.html` 檔案即可預覽網站。
3. 查看本文件「開發工作流」部分開始開發。
4. 參考 `specs/` 目錄中的規格文件瞭解詳細需求。