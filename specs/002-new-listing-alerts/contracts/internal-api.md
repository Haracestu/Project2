# Internal API Contracts: 新上市股票監控與通知系統

**Feature**: 002-new-listing-alerts  
**Date**: 2026-03-13  
**Purpose**: 定義內部模組間的介面合約，確保模組化開發與測試

## NewListingMonitor API

### 介面定義
```javascript
class NewListingMonitor {
  // 獲取新上市股票資料
  async fetchNewListings(days = 30) => Promise<NewListingStock[]>

  // 檢查是否有新股票上市
  async checkForNewStocks() => Promise<NewListingStock[]>

  // 快取股票資料
  async cacheStockData(stocks) => Promise<void>

  // 從快取載入資料
  async loadCachedData() => Promise<NewListingStock[]>
}
```

### 合約規範
- **輸入驗證**: days參數必須為正整數，預設30
- **輸出格式**: 返回標準化NewListingStock物件陣列
- **錯誤處理**: 網路錯誤時拋出NetworkError，資料解析錯誤拋出ParseError
- **效能要求**: 首次載入 < 5秒，快取載入 < 1秒

## NotificationService API

### 介面定義
```javascript
class NotificationService {
  // 請求通知權限
  async requestPermission() => Promise<NotificationPermission>

  // 發送網頁推送通知
  async sendPushNotification(stock, userPrefs) => Promise<void>

  // 排程郵件通知
  async scheduleEmailNotification(stock, userPrefs) => Promise<void>

  // 檢查通知支援度
  isSupported() => boolean
}
```

### 合約規範
- **權限處理**: 必須先檢查並請求通知權限
- **通知內容**: 包含股票代碼、名稱、上市日期
- **用戶偏好**: 根據用戶設定決定通知類型
- **錯誤處理**: 不支援通知時靜默失敗，不影響其他功能

## SubscriptionManager API

### 介面定義
```javascript
class SubscriptionManager {
  // 儲存用戶訂閱偏好
  async savePreferences(prefs) => Promise<void>

  // 載入用戶訂閱偏好
  async loadPreferences() => Promise<UserSubscription>

  // 檢查用戶是否訂閱特定通知
  isSubscribedTo(notificationType) => boolean

  // 更新訂閱狀態
  async updateSubscription(type, enabled) => Promise<void>
}
```

### 合約規範
- **資料持久化**: 使用LocalStorage確保資料持久性
- **預設值**: 未設定時提供合理預設值
- **資料驗證**: 驗證email格式和必填欄位
- **隱私保護**: 不儲存敏感個人資訊

## UI Integration Contracts

### NewListingUI 元件介面
```javascript
// 新上市股票列表元件
<new-listing-list stocks="Array" onSelect="Function"></new-listing-list>

// 新上市股票詳情元件
<new-listing-detail stock="Object" onAnalyze="Function"></new-listing-detail>

// 通知設定元件
<notification-settings prefs="Object" onSave="Function"></notification-settings>
```

### 事件合約
- **stock-selected**: 用戶點擊股票項目時觸發
- **notification-updated**: 通知偏好變更時觸發
- **subscription-changed**: 訂閱狀態變更時觸發

## 測試合約

### Mock 物件規範
- **API Mock**: 模擬台灣證交所API回應
- **Storage Mock**: 模擬LocalStorage和IndexedDB
- **Notification Mock**: 模擬瀏覽器Notification API

### 測試資料格式
所有測試使用標準化測試資料，確保一致性與可重複性。