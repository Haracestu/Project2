# Implementation Plan: 新上市股票監控與通知系統

**Branch**: `002-new-listing-alerts` | **Date**: 2026-03-13 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-new-listing-alerts/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

監控台灣證交所新上市股票（最近30天內上市），提供網頁推送通知和郵件通知，顯示新上市股票的首日漲跌幅、公司簡介、產業分類，並與現有StockSense系統整合。採用純前端靜態網站架構，使用TDD開發方法，遵循憲法v1.2.0的所有原則，確保與現有#001系統相容。

## Technical Context

**Language/Version**: JavaScript (ES6+)  
**Primary Dependencies**: HTML5, CSS3, JavaScript (無外部依賴)  
**Storage**: LocalStorage (用戶偏好設定)、IndexedDB (快取新上市股票資料)  
**Testing**: Jest (單元測試與整合測試)  
**Target Platform**: 現代瀏覽器 (Chrome, Firefox, Safari, Edge)  
**Project Type**: 純前端靜態網站應用  
**Performance Goals**: 頁面載入時間 < 3秒，通知響應時間 < 5秒  
**Constraints**: 無後端伺服器，僅使用公開API或靜態資料模擬，GitHub Pages部署  
**Scale/Scope**: 支援多個用戶訂閱，處理每日數十筆新上市股票資料

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Per Project2 Constitution v1.2.0:
- ✅ **語言與溝通**: All documentation and code comments in Traditional Chinese
- ✅ **技術架構**: Pure front-end static website with no backend server logic, deployable to GitHub Pages
- ✅ **設計哲學**: YAGNI and KISS principles apply; features must justify necessity before implementation
- ✅ **測試驅動開發**: TDD mandatory - tests written first (should fail), then implementation, then refactoring
- ✅ **Git 版本控制**: All changes tracked via Git with Conventional Commits in Traditional Chinese
- ✅ **任務追蹤**: tasks.md checkboxes must be marked as complete (☑️) upon task completion

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

## Project Structure

### Documentation (this feature)

```text
specs/002-new-listing-alerts/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
scripts/
├── new-listing-monitor.js    # 新上市股票監控邏輯
├── notification-service.js   # 通知服務（網頁推送與郵件）
├── subscription-manager.js   # 訂閱管理
└── new-listing-monitor.test.js  # 對應測試檔案

styles/
└── new-listing-alerts.css    # 新上市股票相關樣式

# 整合至現有檔案
index.html                    # 新增新上市股票頁面與通知設定
scripts/
├── ui.js                     # 新增新上市股票UI元件
├── api.js                    # 新增新上市股票API整合
└── main.js                   # 新增新上市股票初始化邏輯
```

**Structure Decision**: 採用單一專案結構，與現有StockSense系統整合。新功能模組化設計，新增專用腳本檔案同時整合至現有核心檔案，避免重複開發。

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

無憲法違反，所有設計符合憲法v1.2.0原則。

## 實作策略

### 階段性開發方法
1. **核心監控模組**: 先實作新上市股票資料獲取與解析邏輯
2. **通知系統**: 開發網頁推送通知功能
3. **訂閱管理**: 實作用戶訂閱偏好設定
4. **整合測試**: 與現有StockSense系統整合
5. **郵件通知**: 新增郵件摘要功能（P2優先級）

### 技術整合方案
- **資料來源**: 使用台灣證交所公開API或靜態資料模擬（因純前端限制）
- **通知實現**: 利用瀏覽器Notification API實現網頁推送
- **儲存策略**: LocalStorage儲存用戶偏好，IndexedDB快取股票資料
- **模組化設計**: 每個功能模組獨立開發，便於測試與維護

### 與現有系統整合
- 擴展現有`api.js`新增新上市股票API呼叫
- 在`ui.js`中新增新上市股票UI元件
- 利用現有`main.js`初始化新功能
- 確保樣式與`styles/main.css`一致

## 測試策略

### TDD實作流程
1. **單元測試優先**: 為每個功能模組撰寫Jest測試案例
2. **測試驅動開發**: Red-Green-Refactor循環
3. **整合測試**: 驗證模組間互動正確性
4. **端到端測試**: 模擬完整用戶流程

### 測試覆蓋範圍
- **新上市股票監控**: 資料解析、篩選邏輯測試
- **通知服務**: 推送通知觸發與顯示測試
- **訂閱管理**: 用戶偏好儲存與載入測試
- **UI整合**: 新增元件渲染與互動測試

### 測試環境設定
- 使用Jest測試框架
- 模擬瀏覽器API (Notification, LocalStorage)
- 設定CI/CD確保每次提交自動執行測試

## 風險評估

### 技術風險
- **資料來源限制**: 台灣證交所API可能有存取限制，需設計備用方案
- **瀏覽器相容性**: Notification API在舊版瀏覽器支援度不佳
- **儲存容量**: IndexedDB快取資料可能超出瀏覽器限制

### 業務風險
- **資料準確性**: 新上市股票資料需確保即時性與正確性
- **用戶體驗**: 過多通知可能造成用戶困擾
- **隱私考量**: 用戶訂閱資料需安全儲存

### 緩解策略
- **漸進式增強**: 對於不支援Notification API的瀏覽器，提供替代通知方式
- **資料驗證**: 實作多重資料來源驗證機制
- **用戶控制**: 提供細緻的通知偏好設定，讓用戶完全控制通知頻率

## 成功標準

### 功能完整性
- ✅ 用戶能成功訂閱新上市股票通知
- ✅ 系統能偵測並通知新上市股票（網頁推送）
- ✅ 顯示新上市股票完整資訊（代碼、名稱、漲跌幅、簡介、分類）
- ✅ 與StockSense AI分析系統完整整合
- ✅ 支援郵件摘要通知（P2）

### 技術品質
- ✅ 所有功能通過TDD測試，測試覆蓋率 > 90%
- ✅ 頁面載入時間 < 3秒，通知響應 < 5秒
- ✅ 無JavaScript錯誤，支援主流瀏覽器
- ✅ 程式碼符合憲法要求，使用繁體中文註解

### 用戶體驗
- ✅ 通知介面直觀易用
- ✅ 與現有StockSense介面風格一致
- ✅ 支援行動裝置響應式設計
- ✅ 用戶能輕鬆管理通知偏好

### 相容性
- ✅ 與現有#001 StockSense系統完全相容
- ✅ 不影響現有功能正常運作
- ✅ 遵循GitHub Pages部署要求
