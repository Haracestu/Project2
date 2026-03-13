<!--
Sync Impact Report - v1.1.0 → v1.2.0:
- Version bump: MINOR (new implementation-phase integrity principle added)
- Modified principles:
  - 一、語言與溝通 (unchanged)
  - 二、技術架構 (unchanged)
  - 三、設計哲學 (unchanged)
  - 四、測試驅動開發 (unchanged)
- Added principle:
  - 五、實裝階段檔案管理 (Implementation Phase File Integrity)
- Updated sections:
  - 開發流程 (Development Workflow) - emphasized specification file protection
- Critical constraints enforced:
  - ✅ 不刪除或覆蓋規格文件（spec.md, plan.md, data-model.md, research.md）
  - ✅ 套用框架模板時需特別謹慎
  - ✅ 確保 tasks.md 複選框完整可用
-->

# StockSense 開發憲法 (StockSense Development Constitution)

**項目名稱**: StockSense - 股票新手的智慧選股顧問  
**技術棧**: 純前端靜態網站（HTML、CSS、JavaScript）  
**部署平台**: GitHub Pages  
**目標用戶**: 股票初學者  
**核心功能**: 公司查詢、趨勢視覺化、AI分析、投資建議、觀察清單、新上市股票監控與通知

## Core Principles

### 一、語言與溝通 (Language and Communication)
所有專案相關的產出、溝通與程式碼註解，皆必須使用繁體中文。
(All project-related outputs, communication, and code comments must be in Traditional Chinese.)

### 二、技術架構 (Technical Architecture)
專案應為純前端靜態網站，不包含後端伺服器邏輯，以確保能直接部署於 GitHub Pages。所有功能皆應透過 HTML、CSS 與 JavaScript 實現，不依賴外部伺服器。
(The project must be a pure front-end static website, containing no back-end server logic, to ensure it can be deployed directly to GitHub Pages. All functionality must be implemented via HTML, CSS, and JavaScript without relying on external servers.)

### 三、設計哲學 (Design Philosophy)
秉持「YAGNI (You Ain't Gonna Need It)」與「KISS (Keep It Simple, Stupid)」原則，避免過度設計。優先實現核心功能，保持程式碼與架構的簡潔與實用性。功能需求必須清晰具體，實裝前應先確認需求的必要性。
(Adhere to the "YAGNI (You Ain't Gonna Need It)" and "KISS (Keep It Simple, Stupid)" principles to avoid over-design. Prioritize implementing core features and maintain the simplicity and practicality of the code and architecture. Feature requirements must be clear and concrete; necessity must be confirmed before implementation.)

### 四、測試驅動開發 (Test-Driven Development - TDD)
所有功能實裝皆應遵循測試優先的開發流程：先撰寫測試案例（測試應失敗），再實裝功能，最後重構。團隊應透過自動化測試驗證功能正確性與回歸風險。每個使用者故事應可獨立測試與部署。
(All feature implementations must follow test-first development: write test cases first (tests should fail), then implement functionality, finally refactor. The team should verify correctness and mitigate regression risks through automated testing. Each user story should be independently testable and deployable.)

### 五、實裝階段檔案管理 (Implementation Phase File Integrity)
在 implement 階段進行框架套用或大規模變更時，必須特別謹慎：
- **禁止覆蓋**: 不得刪除或覆蓋任何規格文件（spec.md、plan.md、data-model.md、research.md、checklists/）
- **tasks.md 保護**: 確保 tasks.md 的複選框機制保持完整，已完成的任務標記（☑️）應予保留
- **模板套用**: 若使用框架模板，應確保與現有規格文件相容，不得破壞現有結構
- **備份檢查**: 實裝前備份關鍵規格檔案，實裝後驗證完整性
(During the implementation phase, when applying frameworks or making large-scale changes, exercise extreme care:
- NO OVERWRITES: Never delete or overwrite any specification files (spec.md, plan.md, data-model.md, research.md, checklists/)
- TASKS.MD PROTECTION: Ensure tasks.md checkbox mechanisms remain intact; completed task markers (☑️) must be preserved
- TEMPLATE COMPATIBILITY: If using framework templates, ensure compatibility with existing spec files; do not break existing structures
- BACKUP VERIFICATION: Back up critical spec files before implementation; verify completeness after implementation)

## 開發流程 (Development Workflow)

### 三階段 Git 提交政策 (Three-Phase Git Commit Policy)

1. **specify 階段**: 完成 spec.md 後提交，確保需求明確
   - Commit: `docs: specify [feature-name] (requirements clarified)`
2. **plan 階段**: 完成 plan.md 後提交，確保設計與任務列表清晰
   - Commit: `docs: plan [feature-name] (design + tasks ready)`
3. **implement 階段**: 每個任務 (◻️→☑️ 轉換) 後提交，確保進度透明
   - Commit: `feat: implement [feature-name] task X (tests passing)` 或 `fix: ...` 

### 版本控制與提交 (Version Control & Commits)

1. **版本控制**: 所有變更皆需透過 Git 進行版本控制，並提交至 GitHub 儲存庫
2. **提交訊息**: Git commit message 應遵循 Conventional Commits 規範，並以繁體中文撰寫
   - 格式: `<type>(scope): <description>` 例：`feat(advisor): add AI analysis module`
   - 類型: feat, fix, docs, style, refactor, test, chore
3. **分支策略**: Feature 分支命名 `###-feature-name`，務必與 specs/ 目錄結構對應

### 測試流程 (Testing Workflow)

遵循 TDD 原則：先寫測試再實裝，確保每個功能都有對應的測試覆蓋

### 任務追蹤 (Task Tracking)

tasks.md 中的所有任務應在完成時標記為已完成 (☑️)
- 未開始: `[ ]`
- 進行中: 在註解中補充進度信息
- 已完成: `[☑️]`
- 確保複選框機制保持完整，便於進度透明度

### 規格檔案保護 (Specification File Protection)

- **禁止覆蓋規格檔案**: spec.md、plan.md、data-model.md、research.md、checklists/ 為項目的規約文件，實裝時不得刪除或無意覆蓋
- **框架套用注意**: 若套用新框架或工具，應確保現有規格結構被保留
- **檔案引用**: 實裝產出不應影響規格文件的可用性

### 部署 (Deployment)

`main` 分支的任何更新都應能自動或手動部署到 GitHub Pages

## Governance (治理)

此憲法為 StockSense 專案最高指導原則。任何修訂都需經過團隊成員同意，並更新版本號。所有開發工作皆需遵守此憲法。

### 合規檢查清單 (Compliance Checklist)

在每個 specify / plan / implement 階段完成後，應執行以下檢查：
- ✅ 所有新增需求是否遵循「簡潔」與「YAGNI」設計哲學？
- ✅ 測試是否已優先於實裝撰寫？
- ✅ 規格文件是否保持完整且未被誤覆蓋？
- ✅ tasks.md 的複選框是否正確更新？
- ✅ Git 提交是否遵循 Conventional Commits + 繁體中文規範？

### 版本編號 (Semantic Versioning)

遵循語意化版本控制：
- **MAJOR**: 向後相容性破裂的原則修改或移除
- **MINOR**: 新增原則或重大指引擴展
- **PATCH**: 文字澄清、拼字校正或非語意性精進

### 參考文件 (Reference Documents)

- 專案根目錄: `/specs/[###-feature-name]/` 包含各功能的 spec.md、plan.md、tasks.md
- 模板庫: `.specify/templates/` 包含 spec / plan / tasks / checklist 模板
- 本憲法: `.specify/memory/constitution.md`

(This constitution is the highest guiding principle for the StockSense project. Any amendments require the agreement of team members and an update to the version number. All development work must adhere to this constitution.)

---

**Version**: 1.2.0 | **Ratified**: 2025-11-10 | **Last Amended**: 2026-03-13