<!--
Sync Impact Report - v1.0.0 → v1.1.0:
- Version bump: MINOR (new TDD principle added, templates synchronized)
- Modified principles:
  - 一、語言與溝通 (unchanged)
  - 二、技術架構 (unchanged)
  - 三、設計哲學 (unchanged)
- Added principle:
  - 四、測試驅動開發 (Test-Driven Development - TDD)
- Updated sections:
  - 開發流程 (Development Workflow) - added testing workflow emphasis
- Templates synchronized (✅ completed):
  - .specify/templates/plan-template.md (added TDD checks)
  - .specify/templates/spec-template.md (emphasized independent tests)
  - .specify/templates/tasks-template.md (formalized TDD task ordering)
-->

# Project2 Constitution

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

## 開發流程 (Development Workflow)

1. **版本控制**: 所有變更皆需透過 Git 進行版本控制，並提交至 GitHub 儲存庫。
2. **提交訊息**: Git commit message 應遵循 Conventional Commits 規範，並以繁體中文撰寫。
3. **測試流程**: 遵循 TDD 原則，先寫測試再實裝，確保每個功能都有對應的測試覆蓋。
4. **任務追蹤**: tasks.md 中的所有任務應在完成時標記為已完成 (☑️)，確保進度透明。
5. **部署**: `main` 分支的任何更新都應能自動或手動部署到 GitHub Pages。

## Governance

此憲法為專案最高指導原則。任何修訂都需經過團隊成員同意，並更新版本號。所有開發工作皆需遵守此憲法。版本編號遵循語意化版本控制：
- **MAJOR**: 向後相容性破裂的原則修改或移除
- **MINOR**: 新增原則或重大指引擴展
- **PATCH**: 文字澄清、拼字校正或非語意性精進

(This constitution is the highest guiding principle for the project. Any amendments require the agreement of team members and an update to the version number. All development work must adhere to this constitution. Version numbering follows semantic versioning: MAJOR for breaking principle changes, MINOR for new principles or major guidance expansion, PATCH for clarifications or non-semantic refinements.)

**Version**: 1.1.0 | **Ratified**: 2025-11-10 | **Last Amended**: 2026-03-06