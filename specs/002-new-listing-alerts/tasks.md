# Tasks: 新上市股票監控與通知系統

**Input**: Design documents from `/specs/002-new-listing-alerts/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**TDD Workflow**: Per Constitution, ALL tasks follow Test-First principle:
1. Write test case (test must FAIL)
2. Implement functionality
3. Refactor for clarity and performance
4. Mark task complete (☑️) when all tests pass

**Tests**: Tests are MANDATORY for all feature implementation tasks per Constitution v1.2.0 (TDD principle).

**Progress Tracking**: Mark task complete (☑️ or ☑ using checkbox) only when:
- Test written and currently failing (for test tasks)
- Implementation complete and all related tests pass (for implementation tasks)
- All acceptance criteria met and verified

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions
- Use ☑️ or ☑ to mark complete, leave unchecked [ ] if not started/incomplete

## Path Conventions

- **Web app**: `scripts/`, `styles/` at repository root
- Paths shown below follow plan.md structure

## Phase 1: 專案設定階段 (Setup)

**Purpose**: 專案初始化和基本結構設定

- [x] T001 建立新上市股票功能專案結構 per implementation plan
- [x] T002 初始化Jest測試環境和配置檔案
- [ ] T003 [P] 配置ESLint和Prettier程式碼品質工具

---

## Phase 2: 核心功能階段 - P1 優先級

**Purpose**: 實作P1優先級的使用者故事，提供核心新上市股票監控和通知功能

### Phase 2.1: User Story 1 - 訂閱新上市股票通知 (Priority: P1) 🎯 MVP

**Goal**: 允許使用者訂閱新上市股票通知，並在系統偵測到新股票時發送通知

**Independent Test**: 驗證使用者能成功訂閱，並在模擬新上市股票事件時收到通知

#### Tests for User Story 1 ⚠️

- [x] T004 [P] [US1] 訂閱功能合約測試 in scripts/new-listing-monitor.test.js
- [x] T005 [P] [US1] 通知發送整合測試 in scripts/notification-service.test.js

#### Implementation for User Story 1

- [x] T006 [P] [US1] 實作SubscriptionManager類別 in scripts/subscription-manager.js
- [x] T007 [US1] 新增訂閱UI元件 in index.html 和 scripts/ui.js
- [x] T008 [US1] 整合訂閱功能至主應用程式 in scripts/main.js

**Checkpoint**: User Story 1應完全獨立運作，可測試訂閱流程

### Phase 2.2: User Story 2 - 接收網頁推送通知 (Priority: P1)

**Goal**: 當有新股票上市時，立即發送網頁推送通知給已訂閱使用者

**Independent Test**: 在測試環境模擬新上市股票，驗證推送通知正確發送

#### Tests for User Story 2 ⚠️

- [x] T009 [P] [US2] 推送通知合約測試 in scripts/notification-service.test.js
- [x] T010 [P] [US2] 通知權限和發送整合測試 in scripts/notification-service.test.js

#### Implementation for User Story 2

- [x] T011 [P] [US2] 實作NotificationService類別 in scripts/notification-service.js
- [x] T012 [US2] 新增Service Worker for背景通知 in sw.js
- [x] T013 [US2] 整合推送通知至NewListingMonitor in scripts/new-listing-monitor.js

**Checkpoint**: User Story 2應與US1整合運作，推送通知功能完整

### Phase 2.3: User Story 4 - 檢視新上市股票詳情 (Priority: P1)

**Goal**: 提供新上市股票的詳細資訊頁面，包含基本資料和首日表現

**Independent Test**: 驗證股票詳情頁面正確顯示所有資訊欄位

#### Tests for User Story 4 ⚠️

- [x] T014 [P] [US4] 股票詳情顯示合約測試 in scripts/new-listing-monitor.test.js
- [x] T015 [P] [US4] 股票資料載入整合測試 in scripts/new-listing-monitor.test.js

#### Implementation for User Story 4

- [x] T016 [P] [US4] 實作NewListingStock資料模型 in scripts/new-listing-monitor.js
- [x] T017 [US4] 新增股票詳情UI元件 in index.html 和 scripts/ui.js
- [x] T018 [US4] 實作TWSE API整合 in scripts/api.js

**Checkpoint**: User Story 4應獨立運作，可檢視股票詳情

### Phase 2.4: User Story 5 - 與StockSense分析整合 (Priority: P1)

**Goal**: 新上市股票自動整合至StockSense AI分析系統

**Independent Test**: 驗證新股票能正確載入StockSense分析頁面

#### Tests for User Story 5 ⚠️

- [x] T019 [P] [US5] StockSense整合合約測試 in scripts/new-listing-monitor.test.js
- [x] T020 [P] [US5] 分析頁面導向整合測試 in scripts/ui.test.js

#### Implementation for User Story 5

- [x] T021 [P] [US5] 擴展StockSense API整合 in scripts/api.js
- [x] T022 [US5] 新增分析頁面導向功能 in scripts/ui.js
- [x] T023 [US5] 整合股票資料至現有分析系統 in scripts/main.js

**Checkpoint**: 所有P1使用者故事應完整運作，新上市股票功能核心完成

---

## Phase 3: 核心功能階段 - P2 優先級

**Purpose**: 實作P2優先級的使用者故事，增加郵件通知和偏好管理功能

### Phase 3.1: User Story 3 - 接收每日郵件摘要 (Priority: P2)

**Goal**: 提供每日郵件摘要，包含前一天新上市的所有股票

**Independent Test**: 驗證郵件在預定時間發送，內容格式正確

#### Tests for User Story 3 ⚠️

- [x] T024 [P] [US3] 郵件摘要排程合約測試 in scripts/notification-service.test.js
- [x] T025 [P] [US3] 郵件內容生成整合測試 in scripts/notification-service.test.js

#### Implementation for User Story 3

- [x] T026 [P] [US3] 擴展NotificationService支援郵件 in scripts/notification-service.js
- [x] T027 [US3] 實作郵件摘要生成邏輯 in scripts/notification-service.js
- [x] T028 [US3] 新增郵件偏好設定UI in index.html 和 scripts/ui.js

**Checkpoint**: User Story 3應與現有通知系統整合運作

### Phase 3.2: User Story 6 - 管理通知偏好 (Priority: P2)

**Goal**: 允許使用者配置通知偏好，包括推送和郵件設定

**Independent Test**: 驗證偏好設定能正確儲存和載入

#### Tests for User Story 6 ⚠️

- [x] T029 [P] [US6] 偏好管理合約測試 in scripts/subscription-manager.test.js
- [x] T030 [P] [US6] 設定儲存整合測試 in scripts/subscription-manager.test.js

#### Implementation for User Story 6

- [x] T031 [P] [US6] 擴展SubscriptionManager支援郵件偏好 in scripts/subscription-manager.js
- [x] T032 [US6] 新增通知偏好設定頁面 in index.html 和 scripts/ui.js
- [x] T033 [US6] 實作偏好資料持久化 in scripts/subscription-manager.js

**Checkpoint**: 所有使用者故事應完整運作，功能全面完成

---

## Phase 4: 整合與優化階段

**Purpose**: 跨功能整合、效能優化和最終驗證

- [ ] T034 [P] 整合所有新上市股票功能至主應用程式 in scripts/main.js
- [ ] T035 [P] 新增新上市股票樣式 in styles/new-listing-alerts.css
- [ ] T036 實作IndexedDB快取機制 in scripts/new-listing-monitor.js
- [ ] T037 [P] 新增錯誤處理和降級機制 in scripts/
- [ ] T038 效能優化：減少API呼叫和快取策略 in scripts/api.js
- [ ] T039 [P] 更新README.md和quickstart.md文件
- [ ] T040 執行完整功能測試和驗證

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: 無依賴 - 可立即開始
- **P1核心功能 (Phase 2)**: 依賴Setup完成 - P1故事可平行開發
- **P2核心功能 (Phase 3)**: 依賴P1完成 - P2故事可平行開發
- **整合與優化 (Phase 4)**: 依賴所有使用者故事完成

### User Story Dependencies

- **US1 (P1)**: 可在Setup後開始 - 無其他故事依賴
- **US2 (P1)**: 可在Setup後開始 - 依賴US1的訂閱功能
- **US4 (P1)**: 可在Setup後開始 - 無依賴，但需股票資料
- **US5 (P1)**: 依賴US4完成 - 需要股票詳情整合
- **US3 (P2)**: 依賴P1完成 - 擴展通知系統
- **US6 (P2)**: 依賴P1完成 - 擴展訂閱管理

### Within Each User Story

- Tests MUST先寫且FAIL再實作
- 資料模型 before 服務
- 服務 before UI
- 核心實作 before 整合
- 故事完成 before 下個優先級

### Parallel Opportunities

- **Setup階段**: T002, T003可平行
- **P1階段**: US1, US2, US4可平行開始，US5在US4後
- **P2階段**: US3, US6可平行
- **整合階段**: 多數任務可平行

### Implementation Strategy

**MVP Scope**: 完成US1, US2, US4 (P1核心功能) - 提供基本新上市股票監控和通知

**Incremental Delivery**: 
1. P1完成後可部署基本功能
2. P2完成後提供完整通知體驗
3. 整合優化後達到生產就緒

**Suggested Parallel Teams**:
- Team A: US1 + US6 (訂閱管理)
- Team B: US2 + US3 (通知系統)
- Team C: US4 + US5 (股票詳情和分析整合)</content>
<parameter name="filePath">/workspaces/Project2/specs/002-new-listing-alerts/tasks.md