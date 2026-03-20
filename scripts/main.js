document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('search-button');
    const searchInput = document.getElementById('search-input');

    if (searchButton && searchInput) {
        searchButton.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                handleSearch();
            }
        });
    }

    // 初始化新上市股票功能
    initializeNewListingFeatures();
});

async function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const companyId = searchInput.value.trim();

    if (!companyId) {
        alert('請輸入公司代碼或名稱。');
        return;
    }

    try {
        // 顯示載入狀態 (可選)
        // displayLoading(true);

        // 並行獲取所有數據
        const [companyData, financialData, analysisReport] = await Promise.all([
            fetchCompanyData(companyId),
            fetchFinancialData(companyId),
            fetchAnalysisReport(companyId)
        ]);

        displayCompanyCard(companyData);
        displayRevenueChart(financialData);
        displayAnalysisReport(analysisReport);

        // 設定觀察清單按鈕的事件
        setupWatchlistButton(companyData);

    } catch (error) {
        alert('查詢失敗，請確認輸入的公司代碼是否正確。');
    } finally {
        // 隱藏載入狀態 (可選)
        // displayLoading(false);
    }
}

function setupWatchlistButton(companyData) {
    const button = document.getElementById('add-to-watchlist-button');
    if (!button) return;

    const companyId = button.dataset.companyId;
    let watchlist = JSON.parse(localStorage.getItem('stocksense_watchlist')) || [];

    // 檢查初始狀態
    if (watchlist.some(item => item.id === companyId)) {
        button.textContent = '已加入觀察清單';
        button.disabled = true;
        button.classList.add('added');
    }

    button.addEventListener('click', () => {
        // 重新獲取最新的 watchlist，以防在其他地方被修改
        let currentWatchlist = JSON.parse(localStorage.getItem('stocksense_watchlist')) || [];
        
        if (!currentWatchlist.some(item => item.id === companyId)) {
            currentWatchlist.push({ id: companyData.id, name: companyData.shortName });
            localStorage.setItem('stocksense_watchlist', JSON.stringify(currentWatchlist));
            
            button.textContent = '已加入觀察清單';
            button.disabled = true;
            button.classList.add('added');
        }
    });
}

// ===== 新上市股票功能初始化 =====

/**
 * 初始化新上市股票功能
 */
async function initializeNewListingFeatures() {
    try {
        // 匯入必要的模組
        const { NewListingMonitor } = await import('./new-listing/new-listing-monitor.js');
        const { NotificationService } = await import('./new-listing/notification-service.js');
        const { SubscriptionManager } = await import('./new-listing/subscription-manager.js');

        // 創建監控器與服務實例
        const monitor = new NewListingMonitor();
        const notificationService = new NotificationService();
        const subscriptionManager = new SubscriptionManager();

        // Service Worker 註冊 (US2/T012)
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker
                .register('/sw.js')
                .then(() => console.log('Service Worker 註冊成功'))
                .catch(err => console.warn('Service Worker 註冊失敗:', err));
        }

        // 初始化訂閱 UI
        updateSubscriptionUI(
            subscriptionManager.getSubscriptionStatus(),
            subscriptionManager.getEmailSubscriptionStatus()
        );

        if (subscriptionManager.shouldShowSubscriptionPrompt()) {
            console.info('請考慮訂閱新上市股票推播/郵件摘要以取得最新資訊');
            subscriptionManager.markSubscriptionPromptShown();
        }

        // 新股票檢查與通知邏輯
        async function checkAndNotify() {
            const newStocks = await monitor.checkForNewListings();

            if (newStocks.length > 0) {
                await loadAndDisplayNewListingData(monitor);

                if (subscriptionManager.getSubscriptionStatus()) {
                    if (!notificationService.hasPermission()) {
                        await notificationService.requestPermission().catch(() => {});
                    }
                    for (const stock of newStocks) {
                        await notificationService.sendNewListingNotification(stock);
                    }
                }

                if (subscriptionManager.getEmailSubscriptionStatus()) {
                    await notificationService.sendDailySummaryEmail(newStocks);
                }
            }
        }

        // 初始檢查
        await checkAndNotify();

        // 每小時檢查一次新上市股票
        setInterval(checkAndNotify, 60 * 60 * 1000);

        // 每日摘要排程（在午夜觸發）
        scheduleDailySummary(monitor, notificationService, subscriptionManager);

        // 訂閱開關事件
        window.addEventListener('newListingPushSubscriptionChanged', (event) => {
            const { isSubscribed } = event.detail;
            subscriptionManager.setSubscriptionStatus(isSubscribed);
            if (isSubscribed) {
                notificationService.requestPermission().catch(() => {});
            }
        });

        window.addEventListener('newListingEmailSubscriptionChanged', (event) => {
            const { isEmailSubscribed } = event.detail;
            subscriptionManager.setEmailSubscriptionStatus(isEmailSubscribed);
        });

        // 手動檢查按鈕
        const checkButton = document.getElementById('check-new-listings');
        if (checkButton) {
            checkButton.addEventListener('click', checkAndNotify);
        }

        // 顯示現有資料
        await loadAndDisplayNewListingData(monitor);

        // 監聽股票詳情與分析按鈕
        setupStockDetailButtons(monitor);

    } catch (error) {
        console.error('初始化新上市股票功能失敗:', error);
    }
}

function scheduleDailySummary(monitor, notificationService, subscriptionManager) {
    const now = new Date();
    const nextRun = new Date(now);
    nextRun.setHours(24, 0, 0, 0); // 下一個午夜
    const msUntilNextRun = nextRun.getTime() - now.getTime();

    setTimeout(async function dailyTask() {
        if (subscriptionManager.getEmailSubscriptionStatus()) {
            const currentStocks = monitor.getStoredNewStocks();
            await notificationService.sendDailySummaryEmail(currentStocks);
        }

        setTimeout(dailyTask, 24 * 60 * 60 * 1000);
    }, msUntilNextRun);
}


/**
 * 載入並顯示新上市股票資料
 * @param {NewListingMonitor} monitor - 新上市股票監控器實例
 */
async function loadAndDisplayNewListingData(monitor) {
    try {
        // 獲取統計資料
        const stats = monitor.getStatistics();

        // 顯示統計資訊
        if (typeof displayNewListingStats === 'function') {
            displayNewListingStats(stats);
        }

        // 獲取新股票列表
        const storedStocks = monitor.getStoredNewStocks();

        // 顯示股票列表
        if (typeof displayNewListingStocks === 'function') {
            displayNewListingStocks(storedStocks);
        }

        // 設定股票詳情按鈕事件
        setupStockDetailButtons(monitor);

    } catch (error) {
        console.error('載入新上市股票資料失敗:', error);
    }
}

/**
 * 設定股票詳情按鈕事件
 * @param {NewListingMonitor} monitor - 新上市股票監控器實例
 */
function setupStockDetailButtons(monitor) {
    window.addEventListener('newListingViewDetailsClicked', async (event) => {
        const stockId = event.detail?.stockId;
        if (!stockId) return;

        try {
            const stockDetails = await monitor.getIntegratedStockDetails(stockId);
            if (typeof displayStockDetailsModal === 'function') {
                displayStockDetailsModal(stockDetails);
            }
        } catch (error) {
            console.error('載入股票詳情失敗:', error);
            alert('無法載入股票詳情，請稍後再試。');
        }
    });

    window.addEventListener('newListingViewAnalysisClicked', async (event) => {
        const stockId = event.detail?.stockId;
        if (!stockId) return;

        try {
            const report = await fetchAnalysisReport(stockId);
            if (typeof displayAnalysisReport === 'function') {
                displayAnalysisReport(report);
            }
        } catch (error) {
            console.error('載入 StockSense 分析失敗:', error);
            alert('無法載入 StockSense 分析，請稍後再試。');
        }
    });
}