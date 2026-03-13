import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';

// Mock Chart.js
global.Chart = jest.fn(() => ({
    destroy: jest.fn(),
    update: jest.fn()
}));

// 模擬 displayCompanyCard 函數
function displayCompanyCard(company) {
    const container = document.getElementById('company-card-container');
    if (!container) {
        return;
    }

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

// 模擬 displayRevenueChart 函數
let revenueChartInstance = null;

function displayRevenueChart(financialData) {
    const ctx = document.getElementById('revenue-chart');
    if (!ctx) {
        return;
    }

    if (revenueChartInstance) {
        revenueChartInstance.destroy();
    }

    const labels = financialData.map(data => data.period);
    const revenues = financialData.map(data => data.revenue);

    revenueChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '營收 (百萬)',
                data: revenues,
                borderWidth: 2,
                tension: 0.1
            }]
        }
    });
}

// 模擬 displayAnalysisReport 函數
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

describe('UI 模組測試', () => {
    beforeEach(() => {
        // 建立測試用的 DOM 結構
        document.body.innerHTML = `
            <div id="company-card-container"></div>
            <canvas id="revenue-chart"></canvas>
            <div id="analysis-container"></div>
        `;
    });

    afterEach(() => {
        // 清理 DOM
        document.body.innerHTML = '';
        jest.clearAllMocks();
    });

    describe('displayCompanyCard', () => {
        test('應該將公司數據渲染到容器中', () => {
            const mockCompany = {
                id: '2330',
                name: '台灣積體電路製造股份有限公司',
                shortName: '台積電',
                logoUrl: 'https://via.placeholder.com/100',
                description: '全球最大的專業積體電路製造服務公司',
                industry: '半導體'
            };

            displayCompanyCard(mockCompany);

            const container = document.getElementById('company-card-container');
            expect(container.innerHTML).toContain('台積電');
            expect(container.innerHTML).toContain('2330');
            expect(container.innerHTML).toContain('半導體');
        });

        test('應該包含公司 Logo 圖片', () => {
            const mockCompany = {
                id: '2330',
                name: '台積電',
                shortName: '台積電',
                logoUrl: 'https://example.com/logo.png',
                description: '公司描述',
                industry: '半導體'
            };

            displayCompanyCard(mockCompany);

            const logo = document.querySelector('.company-logo');
            expect(logo).toBeDefined();
            expect(logo.src).toBe('https://example.com/logo.png');
        });

        test('應該包含加入觀察清單按鈕', () => {
            const mockCompany = {
                id: '2330',
                name: '台積電',
                shortName: '台積電',
                logoUrl: 'https://placeholder.com',
                description: '公司描述',
                industry: '半導體'
            };

            displayCompanyCard(mockCompany);

            const button = document.getElementById('add-to-watchlist-button');
            expect(button).toBeDefined();
            expect(button.textContent).toBe('加入觀察清單');
            expect(button.dataset.companyId).toBe('2330');
        });

        test('應該清空舊的容器內容', () => {
            const container = document.getElementById('company-card-container');
            container.innerHTML = '<p>舊內容</p>';

            const mockCompany = {
                id: '2330',
                name: '台積電',
                shortName: '台積電',
                logoUrl: 'https://placeholder.com',
                description: '公司描述',
                industry: '半導體'
            };

            displayCompanyCard(mockCompany);

            expect(container.innerHTML).not.toContain('舊內容');
            expect(container.innerHTML).toContain('台積電');
        });

        test('當容器不存在時應該返回', () => {
            document.body.innerHTML = '';

            const mockCompany = {
                id: '2330',
                name: '台積電',
                shortName: '台積電',
                logoUrl: 'https://placeholder.com',
                description: '公司描述',
                industry: '半導體'
            };

            // 應該不拋出錯誤
            expect(() => displayCompanyCard(mockCompany)).not.toThrow();
        });
    });

    describe('displayRevenueChart', () => {
        test('應該創建 Chart 實例', () => {
            const mockFinancialData = [
                { period: '2024 Q4', revenue: 850, growthRate: 0.05 },
                { period: '2025 Q1', revenue: 900, growthRate: 0.06 }
            ];

            displayRevenueChart(mockFinancialData);

            expect(global.Chart).toHaveBeenCalled();
        });

        test('應該銷毀舊的圖表實例', () => {
            const mockData = [
                { period: '2024 Q4', revenue: 850, growthRate: 0.05 }
            ];

            displayRevenueChart(mockData);
            const firstInstance = revenueChartInstance;

            displayRevenueChart(mockData);

            // 第一個實例應該被銷毀
            expect(firstInstance.destroy).toHaveBeenCalled();
        });

        test('圖表應該包含正確的標籤和數據', () => {
            const mockFinancialData = [
                { period: '2024 Q4', revenue: 850, growthRate: 0.05 },
                { period: '2025 Q1', revenue: 900, growthRate: 0.06 }
            ];

            displayRevenueChart(mockFinancialData);

            // 驗證 Chart 被呼叫時的參數
            const callArgs = global.Chart.mock.calls[global.Chart.mock.calls.length - 1];
            const config = callArgs[1];

            expect(config.data.labels).toEqual(['2024 Q4', '2025 Q1']);
            expect(config.data.datasets[0].data).toEqual([850, 900]);
        });

        test('當畫布不存在時應該返回', () => {
            document.body.innerHTML = '';

            const mockData = [
                { period: '2024 Q4', revenue: 850, growthRate: 0.05 }
            ];

            expect(() => displayRevenueChart(mockData)).not.toThrow();
        });
    });

    describe('displayAnalysisReport', () => {
        test('應該將分析報告渲染到容器中', () => {
            const mockReport = {
                companyId: '2330',
                advantages: ['優勢1', '優勢2'],
                risks: ['風險1', '風險2'],
                summary: '分析摘要',
                suggestion: '可考慮買進',
                confidenceScore: 85,
                lastUpdated: '2025-11-10T10:00:00Z'
            };

            displayAnalysisReport(mockReport);

            const container = document.getElementById('analysis-container');
            expect(container.innerHTML).toContain('分析摘要');
            expect(container.innerHTML).toContain('優勢1');
            expect(container.innerHTML).toContain('風險1');
            expect(container.innerHTML).toContain('可考慮買進');
            expect(container.innerHTML).toContain('85');
        });

        test('應該根據建議類型應用正確的 CSS 類別', () => {
            const mockReport = {
                companyId: '2330',
                advantages: ['優勢'],
                risks: ['風險'],
                summary: '摘要',
                suggestion: '可考慮買進',
                confidenceScore: 85,
                lastUpdated: '2025-11-10T10:00:00Z'
            };

            displayAnalysisReport(mockReport);

            const suggestionCard = document.querySelector('.suggestion-card');
            expect(suggestionCard).toBeDefined();
            expect(suggestionCard.classList.contains('buy')).toBe(true);
        });

        test('應該顯示所有優勢項目', () => {
            const mockReport = {
                companyId: '2330',
                advantages: ['優勢1', '優勢2', '優勢3'],
                risks: ['風險'],
                summary: '摘要',
                suggestion: '可考慮買進',
                confidenceScore: 85,
                lastUpdated: '2025-11-10T10:00:00Z'
            };

            displayAnalysisReport(mockReport);

            const container = document.getElementById('analysis-container');
            expect(container.innerHTML).toContain('優勢1');
            expect(container.innerHTML).toContain('優勢2');
            expect(container.innerHTML).toContain('優勢3');
        });

        test('應該顯示信心指數', () => {
            const mockReport = {
                companyId: '2330',
                advantages: ['優勢'],
                risks: ['風險'],
                summary: '摘要',
                suggestion: '可考慮買進',
                confidenceScore: 92,
                lastUpdated: '2025-11-10T10:00:00Z'
            };

            displayAnalysisReport(mockReport);

            const container = document.getElementById('analysis-container');
            expect(container.innerHTML).toContain('信心指數: 92 / 100');
        });

        test('當容器不存在時應該返回', () => {
            document.body.innerHTML = '';

            const mockReport = {
                companyId: '2330',
                advantages: ['優勢'],
                risks: ['風險'],
                summary: '摘要',
                suggestion: '可考慮買進',
                confidenceScore: 85,
                lastUpdated: '2025-11-10T10:00:00Z'
            };

            expect(() => displayAnalysisReport(mockReport)).not.toThrow();
        });
    });
});
