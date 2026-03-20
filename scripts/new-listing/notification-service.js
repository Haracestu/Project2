/**
 * 通知服務 - 處理新上市股票的通知發送
 * Notification Service - Handles notification delivery for new listing stocks
 */
export class NotificationService {
    constructor() {
        this.permission = null;
        this.init();
    }

    /**
     * 初始化通知服務
     */
    async init() {
        // 檢查瀏覽器是否支援通知
        if (!('Notification' in window) || typeof window.Notification === 'undefined') {
            console.warn('此瀏覽器不支援通知功能');
            this.permission = 'default';
            return;
        }

        // 獲取當前權限狀態
        this.permission = window.Notification.permission || 'default';
    }

    /**
     * 請求通知權限
     * @returns {Promise<string>} 權限狀態
     */
    async requestPermission() {
        if (!('Notification' in window) || !window.Notification || typeof window.Notification.requestPermission !== 'function') {
            throw new Error('瀏覽器不支援通知功能');
        }

        try {
            const permission = await window.Notification.requestPermission();
            this.permission = permission;
            return permission;
        } catch (error) {
            console.error('請求通知權限失敗:', error);
            throw error;
        }
    }

    /**
     * 檢查是否有通知權限
     * @returns {boolean} 是否有權限
     */
    hasPermission() {
        return this.permission === 'granted';
    }

    /**
     * 發送新上市股票通知
     * @param {Object} stockData - 股票資料
     * @param {string} stockData.id - 股票代碼
     * @param {string} stockData.name - 公司名稱
     * @param {string} stockData.listingDate - 上市日期
     * @param {number} stockData.firstDayChange - 首日漲跌幅
     */
    async sendNewListingNotification(stockData) {
        if (!this.hasPermission()) {
            console.warn('沒有通知權限，無法發送通知');
            return;
        }

        const title = '🎉 新上市股票通知';
        const options = {
            body: `${stockData.name} (${stockData.id}) 今日上市！\n首日漲跌幅: ${stockData.firstDayChange > 0 ? '+' : ''}${stockData.firstDayChange.toFixed(2)}%`,
            icon: '/assets/images/new-listing/stock-icon.png',
            badge: '/assets/images/new-listing/badge.png',
            tag: `new-listing-${stockData.id}`,
            requireInteraction: false,
            silent: false,
            data: {
                stockId: stockData.id,
                action: 'view-details'
            }
        };

        try {
            const notification = new Notification(title, options);

            // 設定通知點擊事件
            notification.onclick = () => {
                // 導向股票詳情頁面
                try {
                    if (typeof window.focus === 'function') {
                        window.focus();
                    }
                } catch (error) {
                    // 在測試環境或不支援 focus 的情況下忽略
                }
                // 這裡可以觸發顯示股票詳情的事件
                this.handleNotificationClick(stockData);
            };

            // 自動關閉通知（5秒後）
            setTimeout(() => {
                notification.close();
            }, 5000);

            return notification;
        } catch (error) {
            console.error('發送通知失敗:', error);
            throw error;
        }
    }

    /**
     * 處理通知點擊事件
     * @param {Object} stockData - 股票資料
     */
    handleNotificationClick(stockData) {
        // 發送自訂事件，讓UI層處理
        const event = new CustomEvent('notificationClicked', {
            detail: {
                stockId: stockData.id,
                action: 'view-details'
            }
        });
        window.dispatchEvent(event);
    }

    /**
     * 發送每日摘要郵件（模擬）
     * @param {Array} newStocks - 新上市股票陣列
     * @returns {Promise<boolean>} 是否成功發送
     */
    async sendDailySummaryEmail(newStocks) {
        // 在純前端環境中，這是一個模擬實現
        // 實際應用中，這會呼叫後端API

        if (newStocks.length === 0) {
            console.log('今日無新上市股票，跳過郵件發送');
            return true;
        }

        const subject = `📈 StockSense 新上市股票每日摘要 - ${new Date().toLocaleDateString('zh-TW')}`;
        const body = this.generateEmailBody(newStocks);

        console.log('模擬發送郵件:', { subject, body });

        // 在實際實現中，這裡會呼叫郵件服務API
        // await fetch('/api/send-email', { ... })

        return true;
    }

    /**
     * 生成郵件內容
     * @param {Array} newStocks - 新上市股票陣列
     * @returns {string} 郵件HTML內容
     */
    generateEmailBody(newStocks) {
        const stockList = newStocks.map(stock => `
            <tr>
                <td>${stock.id}</td>
                <td>${stock.name}</td>
                <td>${stock.listingDate}</td>
                <td style="color: ${stock.firstDayChange >= 0 ? 'green' : 'red'}">
                    ${stock.firstDayChange > 0 ? '+' : ''}${stock.firstDayChange.toFixed(2)}%
                </td>
            </tr>
        `).join('');

        return `
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; }
                    table { border-collapse: collapse; width: 100%; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    .positive { color: green; }
                    .negative { color: red; }
                </style>
            </head>
            <body>
                <h2>StockSense 新上市股票每日摘要</h2>
                <p>今日共有 ${newStocks.length} 支新股票上市：</p>

                <table>
                    <thead>
                        <tr>
                            <th>股票代碼</th>
                            <th>公司名稱</th>
                            <th>上市日期</th>
                            <th>首日漲跌幅</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${stockList}
                    </tbody>
                </table>

                <p><br>欲查看詳細分析，請訪問 <a href="https://stocksense.example.com">StockSense</a></p>
            </body>
            </html>
        `;
    }
}

// 預設導出單例實例
export default new NotificationService();