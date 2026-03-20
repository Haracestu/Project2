/**
 * 新上市股票監控器 - 監控和處理新上市股票資料
 * New Listing Monitor - Monitors and processes new listing stock data
 */
import { fetchNewListingsFromTWSE, loadStockDetailsFromTWSE } from '../api.js';

export class NewListingMonitor {
    constructor() {
        this.lastCheckDate = null;
        this.storageKey = 'stocksense_last_new_listing_check';
        this.newStocksKey = 'stocksense_new_listings';
        this.init();
    }

    /**
     * 初始化監控器
     */
    init() {
        // 從localStorage載入最後檢查日期
        const storedDate = localStorage.getItem(this.storageKey);
        if (storedDate) {
            this.lastCheckDate = new Date(storedDate);
        } else {
            // 如果沒有記錄，設定為30天前
            this.lastCheckDate = new Date();
            this.lastCheckDate.setDate(this.lastCheckDate.getDate() - 30);
            this.saveLastCheckDate();
        }
    }

    /**
     * 檢查是否有新上市股票
     * @returns {Promise<Array>} 新上市股票陣列
     */
    async checkForNewListings() {
        try {
            // 模擬從台灣證交所API獲取資料
            const newStocks = await this.fetchNewListingsFromTWSE();

            if (newStocks.length > 0) {
                // 儲存新股票資料
                this.saveNewStocks(newStocks);

                // 更新最後檢查日期
                this.lastCheckDate = new Date();
                this.saveLastCheckDate();
            }

            return newStocks;
        } catch (error) {
            console.error('檢查新上市股票失敗:', error);
            throw error;
        }
    }

    /**
     * 從台灣證交所獲取新上市股票
     * @returns {Promise<Array>} 新上市股票陣列
     */
    async fetchNewListingsFromTWSE() {
        return await fetchNewListingsFromTWSE();
    }

    /**
     * 儲存新股票資料到localStorage
     * @param {Array} newStocks - 新股票陣列
     */
    saveNewStocks(newStocks) {
        const existingStocks = this.getStoredNewStocks();
        const updatedStocks = [...existingStocks, ...newStocks];

        // 保留最近30天的資料
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const filteredStocks = updatedStocks.filter(stock => {
            const stockDate = new Date(stock.listingDate);
            return stockDate > thirtyDaysAgo;
        });

        localStorage.setItem(this.newStocksKey, JSON.stringify(filteredStocks));
    }

    /**
     * 從localStorage獲取已儲存的新股票
     * @returns {Array} 新股票陣列
     */
    getStoredNewStocks() {
        const stored = localStorage.getItem(this.newStocksKey);
        return stored ? JSON.parse(stored) : [];
    }

    /**
     * 儲存最後檢查日期
     */
    saveLastCheckDate() {
        localStorage.setItem(this.storageKey, this.lastCheckDate.toISOString());
    }

    /**
     * 獲取特定股票的詳細資料
     * @param {string} stockId - 股票代碼
     * @returns {Object|null} 股票詳細資料
     */
    getStockDetails(stockId) {
        const allStocks = this.getStoredNewStocks();
        return allStocks.find(stock => stock.id === stockId) || null;
    }

    /**
     * 清除過期的股票資料（超過30天）
     */
    cleanupOldData() {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const allStocks = this.getStoredNewStocks();
        const validStocks = allStocks.filter(stock => {
            const stockDate = new Date(stock.listingDate);
            return stockDate > thirtyDaysAgo;
        });

        localStorage.setItem(this.newStocksKey, JSON.stringify(validStocks));
    }

    /**
     * 格式化股票詳情顯示
     * @param {string} stockId - 股票代碼
     * @returns {Object} 格式化的股票詳情
     */
    formatStockDetails(stockId) {
        const stock = this.getStockDetails(stockId);
        if (!stock) return null;

        return {
            displayName: `${stock.shortName} (${stock.id})`,
            formattedPrice: `$${stock.firstDayPrice?.toFixed(2) || 'N/A'}`,
            formattedChange: `${stock.firstDayChange > 0 ? '+' : ''}${stock.firstDayChange?.toFixed(2) || '0.00'}%`,
            formattedDate: new Date(stock.listingDate).toLocaleDateString('zh-TW'),
            changeColor: stock.firstDayChange >= 0 ? 'green' : 'red',
            industry: stock.industry || '未分類',
            market: stock.market || '未指定',
            description: stock.description || '暫無描述'
        };
    }

    /**
     * 從台灣證交所載入股票詳細資料
     * @param {string} stockId - 股票代碼
     * @returns {Promise<Object>} 股票詳細資料
     */
    async loadStockDetailsFromTWSE(stockId) {
        return await loadStockDetailsFromTWSE(stockId);
    }

    /**
     * 獲取整合的股票詳細資料
     * @param {string} stockId - 股票代碼
     * @returns {Promise<Object>} 整合的股票資料
     */
    async getIntegratedStockDetails(stockId) {
        const basicInfo = this.getStockDetails(stockId);
        if (!basicInfo) {
            throw new Error('股票基本資料不存在');
        }

        try {
            const detailedInfo = await this.loadStockDetailsFromTWSE(stockId);
            return {
                ...basicInfo,
                ...detailedInfo
            };
        } catch (error) {
            console.warn(`無法載入股票 ${stockId} 的詳細資料:`, error);
            // 返回基本資料
            return basicInfo;
        }
    }

    /**
     * 獲取統計資料
     * @returns {Object} 統計資訊
     */
    getStatistics() {
        const allStocks = this.getStoredNewStocks();
        const now = new Date();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        const recentStocks = allStocks.filter(stock => {
            const stockDate = new Date(stock.listingDate);
            return stockDate > sevenDaysAgo;
        });

        return {
            totalNewStocks: allStocks.length,
            recentStocksCount: recentStocks.length,
            lastCheckDate: this.lastCheckDate,
            averageFirstDayChange: allStocks.length > 0
                ? allStocks.reduce((sum, stock) => sum + stock.firstDayChange, 0) / allStocks.length
                : 0
        };
    }
}

// 預設導出單例實例
export default new NewListingMonitor();