/**
 * 訂閱管理器 - 管理新上市股票通知的訂閱狀態
 * Subscription Manager - Manages subscription status for new listing stock notifications
 */
export class SubscriptionManager {
    constructor() {
        this.storageKey = 'stocksense_new_listing_subscription';
        this.emailPreferenceKey = 'stocksense_new_listing_email_subscription';
        this.promptShownKey = 'stocksense_subscription_prompt_shown';
        this.init();
    }

    /**
     * 初始化訂閱管理器
     */
    init() {
        // 確保localStorage中有預設值
        if (!localStorage.getItem(this.storageKey)) {
            this.setSubscriptionStatus(false);
        }

        if (!localStorage.getItem(this.emailPreferenceKey)) {
            this.setEmailSubscriptionStatus(false);
        }

        if (!localStorage.getItem(this.promptShownKey)) {
            localStorage.setItem(this.promptShownKey, 'false');
        }
    }

    /**
     * 獲取當前訂閱狀態
     * @returns {boolean} 是否已訂閱
     */
    getSubscriptionStatus() {
        const status = localStorage.getItem(this.storageKey);
        return status === 'true';
    }

    /**
     * 設定訂閱狀態
     * @param {boolean} isSubscribed - 是否訂閱
     */
    setSubscriptionStatus(isSubscribed) {
        localStorage.setItem(this.storageKey, isSubscribed.toString());
    }

    /**
     * 獲取每日郵件摘要訂閱狀態
     * @returns {boolean} 是否已訂閱郵件
     */
    getEmailSubscriptionStatus() {
        const status = localStorage.getItem(this.emailPreferenceKey);
        return status === 'true';
    }

    /**
     * 設定每日郵件摘要訂閱狀態
     * @param {boolean} isSubscribed - 是否訂閱
     */
    setEmailSubscriptionStatus(isSubscribed) {
        localStorage.setItem(this.emailPreferenceKey, isSubscribed.toString());
    }

    /**
     * 切換訂閱狀態
     * @returns {boolean} 新的訂閱狀態
     */
    toggleSubscription() {
        const currentStatus = this.getSubscriptionStatus();
        const newStatus = !currentStatus;
        this.setSubscriptionStatus(newStatus);
        return newStatus;
    }

    /**
     * 檢查是否需要顯示訂閱提示
     * @returns {boolean} 是否需要顯示提示
     */
    shouldShowSubscriptionPrompt() {
        // 如果未訂閱且未曾顯示過提示，則顯示
        const hasShownPrompt = localStorage.getItem(this.promptShownKey) === 'true';
        const isSubscribed = this.getSubscriptionStatus();
        const isEmailSubscribed = this.getEmailSubscriptionStatus();

        if ((!isSubscribed && !isEmailSubscribed) && !hasShownPrompt) {
            return true;
        }
        return false;
    }

    /**
     * 標記已顯示訂閱提示
     */
    markSubscriptionPromptShown() {
        localStorage.setItem(this.promptShownKey, 'true');
    }
}

// 預設導出單例實例
export default new SubscriptionManager();