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