# 資料模型: StockSense

本文件定義了 StockSense 功能在客戶端 (Client-Side) 使用的主要資料結構。這些將以 JavaScript 物件的形式存在。

## 1. 公司 (Company)

代表一家公司的核心資訊。

**來源**: 透過使用者搜尋觸發，從外部數據源獲取。

| 屬性 (Attribute) | 類型 (Type) | 描述 | 範例 |
|---|---|---|---|
| `id` | String | 股票代碼，作為唯一識別符 | `"2330"` |
| `name` | String | 公司全名 | `"台灣積體電路製造股份有限公司"` |
| `shortName` | String | 公司簡稱 | `"台積電"` |
| `logoUrl` | String | 公司 Logo 圖片的 URL | `"https://example.com/tsmc_logo.png"` |
| `description` | String | 公司業務的簡要描述 | `"全球最大的專業積體電路製造服務公司..."` |
| `industry` | String | 所屬產業分類 | `"半導體"` |

## 2. 財務數據 (FinancialData)

代表公司的單期財務表現，主要用於繪製趨勢圖。

**來源**: 從外部數據源獲取的一系列數據點。

| 屬性 (Attribute) | 類型 (Type) | 描述 | 範例 |
|---|---|---|---|
| `period` | String | 數據所屬的財報區間 | `"2025 Q3"` |
| `revenue` | Number | 該區間的營收金額 | `987654321` |
| `growthRate` | Number | 與前一區間相比的成長率 | `0.15` (代表 +15%) |

## 3. 分析報告 (AnalysisReport)

由系統生成的分析結果與投資建議。

**來源**: 系統內部根據 `FinancialData` 和其他資訊分析產生。

| 屬性 (Attribute) | 類型 (Type) | 描述 | 範例 |
|---|---|---|---|
| `companyId` | String | 關聯的公司股票代碼 | `"2330"` |
| `advantages` | Array<String> | AI 分析出的優勢列表 | `["營收穩定成長", "產品創新"]` |
| `risks` | Array<String> | AI 分析出的風險列表 | `["負債比率升高", "產業競爭加劇"]` |
| `summary` | String | AI 生成的自然語言總結 | `"這家公司近期營收成長穩定..."` |
| `suggestion` | Enum | 投資建議 | `"可考慮買進"` (可選值: `建議觀望`, `可考慮買進`, `高風險不建議`) |
| `confidenceScore` | Number | 建議的信心分數 (0-100) | `85` |
| `lastUpdated` | String | 分析報告的最後更新時間 (ISO 8601) | `"2025-11-10T10:00:00Z"` |

## 4. 觀察清單項目 (WatchlistItem)

代表使用者收藏在觀察清單中的一個公司項目。

**來源**: 使用者操作儲存於瀏覽器的 `LocalStorage`。

| 屬性 (Attribute) | 類型 (Type) | 描述 | 範例 |
|---|---|---|---|
| `companyId` | String | 公司股票代碼 | `"2330"` |
| `companyName` | String | 公司簡稱 | `"台積電"` |
| `addedAt` | String | 加入清單的時間 (ISO 8601) | `"2025-11-10T11:30:00Z"` |
| `lastUpdateStatus` | String | 與系統中最新報告相比的狀態 | `"已是最新"` 或 `"有新報告"` |
