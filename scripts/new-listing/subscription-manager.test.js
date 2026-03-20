import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';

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
import { SubscriptionManager } from '../new-listing/subscription-manager.js';

describe('SubscriptionManager 測試', () => {
    let subscriptionManager;

    beforeEach(() => {
        // 重置localStorage
        localStorage.clear();
        jest.clearAllMocks();

        // 建立新的實例
        subscriptionManager = new SubscriptionManager();
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('初始化', () => {
        test('應該在初始化時設定預設訂閱狀態為false', () => {
            // 重置localStorage來測試初始化
            localStorage.clear();
            const newManager = new SubscriptionManager();

            // 當localStorage為空時，init()會設定預設值
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_subscription', 'false');
        });

        test('如果已有訂閱狀態，不應該覆蓋', () => {
            // 重置localStorage並設定現有值
            localStorage.clear();
            localStorage.setItem('stocksense_new_listing_subscription', 'true');

            // 重置mock計數
            jest.clearAllMocks();

            const newManager = new SubscriptionManager();

            // 不應該再次呼叫setItem設定預設值
            expect(localStorage.setItem).not.toHaveBeenCalledWith('stocksense_new_listing_subscription', 'false');
        });
    });

    describe('getSubscriptionStatus', () => {
        test('應該返回false當未訂閱時', () => {
            localStorage.setItem('stocksense_new_listing_subscription', 'false');
            expect(subscriptionManager.getSubscriptionStatus()).toBe(false);
        });

        test('應該返回true當已訂閱時', () => {
            localStorage.setItem('stocksense_new_listing_subscription', 'true');
            expect(subscriptionManager.getSubscriptionStatus()).toBe(true);
        });

        test('應該返回false當localStorage為空時', () => {
            expect(subscriptionManager.getSubscriptionStatus()).toBe(false);
        });
    });

    describe('setSubscriptionStatus', () => {
        test('應該正確設定true狀態', () => {
            subscriptionManager.setSubscriptionStatus(true);
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_subscription', 'true');
        });

        test('應該正確設定false狀態', () => {
            subscriptionManager.setSubscriptionStatus(false);
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_subscription', 'false');
        });
    });

    describe('toggleSubscription', () => {
        test('應該從false切換為true', () => {
            localStorage.setItem('stocksense_new_listing_subscription', 'false');
            const result = subscriptionManager.toggleSubscription();
            expect(result).toBe(true);
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_subscription', 'true');
        });

        test('應該從true切換為false', () => {
            localStorage.setItem('stocksense_new_listing_subscription', 'true');
            const result = subscriptionManager.toggleSubscription();
            expect(result).toBe(false);
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_subscription', 'false');
        });
    });

    describe('shouldShowSubscriptionPrompt', () => {
        test('應該顯示提示當未訂閱且未曾顯示過', () => {
            expect(subscriptionManager.shouldShowSubscriptionPrompt()).toBe(true);
        });

        test('不應該顯示提示當已訂閱', () => {
            subscriptionManager.setSubscriptionStatus(true);
            expect(subscriptionManager.shouldShowSubscriptionPrompt()).toBe(false);
        });

        test('不應該顯示提示當已顯示過', () => {
            subscriptionManager.markSubscriptionPromptShown();
            expect(subscriptionManager.shouldShowSubscriptionPrompt()).toBe(false);
        });
    });

    describe('markSubscriptionPromptShown', () => {
        test('應該正確標記已顯示提示', () => {
            subscriptionManager.markSubscriptionPromptShown();
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_subscription_prompt_shown', 'true');
        });
    });

    describe('email subscription', () => {
        test('應該設定每日郵件訂閱狀態', () => {
            subscriptionManager.setEmailSubscriptionStatus(true);
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_email_subscription', 'true');
            expect(subscriptionManager.getEmailSubscriptionStatus()).toBe(true);

            subscriptionManager.setEmailSubscriptionStatus(false);
            expect(localStorage.setItem).toHaveBeenCalledWith('stocksense_new_listing_email_subscription', 'false');
            expect(subscriptionManager.getEmailSubscriptionStatus()).toBe(false);
        });

        test('shouldShowSubscriptionPrompt 包含郵件訂閱判斷', () => {
            // 初始狀態：推播/郵件皆關閉，且未顯示過提示
            localStorage.clear();
            subscriptionManager = new SubscriptionManager();
            expect(subscriptionManager.shouldShowSubscriptionPrompt()).toBe(true);

            subscriptionManager.setEmailSubscriptionStatus(true);
            expect(subscriptionManager.shouldShowSubscriptionPrompt()).toBe(false);
        });
    });
});