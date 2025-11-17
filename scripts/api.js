/**
 * 模擬從 API 獲取公司基本數據。
 * @param {string} companyId - 公司股票代碼。
 * @returns {Promise<object>} 一個解析為公司數據物件的 Promise。
 */
async function fetchCompanyData(companyId) {
    // 模擬網絡延遲
    await new Promise(resolve => setTimeout(resolve, 500));

    // 模擬的 API 回應。在實際應用中，這將是一個網絡請求。
    const mockCompanyData = {
        '2330': {
            id: '2330',
            name: '台灣積體電路製造股份有限公司',
            shortName: '台積電',
            logoUrl: 'https://via.placeholder.com/100', // 使用佔位符圖片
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

    const companyData = mockCompanyData[companyId.toUpperCase()];

    if (companyData) {
        return companyData;
    } else {
        throw new Error('Company not found');
    }
}

/**
 * 模擬從 API 獲取公司財務數據。
 * @param {string} companyId - 公司股票代碼。
 * @returns {Promise<Array<object>>} 一個解析為財務數據陣列的 Promise。
 */
async function fetchFinancialData(companyId) {
    // 模擬網絡延遲
    await new Promise(resolve => setTimeout(resolve, 300));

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
 * 模擬從 API 獲取 AI 分析報告。
 * @param {string} companyId - 公司股票代碼。
 * @returns {Promise<object>} 一個解析為分析報告物件的 Promise。
 */
async function fetchAnalysisReport(companyId) {
    // 模擬網絡延遲
    await new Promise(resolve => setTimeout(resolve, 700));

    const mockAnalysisReport = {
        '2330': {
            companyId: '2330',
            advantages: [
                '營收穩定成長，顯示市場需求強勁。',
                '技術領先，為行業龍頭。',
                '客戶群廣泛，分散風險。'
            ],
            risks: [
                '地緣政治風險增加。',
                '產業競爭加劇，毛利率可能受影響。'
            ],
            summary: '台積電作為全球晶圓代工龍頭，基本面穩健，技術優勢明顯。近期營收表現強勁，但需注意地緣政治及產業競爭帶來的潛在風險。',
            suggestion: '可考慮買進', // 可選值: '建議觀望', '可考慮買進', '高風險不建議'
            confidenceScore: 85,
            lastUpdated: '2025-11-10T10:00:00Z'
        },
        'AAPL': {
            companyId: 'AAPL',
            advantages: [
                'Strong brand loyalty and ecosystem.',
                'Consistent revenue from services segment.',
                'Leader in innovation and product design.'
            ],
            risks: [
                'High dependence on iPhone sales.',
                'Subject to antitrust regulations and scrutiny.',
                'Intense competition in the tech industry.'
            ],
            summary: 'Apple shows strong fundamentals with its powerful brand and growing services revenue. However, its reliance on the iPhone and increasing regulatory pressures are notable risks.',
            suggestion: '可考慮買進', // 'Consider Buying'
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
