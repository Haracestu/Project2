import { describe, test, expect, beforeEach, afterEach, jest } from '@jest/globals';

// Mock Notification API
const mockNotification = {
    onclick: null,
    close: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn()
};

Object.defineProperty(window, 'Notification', {
    configurable: true,
    writable: true,
    value: jest.fn().mockImplementation(() => ({
        onclick: null,
        close: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn()
    }))
});

Object.defineProperty(window.Notification, 'permission', {
    configurable: true,
    writable: true,
    value: 'default'
});

Object.defineProperty(window.Notification, 'requestPermission', {
    configurable: true,
    writable: true,
    value: jest.fn()
});

// Mock window.dispatchEvent
const mockDispatchEvent = jest.fn();
Object.defineProperty(window, 'dispatchEvent', {
    value: mockDispatchEvent,
    writable: true
});

// 引入要測試的模組
import { NotificationService } from '../new-listing/notification-service.js';

describe('NotificationService 測試', () => {
    let notificationService;

    beforeEach(() => {
        // 重置所有mock
        jest.clearAllMocks();
        if (window.Notification && window.Notification.requestPermission) {
            window.Notification.permission = 'default';
            window.Notification.requestPermission.mockResolvedValue('granted');
        }

        // 建立新的實例
        notificationService = new NotificationService();
    });

    describe('初始化', () => {
        test('應該在支援通知的瀏覽器中正確初始化', () => {
            // 重置並確保Notification存在
            window.Notification = jest.fn().mockImplementation(() => ({
                onclick: null,
                close: jest.fn(),
                addEventListener: jest.fn(),
                removeEventListener: jest.fn()
            }));
            window.Notification.permission = 'default';
            window.Notification.requestPermission = jest.fn().mockResolvedValue('granted');

            const newService = new NotificationService();
            expect(newService.permission).toBe('default');
        });

        test('應該在不支援通知的瀏覽器中記錄警告', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
            const originalNotification = window.Notification;

            // 完全刪除Notification屬性
            delete window.Notification;

            const newService = new NotificationService();
            // 等待初始化完成
            await new Promise(resolve => setTimeout(resolve, 0));

            expect(consoleWarnSpy).toHaveBeenCalledWith('此瀏覽器不支援通知功能');
            consoleWarnSpy.mockRestore();

            // 恢復Notification
            window.Notification = originalNotification;
        });
    });

    describe('requestPermission', () => {
        test('應該成功請求權限並返回granted', async () => {
            window.Notification.requestPermission.mockResolvedValue('granted');

            const result = await notificationService.requestPermission();
            expect(result).toBe('granted');
            expect(notificationService.permission).toBe('granted');
        });

        test('應該在不支援通知時拋出錯誤', async () => {
            const originalNotification = window.Notification;
            window.Notification = undefined;

            await expect(notificationService.requestPermission()).rejects.toThrow('瀏覽器不支援通知功能');

            // 恢復Notification
            window.Notification = originalNotification;
        });

        test('應該處理請求權限時的錯誤', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            window.Notification.requestPermission.mockRejectedValue(new Error('Permission denied'));

            await expect(notificationService.requestPermission()).rejects.toThrow('Permission denied');
            expect(consoleErrorSpy).toHaveBeenCalled();
            consoleErrorSpy.mockRestore();
        });
    });

    describe('hasPermission', () => {
        test('應該返回true當權限為granted', () => {
            notificationService.permission = 'granted';
            expect(notificationService.hasPermission()).toBe(true);
        });

        test('應該返回false當權限不是granted', () => {
            notificationService.permission = 'denied';
            expect(notificationService.hasPermission()).toBe(false);
        });
    });

    describe('sendNewListingNotification', () => {
        beforeEach(() => {
            notificationService.permission = 'granted';
            window.Notification = jest.fn().mockImplementation(() => mockNotification);
        });

        test('應該成功發送通知', async () => {
            const stockData = {
                id: '9962',
                name: '有益健康',
                listingDate: '2026-03-13',
                firstDayChange: 8.5
            };

            const notification = await notificationService.sendNewListingNotification(stockData);

            expect(window.Notification).toHaveBeenCalledWith('🎉 新上市股票通知', {
                body: '有益健康 (9962) 今日上市！\n首日漲跌幅: +8.50%',
                icon: '/assets/images/new-listing/stock-icon.png',
                badge: '/assets/images/new-listing/badge.png',
                tag: 'new-listing-9962',
                requireInteraction: false,
                silent: false,
                data: {
                    stockId: '9962',
                    action: 'view-details'
                }
            });

            expect(notification).toBe(mockNotification);
        });

        test('應該在沒有權限時記錄警告', async () => {
            const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
            // 直接設定權限為denied
            notificationService.permission = 'denied';

            const stockData = { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 };
            await notificationService.sendNewListingNotification(stockData);

            expect(consoleWarnSpy).toHaveBeenCalledWith('沒有通知權限，無法發送通知');
            expect(window.Notification).not.toHaveBeenCalled();
            consoleWarnSpy.mockRestore();
        });

        test('應該設定通知點擊事件', async () => {
            const stockData = { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 };
            const notification = await notificationService.sendNewListingNotification(stockData);

            // 模擬點擊
            notification.onclick();

            expect(mockDispatchEvent).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'notificationClicked',
                    detail: {
                        stockId: '9962',
                        action: 'view-details'
                    }
                })
            );
        });

        test('應該在5秒後自動關閉通知', async () => {
            jest.useFakeTimers();
            const stockData = { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 };
            const notification = await notificationService.sendNewListingNotification(stockData);

            expect(notification.close).not.toHaveBeenCalled();

            jest.advanceTimersByTime(5000);

            expect(notification.close).toHaveBeenCalled();
            jest.useRealTimers();
        });

        test('應該處理發送通知時的錯誤', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            window.Notification.mockImplementation(() => {
                throw new Error('Notification failed');
            });

            const stockData = { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 };

            await expect(notificationService.sendNewListingNotification(stockData)).rejects.toThrow('Notification failed');
            expect(consoleErrorSpy).toHaveBeenCalled();
            consoleErrorSpy.mockRestore();
        });
    });

    describe('sendDailySummaryEmail', () => {
        test('應該成功發送每日摘要郵件', async () => {
            const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
            const newStocks = [
                { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 }
            ];

            const result = await notificationService.sendDailySummaryEmail(newStocks);

            expect(result).toBe(true);
            expect(consoleLogSpy).toHaveBeenCalledWith('模擬發送郵件:', expect.any(Object));
            consoleLogSpy.mockRestore();
        });

        test('當沒有新股票時應該跳過發送', async () => {
            const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
            const result = await notificationService.sendDailySummaryEmail([]);

            expect(result).toBe(true);
            expect(consoleLogSpy).toHaveBeenCalledWith('今日無新上市股票，跳過郵件發送');
            consoleLogSpy.mockRestore();
        });
    });

    describe('generateEmailBody', () => {
        test('應該生成正確的郵件HTML內容', () => {
            const newStocks = [
                {
                    id: '9962',
                    name: '有益健康',
                    listingDate: '2026-03-13',
                    firstDayChange: 8.5
                },
                {
                    id: '8499',
                    name: '鼎炫科技',
                    listingDate: '2026-03-12',
                    firstDayChange: -2.3
                }
            ];

            const result = notificationService.generateEmailBody(newStocks);

            expect(result).toContain('StockSense 新上市股票每日摘要');
            expect(result).toContain('9962');
            expect(result).toContain('有益健康');
            expect(result).toContain('+8.50%');
            expect(result).toContain('-2.30%');
            expect(result).toContain('<table>');
            expect(result).toContain('<tr>');
        });

        test('應該正確處理正負漲跌幅的顏色', () => {
            const newStocks = [
                { id: '9962', name: '有益健康', listingDate: '2026-03-13', firstDayChange: 8.5 },
                { id: '8499', name: '鼎炫科技', listingDate: '2026-03-12', firstDayChange: -2.3 }
            ];

            const result = notificationService.generateEmailBody(newStocks);

            expect(result).toContain('green'); // 正數漲跌幅
            expect(result).toContain('red'); // 負數漲跌幅
        });
    });
});