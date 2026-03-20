# Quick Start Guide: 新上市股票監控與通知系統

**Feature**: 002-new-listing-alerts  
**Date**: 2026-03-13  
**Audience**: 開發者、測試者、產品負責人

## 功能概述

新上市股票監控與通知系統讓用戶能夠：
- 訂閱新上市股票通知
- 接收網頁推送和郵件通知
- 檢視新上市股票詳細資訊
- 與StockSense AI分析整合

## 快速開始

### 1. 環境準備

確保開發環境已設定：
```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm start
```

### 2. 功能測試

#### 基本功能測試
1. 開啟 `index.html` 進入StockSense主頁面
2. 點擊「新上市股票」選單
3. 驗證新上市股票列表顯示
4. 測試通知設定功能

#### 通知功能測試
1. 在通知設定中啟用網頁推送
2. 允許瀏覽器通知權限
3. 模擬新上市股票事件
4. 驗證推送通知是否出現

### 3. 開發者指南

#### 核心模組
```javascript
// 新上市股票監控
import { NewListingMonitor } from './scripts/new-listing-monitor.js';

// 通知服務
import { NotificationService } from './scripts/notification-service.js';

// 訂閱管理
import { SubscriptionManager } from './scripts/subscription-manager.js';
```

#### 測試執行
```bash
# 執行所有測試
npm test

# 執行特定測試
npm test -- new-listing-monitor.test.js
```

## 使用者操作流程

### 訂閱通知
1. 進入「設定」頁面
2. 找到「新上市股票通知」區塊
3. 勾選「啟用網頁推送」
4. 可選：設定郵件通知和偏好

### 檢視新上市股票
1. 從主頁面點擊「新上市股票」
2. 瀏覽股票列表
3. 點擊股票項目查看詳情
4. 點擊「查看分析」整合至StockSense

### 管理通知偏好
1. 進入設定頁面
2. 調整通知頻率
3. 選擇關注的產業類別
4. 設定郵件摘要時間

## 疑難排解

### 常見問題

#### 通知未顯示
- **問題**: 瀏覽器阻止通知
- **解決**: 檢查瀏覽器設定，允許網站通知權限

#### 資料載入失敗
- **問題**: 網路連線問題
- **解決**: 檢查網路連線，重新整理頁面

#### 郵件通知未收到
- **問題**: 郵件設定不正確
- **解決**: 驗證郵件地址格式，檢查垃圾郵件資料夾

### 開發除錯

#### 啟用開發模式
```javascript
// 在console中執行
localStorage.setItem('debug', 'true');
```

#### 模擬資料
```javascript
// 載入測試資料
import { mockNewListings } from './test/mock-data.js';
```

## 效能指標

- **頁面載入時間**: < 3秒
- **通知響應時間**: < 5秒
- **資料更新頻率**: 每日自動
- **測試覆蓋率**: > 90%

## 支援與聯絡

如有問題，請參考：
- [技術規格](spec.md)
- [實作計劃](plan.md)
- [資料模型](data-model.md)

或聯絡開發團隊。