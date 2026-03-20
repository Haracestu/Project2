/**
 * 將公司數據渲染到公司資訊卡片容器中。
 * @param {object} company - 公司數據物件，符合 data-model.md 中的 Company 結構。
 */
function displayCompanyCard(company) {
    const container = document.getElementById('company-card-container');
    if (!container) {
        return;
    }

    // 清空舊內容
    container.innerHTML = '';

    const cardHTML = `
        <div class="company-card">
            <div class="card-header">
                <img src="${company.logoUrl}" alt="${company.shortName} Logo" class="company-logo">
                <div class="company-titles">
                    <h2>${company.name} (${company.id})</h2>
                    <span class="industry-tag">${company.industry}</span>
                </div>
            </div>
            <div class="card-body">
                <p>${company.description}</p>
            </div>
            <div class="card-footer">
                <button id="add-to-watchlist-button" data-company-id="${company.id}">加入觀察清單</button>
            </div>
        </div>
    `;

    container.innerHTML = cardHTML;
}

let revenueChartInstance = null; // 用於存放 Chart.js 實例

/**
 * 將財務數據渲染為營收趨勢圖。
 * @param {Array<object>} financialData - 財務數據陣列。
 */
function displayRevenueChart(financialData) {
    const ctx = document.getElementById('revenue-chart');
    if (!ctx) {
        return;
    }

    // 如果已有圖表實例，先銷毀它
    if (revenueChartInstance) {
        revenueChartInstance.destroy();
    }

    const labels = financialData.map(data => data.period);
    const revenues = financialData.map(data => data.revenue);
    const backgroundColors = financialData.map(data => data.growthRate >= 0 ? 'rgba(46, 204, 113, 0.2)' : 'rgba(231, 76, 60, 0.2)');
    const borderColors = financialData.map(data => data.growthRate >= 0 ? 'rgba(46, 204, 113, 1)' : 'rgba(231, 76, 60, 1)');

    revenueChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '營收 (百萬)',
                data: revenues,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '近期營收趨勢'
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}

/**
 * 將分析報告渲染到對應的容器中。
 * @param {object} report - 分析報告物件。
 */
function displayAnalysisReport(report) {
    const container = document.getElementById('analysis-container');
    if (!container) {
        return;
    }

    const suggestionClass = report.suggestion === '可考慮買進' ? 'buy' : (report.suggestion === '建議觀望' ? 'hold' : 'sell');

    const advantagesHTML = report.advantages.map(item => `<li>${item}</li>`).join('');
    const risksHTML = report.risks.map(item => `<li class="risk">${item}</li>`).join('');

    const reportHTML = `
        <div class="analysis-section">
            <h3>AI 分析摘要</h3>
            <p>${report.summary}</p>
        </div>
        <div class="analysis-section">
            <h3>優勢</h3>
            <ul>${advantagesHTML}</ul>
        </div>
        <div class="analysis-section">
            <h3>風險</h3>
            <ul>${risksHTML}</ul>
        </div>
        <div class="analysis-section">
            <h3>投資建議</h3>
            <div class="suggestion-card ${suggestionClass}">
                <p class="suggestion-text">${report.suggestion}</p>
                <p class="confidence-score">信心指數: ${report.confidenceScore} / 100</p>
            </div>
        </div>
    `;

    container.innerHTML = reportHTML;
}

// ===== 新上市股票功能 =====

/**
 * 顯示新上市股票統計資訊
 * @param {object} stats - 統計資料物件
 */
function displayNewListingStats(stats) {
    const container = document.getElementById('new-listing-stats');
    if (!container) return;

    const statsHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <span class="stat-label">總新上市股票</span>
                <span class="stat-value">${stats.totalNewStocks}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">最近7天</span>
                <span class="stat-value">${stats.recentStocksCount}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">平均首日漲跌</span>
                <span class="stat-value ${stats.averageFirstDayChange >= 0 ? 'positive' : 'negative'}">
                    ${stats.averageFirstDayChange >= 0 ? '+' : ''}${stats.averageFirstDayChange.toFixed(2)}%
                </span>
            </div>
            <div class="stat-item">
                <span class="stat-label">最後檢查</span>
                <span class="stat-value">${stats.lastCheckDate.toLocaleDateString('zh-TW')}</span>
            </div>
        </div>
    `;

    container.innerHTML = statsHTML;
}

/**
 * 顯示新上市股票列表
 * @param {Array} stocks - 新上市股票陣列
 */
function displayNewListingStocks(stocks) {
    const container = document.getElementById('new-listing-list');
    if (!container) return;

    if (stocks.length === 0) {
        container.innerHTML = '<p class="no-data">目前沒有新上市股票資料</p>';
        return;
    }

    const stocksHTML = stocks.map(stock => `
        <div class="stock-card" data-stock-id="${stock.id}">
            <div class="stock-header">
                <h3>${stock.shortName} (${stock.id})</h3>
                <span class="listing-date">${new Date(stock.listingDate).toLocaleDateString('zh-TW')}</span>
            </div>
            <div class="stock-body">
                <p class="industry">${stock.industry}</p>
                <p class="description">${stock.description}</p>
            </div>
            <div class="stock-footer">
                <div class="price-info">
                    <span class="first-day-price">首日價格: $${stock.firstDayPrice?.toFixed(2) || 'N/A'}</span>
                    <span class="first-day-change ${stock.firstDayChange >= 0 ? 'positive' : 'negative'}">
                        漲跌: ${stock.firstDayChange > 0 ? '+' : ''}${stock.firstDayChange?.toFixed(2) || '0.00'}%
                    </span>
                </div>
                <div class="stock-actions">
                    <button class="view-details-btn" data-stock-id="${stock.id}">查看詳情</button>
                    <button class="view-analysis-btn" data-stock-id="${stock.id}">StockSense分析</button>
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = `<div class="stocks-grid">${stocksHTML}</div>`;
}

/**
 * 顯示股票詳情modal
 * @param {object} stockDetails - 股票詳細資料
 */
function displayStockDetailsModal(stockDetails) {
    const modal = document.getElementById('stock-details-modal');
    const content = document.getElementById('stock-details-content');
    if (!modal || !content) return;

    const detailsHTML = `
        <div class="stock-details">
            <div class="details-header">
                <h2>${stockDetails.shortName || stockDetails.name} (${stockDetails.id})</h2>
                <div class="basic-info">
                    <span class="industry">${stockDetails.industry}</span>
                    <span class="market">${stockDetails.market}</span>
                    <span class="listing-date">上市日期: ${new Date(stockDetails.listingDate).toLocaleDateString('zh-TW')}</span>
                </div>
            </div>

            <div class="details-grid">
                <div class="detail-section">
                    <h3>基本資訊</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="label">公司全稱</span>
                            <span class="value">${stockDetails.name}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">首日開盤價</span>
                            <span class="value">$${stockDetails.firstDayPrice?.toFixed(2) || 'N/A'}</span>
                        </div>
                        <div class="info-item">
                            <span class="label">首日漲跌幅</span>
                            <span class="value ${stockDetails.firstDayChange >= 0 ? 'positive' : 'negative'}">
                                ${stockDetails.firstDayChange > 0 ? '+' : ''}${stockDetails.firstDayChange?.toFixed(2) || '0.00'}%
                            </span>
                        </div>
                        <div class="info-item">
                            <span class="label">產業別</span>
                            <span class="value">${stockDetails.industry}</span>
                        </div>
                        ${stockDetails.capital ? `
                        <div class="info-item">
                            <span class="label">資本額</span>
                            <span class="value">$${stockDetails.capital.toLocaleString()}萬</span>
                        </div>
                        ` : ''}
                        ${stockDetails.chairman ? `
                        <div class="info-item">
                            <span class="label">董事長</span>
                            <span class="value">${stockDetails.chairman}</span>
                        </div>
                        ` : ''}
                        ${stockDetails.established ? `
                        <div class="info-item">
                            <span class="label">成立日期</span>
                            <span class="value">${stockDetails.established}</span>
                        </div>
                        ` : ''}
                        ${stockDetails.employees ? `
                        <div class="info-item">
                            <span class="label">員工人數</span>
                            <span class="value">${stockDetails.employees}人</span>
                        </div>
                        ` : ''}
                    </div>
                </div>

                <div class="detail-section">
                    <h3>公司介紹</h3>
                    <p class="company-description">${stockDetails.description}</p>

                    ${stockDetails.website ? `
                    <div class="contact-info">
                        <h4>聯絡資訊</h4>
                        <p><strong>官方網站:</strong> <a href="${stockDetails.website}" target="_blank">${stockDetails.website}</a></p>
                        ${stockDetails.address ? `<p><strong>地址:</strong> ${stockDetails.address}</p>` : ''}
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    content.innerHTML = detailsHTML;
    modal.style.display = 'block';
}

/**
 * 隱藏股票詳情modal
 */
function hideStockDetailsModal() {
    const modal = document.getElementById('stock-details-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

/**
 * 更新訂閱狀態UI
 * @param {boolean} isSubscribed - 是否已訂閱
 */
function updateSubscriptionUI(isPushSubscribed, isEmailSubscribed) {
    const pushCheckbox = document.getElementById('new-listing-subscription');
    if (pushCheckbox) {
        pushCheckbox.checked = isPushSubscribed;
    }

    const emailCheckbox = document.getElementById('new-listing-email-subscription');
    if (emailCheckbox) {
        emailCheckbox.checked = isEmailSubscribed;
    }
}

// ===== 事件監聽器 =====

/**
 * 初始化新上市股票事件監聽器
 */
function initializeNewListingEventListeners() {
    // 訂閱切換事件
    const subscriptionCheckbox = document.getElementById('new-listing-subscription');
    if (subscriptionCheckbox) {
        subscriptionCheckbox.addEventListener('change', function() {
            const isSubscribed = this.checked;
            const event = new CustomEvent('newListingPushSubscriptionChanged', { detail: { isSubscribed } });
            window.dispatchEvent(event);
        });
    }

    const emailCheckbox = document.getElementById('new-listing-email-subscription');
    if (emailCheckbox) {
        emailCheckbox.addEventListener('change', function() {
            const isEmailSubscribed = this.checked;
            const event = new CustomEvent('newListingEmailSubscriptionChanged', { detail: { isEmailSubscribed } });
            window.dispatchEvent(event);
        });
    }

    // 股票詳情與分析按鈕事件
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('view-details-btn')) {
            const stockId = event.target.dataset.stockId;
            if (stockId) {
                const detailEvent = new CustomEvent('newListingViewDetailsClicked', { detail: { stockId } });
                window.dispatchEvent(detailEvent);
            }
        } else if (event.target.classList.contains('view-analysis-btn')) {
            const stockId = event.target.dataset.stockId;
            if (stockId) {
                const analysisEvent = new CustomEvent('newListingViewAnalysisClicked', { detail: { stockId } });
                window.dispatchEvent(analysisEvent);
            }
        }
    });

    // Modal關閉事件
    const modal = document.getElementById('stock-details-modal');
    if (modal) {
        // 點擊關閉按鈕
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', hideStockDetailsModal);
        }

        // 點擊modal背景關閉
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                hideStockDetailsModal();
            }
        });

        // ESC鍵關閉
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && modal.style.display === 'block') {
                hideStockDetailsModal();
            }
        });
    }
}

// 頁面載入完成後初始化事件監聽器
document.addEventListener('DOMContentLoaded', function() {
    initializeNewListingEventListeners();
});