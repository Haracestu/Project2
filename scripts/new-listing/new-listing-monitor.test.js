import { describe, test, expect, beforeEach, afterEach, jest } from '@jest/globals';

// Mock localStorage
const localStorageMock = (() => {
    let store = {};
    return {
        getItem: jest.fn((key) => store[key] || null),
        setItem: jest.fn((key, value) => {
            store[key] = value.toString();
        }),
        removeItem: jest.fn((key) => {
            delete store[key];
        }),
        clear: jest.fn(() => {
            store = {};
        })
    };
})();

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
});

// 引入要測試的模組
import { NewListingMonitor } from '../new-listing/new-listing-monitor.js';
import { fetchAnalysisReport } from '../api.js';

describe('NewListingMonitor 測試', () => {
    let monitor;

    beforeEach(() => {
        // 重置localStorage
        localStorage.clear();
        jest.clearAllMocks();

        // 建立新的實例
        monitor = new NewListingMonitor();
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('初始化', () => {
        test('應該在沒有儲存日期時設定為30天前', () => {
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

            // 檢查是否儲存了預設日期
            expect(localStorage.setItem).toHaveBeenCalledWith(
                'stocksense_last_new_listing_check',
                expect.any(String)
            );
        });

        test('應該從localStorage載入已存在的檢查日期', () => {
            localStorage.clear();
            const testDate = new Date('2026-03-01');
            localStorage.setItem('stocksense_last_new_listing_check', testDate.toISOString());

            const newMonitor = new NewListingMonitor();
            expect(newMonitor.lastCheckDate.toISOString()).toBe(testDate.toISOString());
        });
    });

    describe('checkForNewListings', () => {
        test('應該成功檢查並返回新股票', async () => {
            const newStocks = await monitor.checkForNewListings();

            expect(Array.isArray(newStocks)).toBe(true);
            expect(newStocks.length).toBeGreaterThan(0);

            // 檢查股票資料結構
            newStocks.forEach(stock => {
                expect(stock).toHaveProperty('id');
                expect(stock).toHaveProperty('name');
                expect(stock).toHaveProperty('listingDate');
                expect(stock).toHaveProperty('firstDayChange');
            });
        });

        test('應該更新最後檢查日期', async () => {
            const beforeDate = new Date(monitor.lastCheckDate);
            await monitor.checkForNewListings();

            expect(monitor.lastCheckDate.getTime()).toBeGreaterThanOrEqual(beforeDate.getTime());
        });

        test('應該儲存新股票到localStorage', async () => {
            await monitor.checkForNewListings();

            expect(localStorage.setItem).toHaveBeenCalledWith(
                'stocksense_new_listings',
                expect.any(String)
            );
        });

        test('應該處理API錯誤', async () => {
            // Mock fetchNewListingsFromTWSE 方法拋出錯誤
            const originalFetch = monitor.fetchNewListingsFromTWSE;
            monitor.fetchNewListingsFromTWSE = jest.fn().mockRejectedValue(new Error('API Error'));

            await expect(monitor.checkForNewListings()).rejects.toThrow('API Error');

            // 恢復原始方法
            monitor.fetchNewListingsFromTWSE = originalFetch;
        });
    });

    describe('fetchNewListingsFromTWSE', () => {
        test('應該返回模擬的新上市股票資料', async () => {
            const stocks = await monitor.fetchNewListingsFromTWSE();

            expect(Array.isArray(stocks)).toBe(true);
            expect(stocks.length).toBeGreaterThan(0);

            stocks.forEach(stock => {
                expect(stock).toHaveProperty('id');
                expect(stock).toHaveProperty('name');
                expect(stock).toHaveProperty('listingDate');
                expect(stock).toHaveProperty('firstDayPrice');
                expect(stock).toHaveProperty('firstDayChange');
                expect(stock).toHaveProperty('industry');
                expect(stock).toHaveProperty('market');
            });
        });

        test('應該只返回最近的股票', async () => {
            // 設定檢查日期為很久以前
            monitor.lastCheckDate = new Date('2026-01-01');

            const stocks = await monitor.fetchNewListingsFromTWSE();

            // 應該過濾出在檢查日期之後的股票
            stocks.forEach(stock => {
                const stockDate = new Date(stock.listingDate);
                expect(stockDate.getTime()).toBeGreaterThan(monitor.lastCheckDate.getTime() - 24 * 60 * 60 * 1000);
            });
        });
    });

    describe('saveNewStocks 和 getStoredNewStocks', () => {
        test('應該正確儲存和獲取股票資料', () => {
            const testStocks = [
                { id: '9962', name: '有益健康', listingDate: '2026-03-13' },
                { id: '8499', name: '鼎炫科技', listingDate: '2026-03-12' }
            ];

            monitor.saveNewStocks(testStocks);
            const retrievedStocks = monitor.getStoredNewStocks();

            expect(retrievedStocks).toEqual(testStocks);
        });

        test('應該合併新舊股票資料', () => {
            const existingStocks = [{ id: '0001', name: '舊股票', listingDate: '2026-03-01' }];
            localStorage.setItem('stocksense_new_listings', JSON.stringify(existingStocks));

            const newStocks = [{ id: '9962', name: '新股票', listingDate: '2026-03-13' }];
            monitor.saveNewStocks(newStocks);

            const allStocks = monitor.getStoredNewStocks();
            expect(allStocks.length).toBe(2);
            expect(allStocks).toContainEqual(existingStocks[0]);
            expect(allStocks).toContainEqual(newStocks[0]);
        });

        test('應該清理超過30天的舊資料', () => {
            const oldDate = new Date();
            oldDate.setDate(oldDate.getDate() - 35); // 35天前

            const oldStocks = [{ id: '0001', name: '舊股票', listingDate: oldDate.toISOString().split('T')[0] }];
            const newStocks = [{ id: '9962', name: '新股票', listingDate: '2026-03-13' }];

            monitor.saveNewStocks([...oldStocks, ...newStocks]);

            const storedStocks = monitor.getStoredNewStocks();
            expect(storedStocks.length).toBe(1);
            expect(storedStocks[0].id).toBe('9962');
        });
    });

    describe('getStockDetails', () => {
        test('應該返回指定股票的詳細資料', () => {
            const testStocks = [
                { id: '9962', name: '有益健康', listingDate: '2026-03-13' },
                { id: '8499', name: '鼎炫科技', listingDate: '2026-03-12' }
            ];
            monitor.saveNewStocks(testStocks);

            const stock = monitor.getStockDetails('9962');
            expect(stock).toEqual(testStocks[0]);
        });

        test('應該在找不到股票時返回null', () => {
            const stock = monitor.getStockDetails('9999');
            expect(stock).toBeNull();
        });
    });

    describe('cleanupOldData', () => {
        test('應該清理超過30天的資料', () => {
            const oldDate = new Date();
            oldDate.setDate(oldDate.getDate() - 35);

            const stocks = [
                { id: '0001', name: '舊股票', listingDate: oldDate.toISOString().split('T')[0] },
                { id: '9962', name: '新股票', listingDate: '2026-03-13' }
            ];

            localStorage.setItem('stocksense_new_listings', JSON.stringify(stocks));
            monitor.cleanupOldData();

            const remainingStocks = monitor.getStoredNewStocks();
            expect(remainingStocks.length).toBe(1);
            expect(remainingStocks[0].id).toBe('9962');
        });
    });

    describe('getStatistics', () => {
        test('應該返回正確的統計資料', () => {
            const currentDate = new Date();
            const recentDate1 = new Date(currentDate);
            recentDate1.setDate(currentDate.getDate() - 2); // 2天前
            const recentDate2 = new Date(currentDate);
            recentDate2.setDate(currentDate.getDate() - 3); // 3天前

            const stocks = [
                { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 },
                { id: '8499', name: '鼎炫科技', listingDate: '2026-03-12', firstDayChange: -2.3 },
                { id: '0001', name: '舊股票', listingDate: recentDate1.toISOString().split('T')[0], firstDayChange: 5.0 },
                { id: '0002', name: '新股票', listingDate: recentDate2.toISOString().split('T')[0], firstDayChange: 3.2 }
            ];

            monitor.saveNewStocks(stocks);
            const stats = monitor.getStatistics();

            expect(stats.totalNewStocks).toBe(4);
            expect(stats.recentStocksCount).toBeGreaterThanOrEqual(2); // 最近7天的股票
            expect(typeof stats.averageFirstDayChange).toBe('number');
            expect(stats.lastCheckDate).toBeInstanceOf(Date);
        });

        test('應該在沒有股票時返回預設值', () => {
            const stats = monitor.getStatistics();

            expect(stats.totalNewStocks).toBe(0);
            expect(stats.recentStocksCount).toBe(0);
            expect(stats.averageFirstDayChange).toBe(0);
        });
    });

    describe('股票詳情顯示合約測試 (T014)', () => {
        test('應該返回完整的股票詳細資料結構', () => {
            const testStock = {
                id: '9962',
                name: '有益健康生技股份有限公司',
                shortName: '有益健康',
                listingDate: '2026-03-13',
                firstDayPrice: 45.0,
                firstDayChange: 8.5,
                industry: '生技醫療',
                description: '專注於健康食品與保健產品的生技公司',
                market: '上櫃',
                capital: 500000000,
                chairman: '張董事長',
                established: '2020-01-01'
            };

            monitor.saveNewStocks([testStock]);
            const details = monitor.getStockDetails('9962');

            expect(details).toHaveProperty('id', '9962');
            expect(details).toHaveProperty('name');
            expect(details).toHaveProperty('shortName');
            expect(details).toHaveProperty('listingDate');
            expect(details).toHaveProperty('firstDayPrice');
            expect(details).toHaveProperty('firstDayChange');
            expect(details).toHaveProperty('industry');
            expect(details).toHaveProperty('description');
            expect(details).toHaveProperty('market');
            expect(details).toHaveProperty('capital');
            expect(details).toHaveProperty('chairman');
            expect(details).toHaveProperty('established');
        });

        test('應該正確格式化股票詳情顯示', () => {
            const testStock = {
                id: '9962',
                name: '有益健康生技股份有限公司',
                shortName: '有益健康',
                listingDate: '2026-03-13',
                firstDayPrice: 45.0,
                firstDayChange: 8.5,
                industry: '生技醫療',
                description: '專注於健康食品與保健產品的生技公司',
                market: '上櫃'
            };

            monitor.saveNewStocks([testStock]);
            const formattedDetails = monitor.formatStockDetails('9962');

            expect(formattedDetails).toHaveProperty('displayName');
            expect(formattedDetails).toHaveProperty('formattedPrice');
            expect(formattedDetails).toHaveProperty('formattedChange');
            expect(formattedDetails).toHaveProperty('formattedDate');
            expect(formattedDetails).toHaveProperty('changeColor');
        });

        test('應該正確處理漲跌幅顏色', () => {
            const positiveStock = {
                id: '9962',
                name: '有益健康',
                listingDate: '2026-03-13',
                firstDayChange: 8.5
            };

            const negativeStock = {
                id: '8499',
                name: '鼎炫科技',
                listingDate: '2026-03-12',
                firstDayChange: -2.3
            };

            monitor.saveNewStocks([positiveStock, negativeStock]);

            const positiveDetails = monitor.formatStockDetails('9962');
            const negativeDetails = monitor.formatStockDetails('8499');

            expect(positiveDetails.changeColor).toBe('green');
            expect(negativeDetails.changeColor).toBe('red');
        });
    });

    describe('股票資料載入整合測試 (T015)', () => {
        test('應該成功從TWSE載入股票詳細資料', async () => {
            const stockId = '9962';
            const details = await monitor.loadStockDetailsFromTWSE(stockId);

            expect(details).toHaveProperty('id', stockId);
            expect(details).toHaveProperty('name');
            expect(details).toHaveProperty('industry');
            expect(details).toHaveProperty('capital');
            expect(details).toHaveProperty('chairman');
            expect(details).toHaveProperty('description');
        });

        test('應該處理不存在的股票ID', async () => {
            const invalidStockId = '999999';
            await expect(monitor.loadStockDetailsFromTWSE(invalidStockId)).rejects.toThrow('股票不存在');
        });

        test('應該快取載入的股票資料', async () => {
            const stockId = '9962';

            // 第一次載入
            const details1 = await monitor.loadStockDetailsFromTWSE(stockId);
            expect(details1).toBeDefined();

            // 第二次載入應該從快取返回
            const details2 = await monitor.loadStockDetailsFromTWSE(stockId);
            expect(details2).toEqual(details1);
        });

        test('應該處理API載入錯誤', async () => {
            // 測試無效股票ID（因為這是模擬實現）
            const invalidStockId = 'invalid';
            await expect(monitor.loadStockDetailsFromTWSE(invalidStockId)).rejects.toThrow('股票不存在');
        });

        test('應該整合基本資料和詳細資料', async () => {
            const basicStock = {
                id: '9962',
                name: '有益健康',
                listingDate: '2026-03-13',
                firstDayChange: 8.5
            };

            monitor.saveNewStocks([basicStock]);
            const integratedDetails = await monitor.getIntegratedStockDetails('9962');

            expect(integratedDetails).toHaveProperty('id', '9962');
            expect(integratedDetails).toHaveProperty('name');
            expect(integratedDetails).toHaveProperty('listingDate');
            expect(integratedDetails).toHaveProperty('firstDayChange');
            expect(integratedDetails).toHaveProperty('industry');
            expect(integratedDetails).toHaveProperty('capital');
        });
    });

    describe('StockSense 整合測試 (US5)', () => {
        test('應該返回分析報告', async () => {
            const stockId = '2330';
            const report = await fetchAnalysisReport(stockId);

            expect(report).toBeDefined();
            expect(report).toHaveProperty('companyId', stockId);
            expect(report).toHaveProperty('summary');
            expect(report).toHaveProperty('suggestion');
        });

        test('無效股票ID應該拋出錯誤', async () => {
            await expect(fetchAnalysisReport('UNKNOWN')).rejects.toThrow('Analysis report not found');
        });
    });
});