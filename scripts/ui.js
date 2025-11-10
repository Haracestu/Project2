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