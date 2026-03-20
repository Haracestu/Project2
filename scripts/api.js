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

export { fetchCompanyData, fetchFinancialData, fetchAnalysisReport };

// ===== TWSE API 整合 =====

/**
 * 從台灣證交所獲取新上市股票
 * @returns {Promise<Array>} 新上市股票陣列
 */
export async function fetchNewListingsFromTWSE() {
    // 模擬網路延遲
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 模擬API回應 - 在實際實現中，這會是真實的API呼叫
    const mockNewStocks = [
        {
            id: '9962',
            name: '有益健康生技股份有限公司',
            shortName: '有益健康',
            listingDate: '2026-03-13',
            firstDayPrice: 45.0,
            firstDayChange: 8.5,
            industry: '生技醫療',
            description: '專注於健康食品與保健產品的生技公司',
            market: '上櫃'
        },
        {
            id: '8499',
            name: '鼎炫科技股份有限公司',
            shortName: '鼎炫',
            listingDate: '2026-03-12',
            firstDayPrice: 68.0,
            firstDayChange: -2.3,
            industry: '電子零組件',
            description: '專業的電子零組件設計與製造公司',
            market: '上櫃'
        }
    ];

    // 過濾出最近7天的新股票（模擬）
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    return mockNewStocks.filter(stock => {
        const stockDate = new Date(stock.listingDate);
        stockDate.setHours(0, 0, 0, 0);
        return stockDate >= sevenDaysAgo;
    });
}

/**
 * 從台灣證交所載入股票詳細資料
 * @param {string} stockId - 股票代碼
 * @returns {Promise<Object>} 股票詳細資料
 */
export async function loadStockDetailsFromTWSE(stockId) {
    // 模擬網路延遲
    await new Promise(resolve => setTimeout(resolve, 500));

    // 模擬詳細資料庫
    const mockDetailsDB = {
        '9962': {
            id: '9962',
            name: '有益健康生技股份有限公司',
            shortName: '有益健康',
            industry: '生技醫療',
            capital: 500000000,
            chairman: '張董事長',
            established: '2020-01-01',
            description: '專注於健康食品與保健產品的生技公司，擁有完整的保健品生產線和研發團隊。',
            address: '台北市中山區',
            website: 'https://www.beneficial-health.com',
            employees: 150
        },
        '8499': {
            id: '8499',
            name: '鼎炫科技股份有限公司',
            shortName: '鼎炫',
            industry: '電子零組件',
            capital: 800000000,
            chairman: '李董事長',
            established: '2018-06-15',
            description: '專業的電子零組件設計與製造公司，專注於高頻高速連接器和電源管理晶片。',
            address: '新竹科學園區',
            website: 'https://www.dingxuan-tech.com',
            employees: 300
        }
    };

    if (!mockDetailsDB[stockId]) {
        throw new Error('股票不存在');
    }

    return mockDetailsDB[stockId];
}
