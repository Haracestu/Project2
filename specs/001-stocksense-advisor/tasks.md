# 任務列表：StockSense — 股票新手的智慧選股顧問

**輸入 (Input)**: 設計文件來自 `/specs/001-stocksense-advisor/`

---

## 階段 1: 專案設定 (Setup)

**目的**: 建立專案的基本檔案結構與環境。

- [x] T001 [P] 根據 `plan.md`，建立原始碼目錄結構: `/styles`, `/scripts`, `/assets/images`。
- [x] T002 [P] 建立 `index.html` 檔案，並包含基本的 HTML5 樣板、`<head>` 標籤 (設定 `charset`, `viewport`) 和一個主要的 `<div id="app">` 容器。
- [x] T003 [P] 建立 `styles/main.css` 檔案，並加入基本的 CSS Reset 規則以確保跨瀏覽器顯示一致。
- [x] T004 [P] 建立 `scripts/main.js`, `scripts/api.js`, `scripts/ui.js` 三個空白的 JavaScript 檔案。
- [x] T005 在 `index.html` 的 `<head>` 中引入 `styles/main.css`。
- [x] T006 在 `index.html` 的 `<body>` 結尾處，透過 `<script>` 標籤引入 Chart.js 的 CDN (`https://cdn.jsdelivr.net/npm/chart.js`)。
- [x] T007 在 `index.html` 的 `<body>` 結尾處，依序引入 `scripts/api.js`, `scripts/ui.js`, `scripts/main.js`。

**檢查點**: 基礎結構完成。此時打開 `index.html` 應顯示一個空白頁面，但所有檔案都已正確連結。

---

## 階段 2: 使用者故事 1 - 公司資訊查詢 (P1) 🎯 MVP

**目標**: 讓使用者能搜尋公司並查看基本資訊。

- [x] T010 [P] [US1] 在 `index.html` 的 `#app` 容器內，新增搜尋區塊的 HTML 結構，包含一個 `<input type="text" id="search-input">` 和一個 `<button id="search-button">`。
- [x] T011 [P] [US1] 在 `index.html` 的 `#app` 容器內，新增一個用於顯示公司資訊的容器 `<div id="company-card-container">`。
- [x] T012 [P] [US1] 在 `styles/main.css` 中，為搜尋區塊和公司資訊容器加入基本的版面配置與樣式。
- [x] T013 [P] [US1] 在 `scripts/api.js` 中，建立一個 `fetchCompanyData(companyId)` 函式。此函式目前回傳一個寫死的 (hardcoded) `Company` 物件，模擬 `data-model.md` 中定義的台積電範例。
- [x] T014 [P] [US1] 在 `scripts/ui.js` 中，建立一個 `displayCompanyCard(company)` 函式，該函式接收一個 `Company` 物件，並將其資訊動態渲染到 `#company-card-container` 中。
- [x] T015 [US1] 在 `scripts/main.js` 中，為 `#search-button` 新增點擊事件監聽器。當點擊時，它會呼叫 `api.js` 的 `fetchCompanyData`，然後將回傳的資料傳遞給 `ui.js` 的 `displayCompanyCard` 函式來顯示結果。

**檢查點**: 使用者現在可以在輸入框中輸入任何文字，點擊按鈕後，頁面上會顯示出寫死的台積電公司資訊卡片。

---

## 階段 3: 使用者故事 2 - 視覺化成長趨勢 (P1)

**目標**: 以圖表呈現公司營收趨勢。

- [x] T020 [P] [US2] 在 `index.html` 的公司資訊卡片下方，新增一個 `<canvas id="revenue-chart">` 元素，用於渲染圖表。
- [x] T021 [P] [US2] 在 `scripts/api.js` 中，建立一個 `fetchFinancialData(companyId)` 函式，回傳一個包含數個 `FinancialData` 物件的陣列，模擬 `data-model.md` 中的範例數據。
- [x] T022 [P] [US2] 在 `scripts/ui.js` 中，建立一個 `displayRevenueChart(financialData)` 函式。此函式使用 Chart.js 將傳入的財務數據渲染到 `#revenue-chart` 畫布上，形成一個折線圖。
- [x] T023 [US2] 在 `scripts/main.js` 的搜尋按鈕點擊事件中，擴充邏輯以同時獲取財務數據，並呼叫 `ui.js` 的 `displayRevenueChart` 函式。

**檢查點**: 搜尋公司後，頁面下方會顯示一個包含模擬營收數據的折線圖。

---

## 階段 4: 使用者故事 3 & 4 - AI 分析與投資建議 (P2)

**目標**: 顯示系統生成的分析摘要與投資建議。

- [x] T030 [P] [US3, US4] 在 `index.html` 的圖表下方，新增用於顯示「AI 分析」和「投資建議」的 HTML 結構容器。
- [x] T031 [P] [US3, US4] 在 `styles/main.css` 中，為上述容器新增樣式，使其易於閱讀。
- [x] T032 [P] [US3, US4] 在 `scripts/api.js` 中，建立 `fetchAnalysisReport(companyId)` 函式，回傳一個寫死的 `AnalysisReport` 物件。
- [x] T033 [P] [US3, US4] 在 `scripts/ui.js` 中，建立 `displayAnalysisReport(report)` 函式，將報告內容渲染到對應的 HTML 容器中。
- [x] T034 [US3, US4] 在 `scripts/main.js` 的搜尋事件中，加入 `fetchAnalysisReport` 和 `displayAnalysisReport` 的呼叫。

**檢查點**: 搜尋公司後，頁面最下方會顯示 AI 分析的優缺點、摘要、投資建議和信心分數。

---

## 階段 5: 使用者故事 5 - 觀察清單 (P3)

**目標**: 讓使用者能收藏公司並在本地保存。

- [x] T040 [P] [US5] 在 `index.html` 的公司卡片中，新增一個 `<button id="add-to-watchlist-button">`。
- [x] T041 [US5] 在 `scripts/main.js` 中，為此按鈕新增點擊事件。當點擊時，將當前公司的 ID 和名稱存入 `localStorage`。同時更新按鈕的文字為「已加入」。
- [x] T042 [US5] 在 `scripts/main.js` 的搜尋事件後，加入邏輯檢查 `localStorage` 中是否已存在該公司，如果存在，則將按鈕初始狀態設為「已加入」。

**檢查點**: 使用者可以點擊按鈕將公司加入觀察清單，刷新頁面後，該公司的按鈕狀態應保持為「已加入」。

---

## 階段 6: 優化與整理 (Polish)

**目的**: 程式碼清理與最終確認。

- [x] T050 [P] 審查所有 `console.log` 並移除不必要的除錯訊息。
- [x] T051 [P] 為 `api.js` 和 `ui.js` 中的主要函式補上 JSDoc 註解。
- [x] T052 更新 `README.md`，加入更詳細的專案介紹和最終的螢幕截圖。
