# Data Model: 新上市股票監控與通知系統

**Feature**: 002-new-listing-alerts  
**Date**: 2026-03-13  
**Related**: [spec.md](spec.md), [research.md](research.md)

## 實體定義

### 新上市股票 (NewListingStock)
**用途**: 儲存新上市股票的基本資訊與首日表現資料

| 欄位名稱 | 資料型別 | 必填 | 描述 | 驗證規則 |
|----------|----------|------|------|----------|
| stockCode | string | ✅ | 股票代碼 (e.g., "2330") | 4-6位數字字母組合 |
| companyName | string | ✅ | 公司名稱 | 1-100字元 |
| listingDate | Date | ✅ | 上市日期 | ISO 8601格式 |
| initialPrice | number | ✅ | 首日收盤價 | > 0 |
| openingPrice | number | ✅ | 開盤價 | > 0 |
| changePercent | number | ✅ | 漲跌幅百分比 | -100 到 100 |
| changeAmount | number | ✅ | 漲跌金額 | 計算得出 |
| companyProfile | string | ✅ | 公司簡介 | 100-500字元 |
| industryCategory | string | ✅ | 產業分類 | 預定義分類清單 |
| marketCap | number | ❌ | 市值 (億) | > 0 |
| peRatio | number | ❌ | 本益比 | > 0 |

**狀態轉移**:
- `new` → `active` (上市後30天內)
- `active` → `archived` (超過30天)

**驗證規則**:
- 上市日期必須在過去30天內
- 漲跌幅計算: `((initialPrice - openingPrice) / openingPrice) * 100`
- 產業分類必須來自預定義清單: 科技、傳產、金融、其他

### 用戶訂閱偏好 (UserSubscription)
**用途**: 管理用戶的通知偏好設定

| 欄位名稱 | 資料型別 | 必填 | 描述 | 驗證規則 |
|----------|----------|------|------|----------|
| userId | string | ✅ | 用戶識別碼 | UUID格式 |
| enablePush | boolean | ✅ | 啟用網頁推送 | 預設: true |
| enableEmail | boolean | ✅ | 啟用郵件通知 | 預設: false |
| emailAddress | string | ❌ | 郵件地址 | 有效email格式 |
| emailFrequency | string | ❌ | 郵件頻率 | "daily", "weekly" |
| subscribedIndustries | string[] | ❌ | 訂閱產業 | 產業分類陣列 |
| lastNotification | Date | ❌ | 最後通知時間 | ISO 8601格式 |

**驗證規則**:
- 如果enableEmail為true，emailAddress必填
- emailFrequency僅在enableEmail為true時有效
- subscribedIndustries為空表示訂閱所有產業

### 通知記錄 (NotificationRecord)
**用途**: 追蹤已發送的通知，避免重複發送

| 欄位名稱 | 資料型別 | 必填 | 描述 | 驗證規則 |
|----------|----------|------|------|----------|
| id | string | ✅ | 通知ID | UUID格式 |
| userId | string | ✅ | 用戶識別碼 | UUID格式 |
| stockCode | string | ✅ | 股票代碼 | 有效股票代碼 |
| notificationType | string | ✅ | 通知類型 | "push", "email" |
| sentAt | Date | ✅ | 發送時間 | ISO 8601格式 |
| status | string | ✅ | 發送狀態 | "sent", "failed", "pending" |

**驗證規則**:
- 同一天對同一用戶同一股票只能發送一次通知
- 發送狀態更新必須及時反應

## 資料關係

```
UserSubscription (1) ──── (N) NotificationRecord
    │
    └── (N) NewListingStock (關注特定產業)
```

## 資料存取模式

### 本地儲存策略
- **NewListingStock**: IndexedDB (支援複雜查詢，快取最近30天資料)
- **UserSubscription**: LocalStorage (簡單鍵值存取)
- **NotificationRecord**: IndexedDB (追蹤通知歷史)

### 資料同步機制
- 每日定時從台灣證交所API更新新上市股票資料
- 用戶偏好即時儲存至LocalStorage
- 通知記錄保留30天，逾期自動清理

## 資料完整性約束

### 業務規則
1. 新上市股票資料必須每日更新
2. 用戶訂閱偏好必須在變更時立即儲存
3. 通知發送前必須檢查是否已發送過相同通知
4. 股票資料必須包含所有必填欄位才能顯示

### 資料驗證
- 股票代碼格式驗證
- 日期範圍檢查 (最近30天)
- 數值範圍驗證 (價格 > 0)
- 字串長度限制檢查