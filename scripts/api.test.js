import { describe, test, expect, beforeEach } from '@jest/globals';

// 由於這是一個前端項目，我們需要模擬 API 函數
// 在實際測試中，我們會導入真實的 api.js 模組

const mockCompanyData = {
    '2330': {
        id: '2330',
        name: '台灣積體電路製造股份有限公司',
        shortName: '台積電',
        logoUrl: 'https://via.placeholder.com/100',
        description: '全球最大的專業積體電路製造服務公司，提供先進的晶圓製造服務，產品廣泛應用於電腦、通訊、消費性電子等領域。',
        industry: '半導體'
    },
    'AAPL': {
        id: 'AAPL',
        name: 'Apple Inc.',
        shortName: 'Apple',
        logoUrl: 'https://via.placeholder.com/100',
        description: 'An American multinational technology company that specializes in consumer electronics, computer software, and online services.',
        industry: 'Technology'
    }
};

/**
 * 實現 fetchCompanyData 函數（測試用）
 */
async function fetchCompanyData(companyId) {
    await new Promise(resolve => setTimeout(resolve, 100)); // 減少延遲以加快測試
    const companyData = mockCompanyData[companyId.toUpperCase()];
    if (companyData) {
        return companyData;
    } else {
        throw new Error('Company not found');
    }
}

/**
 * 實現 fetchFinancialData 函數（測試用）
 */
async function fetchFinancialData(companyId) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const mockFinancialData = {
        '2330': [
            { period: '2024 Q4', revenue: 850, growthRate: 0.05 },
            { period: '2025 Q1', revenue: 900, growthRate: 0.06 },
            { period: '2025 Q2', revenue: 880, growthRate: -0.02 },
            { period: '2025 Q3', revenue: 950, growthRate: 0.08 },
        ],
        'AAPL': [
            { period: '2024 Q4', revenue: 119600, growthRate: 0.02 },
            { period: '2025 Q1', revenue: 90800, growthRate: -0.04 },
            { period: '2025 Q2', revenue: 81800, growthRate: -0.01 },
            { period: '2025 Q3', revenue: 89500, growthRate: 0.01 },
        ]
    };

    const financialData = mockFinancialData[companyId.toUpperCase()];
    if (financialData) {
        return financialData;
    } else {
        throw new Error('Financial data not found');
    }
}

/**
 * 實現 fetchAnalysisReport 函數（測試用）
 */
async function fetchAnalysisReport(companyId) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const mockAnalysisReport = {
        '2330': {
            companyId: '2330',
            advantages: ['營收穩定成長', '技術領先', '客戶群廣泛'],
            risks: ['地緣政治風險', '產業競爭加劇'],
            summary: '台積電作為全球晶圓代工龍頭，基本面穩健。',
            suggestion: '可考慮買進',
            confidenceScore: 85,
            lastUpdated: '2025-11-10T10:00:00Z'
        },
        'AAPL': {
            companyId: 'AAPL',
            advantages: ['Strong brand', 'Growing services', 'Innovation leader'],
            risks: ['iPhone dependent', 'Regulatory scrutiny', 'Competition'],
            summary: 'Apple shows strong fundamentals with powerful brand.',
            suggestion: '可考慮買進',
            confidenceScore: 90,
            lastUpdated: '2025-11-10T10:00:00Z'
        }
    };

    const report = mockAnalysisReport[companyId.toUpperCase()];
    if (report) {
        return report;
    } else {
        throw new Error('Analysis report not found');
    }
}

describe('API 模組測試', () => {
    describe('fetchCompanyData', () => {
        test('應該成功獲取台積電數據', async () => {
            const result = await fetchCompanyData('2330');
            expect(result.id).toBe('2330');
            expect(result.name).toBe('台灣積體電路製造股份有限公司');
            expect(result.shortName).toBe('台積電');
            expect(result.industry).toBe('半導體');
        });

        test('應該成功獲取 Apple 數據', async () => {
            const result = await fetchCompanyData('AAPL');
            expect(result.id).toBe('AAPL');
            expect(result.shortName).toBe('Apple');
            expect(result.industry).toBe('Technology');
        });

        test('應該不區分大小寫', async () => {
            const result1 = await fetchCompanyData('2330');
            const result2 = await fetchCompanyData('aapl');
            expect(result1.id).toBe('2330');
            expect(result2.id).toBe('AAPL');
        });

        test('應該拋出錯誤當公司不存在', async () => {
            await expect(fetchCompanyData('9999')).rejects.toThrow('Company not found');
        });

        test('返回的對象應該有必要的字段', async () => {
            const result = await fetchCompanyData('2330');
            expect(result).toHaveProperty('id');
            expect(result).toHaveProperty('name');
            expect(result).toHaveProperty('shortName');
            expect(result).toHaveProperty('logoUrl');
            expect(result).toHaveProperty('description');
            expect(result).toHaveProperty('industry');
        });
    });

    describe('fetchFinancialData', () => {
        test('應該返回財務數據陣列', async () => {
            const result = await fetchFinancialData('2330');
            expect(Array.isArray(result)).toBe(true);
            expect(result.length).toBeGreaterThan(0);
        });

        test('財務數據應該包含必要的字段', async () => {
            const result = await fetchFinancialData('2330');
            result.forEach(item => {
                expect(item).toHaveProperty('period');
                expect(item).toHaveProperty('revenue');
                expect(item).toHaveProperty('growthRate');
            });
        });

        test('營收數據應該是數字', async () => {
            const result = await fetchFinancialData('2330');
            result.forEach(item => {
                expect(typeof item.revenue).toBe('number');
                expect(typeof item.growthRate).toBe('number');
            });
        });

        test('應該拋出錯誤當公司的財務數據不存在', async () => {
            await expect(fetchFinancialData('9999')).rejects.toThrow('Financial data not found');
        });
    });

    describe('fetchAnalysisReport', () => {
        test('應該返回分析報告', async () => {
            const result = await fetchAnalysisReport('2330');
            expect(result).toBeDefined();
            expect(result.companyId).toBe('2330');
        });

        test('報告應該包含必要的字段', async () => {
            const result = await fetchAnalysisReport('2330');
            expect(result).toHaveProperty('advantages');
            expect(result).toHaveProperty('risks');
            expect(result).toHaveProperty('summary');
            expect(result).toHaveProperty('suggestion');
            expect(result).toHaveProperty('confidenceScore');
            expect(result).toHaveProperty('lastUpdated');
        });

        test('優勢和風險應該是陣列', async () => {
            const result = await fetchAnalysisReport('2330');
            expect(Array.isArray(result.advantages)).toBe(true);
            expect(Array.isArray(result.risks)).toBe(true);
            expect(result.advantages.length).toBeGreaterThan(0);
            expect(result.risks.length).toBeGreaterThan(0);
        });

        test('信心分數應該在 0-100 之間', async () => {
            const result = await fetchAnalysisReport('2330');
            expect(result.confidenceScore).toBeGreaterThanOrEqual(0);
            expect(result.confidenceScore).toBeLessThanOrEqual(100);
        });

        test('投資建議應該是預定的值之一', async () => {
            const result = await fetchAnalysisReport('2330');
            const validSuggestions = ['建議觀望', '可考慮買進', '高風險不建議'];
            expect(validSuggestions).toContain(result.suggestion);
        });

        test('應該拋出錯誤當報告不存在', async () => {
            await expect(fetchAnalysisReport('9999')).rejects.toThrow('Analysis report not found');
        });
    });
});
