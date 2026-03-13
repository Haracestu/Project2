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
**狀態**: ✨ 已完成並合併到 main！  
**規格**: [specs/001-stocksense-advisor/spec.md](specs/001-stocksense-advisor/spec.md) | **計劃**: [specs/001-stocksense-advisor/plan.md](specs/001-stocksense-advisor/plan.md) | **任務**: [specs/001-stocksense-advisor/tasks.md](specs/001-stocksense-advisor/tasks.md)

**已實現功能**:
- ✅ 公司查詢和資料顯示（支持 2330 台積電、AAPL 蘋果）
- ✅ 營收趨勢圖表視覺化（Chart.js）
- ✅ AI 分析與投資建議
- ✅ 觀察清單（LocalStorage）
- ✅ 39 個單元測試（100% 通過）

**測試覆蓋**:
- ✅ API 層 14 個測試 (scripts/api.test.js)
- ✅ UI 層 15 個測試 (scripts/ui.test.js)
- ✅ Main 層 10 個測試 (scripts/main.test.js)

---

### 📌 功能 #002：新上市股票監控與通知系統
**狀態**: 規格定義完成，待規劃  
**規格**: [specs/002-new-listing-alerts/spec.md](specs/002-new-listing-alerts/spec.md) | **計劃**: (待生成) | **任務**: (待生成)

**功能描述**:
- 監控新上市股票（最近 30 天內上市）
- 網頁推送通知（實時）
- 郵件通知（每日摘要或實時）
- 顯示首日漲跌幅、公司簡介、產業分類
- 與 StockSense 主系統整合

---

## 🚀 快速開始

### 本地預覽
```bash
# 直接在瀏覽器打開
open index.html
```

### 運行測試
```bash
# 安裝依賴（已完成）
npm install

# 執行所有測試
npm test

# 監視模式（開發時使用）
npm test:watch

# 覆蓋率報告
npm test:coverage
```

---

## 📊 項目狀態總結

| 功能 | 規格 | 計劃 | 任務 | 開發進度 | 測試 |
|------|------|------|------|---------|------|
| #001: StockSense 主系統 | ✅ | ✅ | ✅ | 100% 完成 | ✅ 39/39 通過 |
| #002: 新上市股票通知 | ✅ | ⏳ | ⏳ | 0% | ⏳ |

---

## 📁 項目結構

```
Project2/
├── README.md                          # 本文件 - 項目總覽
├── index.html                         # 主頁面
├── package.json                       # npm 配置
├── jest.config.js                     # Jest 測試配置
├── .babelrc                           # Babel 配置
│
├── scripts/                           # JavaScript 模組
│   ├── main.js                        # 主程式入口
│   ├── api.js                         # 資料獲取層
│   ├── ui.js                          # UI 渲染層
│   ├── api.test.js                    # API 測試
│   ├── ui.test.js                     # UI 測試
│   └── main.test.js                   # Main 測試
│
├── styles/                            # 樣式文件
│   └── main.css                       # 主樣式表
│
├── specs/                             # 規格文件與文檔
│   ├── 001-stocksense-advisor/        # 主系統規格 (已完成)
│   │   ├── spec.md                    # 功能規格書
│   │   ├── plan.md                    # 實作計劃
│   │   ├── tasks.md                   # 具體任務列表
│   │   ├── data-model.md              # 資料模型文件
│   │   ├── research.md                # 研究筆記
│   │   ├── quickstart.md              # 快速入門指南
│   │   └── checklists/
│   │       └── requirements.md        # 需求檢查清單
│   │
│   └── 002-new-listing-alerts/        # 新上市股票規格 (進行中)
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

## ✅ 開發原則（憲法 v1.2.0）

### 五大核心原則

1. **語言與溝通**: 所有文件、程式碼、註解使用繁體中文
2. **技術架構**: 純前端靜態網站，可部署 GitHub Pages，無後端邏輯  
3. **設計哲學**: 
   - YAGNI（You Ain't Gonna Need It）原則
   - KISS（Keep It Simple, Stupid）原則
4. **測試驅動開發（TDD）**: 
   - 先撰寫測試（測試應失敗）
   - 再實現功能
   - 最後重構
5. **實裝階段檔案管理**:
   - 禁止覆蓋規格文件
   - 保護 tasks.md 複選框
   - 模板套用時應保證相容性

詳見 [.specify/memory/constitution.md](.specify/memory/constitution.md)

---

## 🔗 重要文件連結

- 📖 [開發憲法](/.specify/memory/constitution.md)
- 📋 [#001 規格書](./specs/001-stocksense-advisor/spec.md)
- 📋 [#002 規格書](./specs/002-new-listing-alerts/spec.md)
- ✅ [#001 任務清單](./specs/001-stocksense-advisor/tasks.md)

---

## 💡 如何使用此項目

### 開發者
1. 閱讀本 README 了解項目概況
2. 查看相應功能的規格文件（specs/）
3. 運行 `npm test` 驗證測試通過
4. 根據 TDD 流程開發新功能

### 使用者
1. Clone 此儲存庫
2. 打開 `index.html` 在瀏覽器中預覽
3. 輸入股票代碼（如 2330、AAPL）進行查詢

---

## 📞 最近更新

- **2026-03-13**: ✨ 合併 #001 到 main，包含 39 個通過的單元測試
- **2026-03-13**: 📝 更新 README 為完整項目指南
- **2026-03-13**: 🧪 補上 TDD 測試（Jest、Babel 配置）
- **2026-03-13**: 📋 生成 #002 規格文件

---

## 🎓 開發流程指南

### 繼續開發 #001
目前 #001 已 100% 完成。若需修改或新增功能，請：
```bash
git checkout -b 001-enhancement
# 編寫測試 → 實現功能 → 提交
```

### 啟動 #002 (新上市股票通知)
```bash
# 生成實作計劃
speckit.plan

# 生成任務列表
speckit.tasks

# 開始開發（TDD）
git checkout -b 002-new-listing-alerts
```