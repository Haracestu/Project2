import { describe, test, expect, beforeEach, afterEach, jest } from '@jest/globals';

// 為測試用途實現相關函數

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

// 模擬 watchlist 按鈕設置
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

    // 移除舊的事件監聽器（防止重複綁定）
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);

    newButton.addEventListener('click', () => {
        // 重新獲取最新的 watchlist
        let currentWatchlist = JSON.parse(localStorage.getItem('stocksense_watchlist')) || [];
        
        if (!currentWatchlist.some(item => item.id === companyId)) {
            currentWatchlist.push({ id: companyData.id, name: companyData.shortName });
            localStorage.setItem('stocksense_watchlist', JSON.stringify(currentWatchlist));
            
            newButton.textContent = '已加入觀察清單';
            newButton.disabled = true;
            newButton.classList.add('added');
        }
    });
}

// 模擬搜索處理函數
async function handleSearch(companyId, fetchFuncs) {
    // fetchFuncs 應包含 fetchCompanyData、fetchFinancialData、fetchAnalysisReport
    if (!companyId || !companyId.trim()) {
        throw new Error('請輸入公司代碼或名稱。');
    }

    try {
        const [companyData, financialData, analysisReport] = await Promise.all([
            fetchFuncs.fetchCompanyData(companyId),
            fetchFuncs.fetchFinancialData(companyId),
            fetchFuncs.fetchAnalysisReport(companyId)
        ]);

        return {
            companyData,
            financialData,
            analysisReport
        };
    } catch (error) {
        throw new Error('查詢失敗，請確認輸入的公司代碼是否正確。');
    }
}

describe('Main 模組測試', () => {
    beforeEach(() => {
        // 重置 localStorage
        localStorage.clear();
        jest.clearAllMocks();

        // 建立測試用的 DOM 結構
        document.body.innerHTML = `
            <div id="app">
                <input type="text" id="search-input" placeholder="輸入公司名稱或股票代碼...">
                <button id="search-button">查詢</button>
                <div id="company-card-container">
                    <button id="add-to-watchlist-button" data-company-id="2330">加入觀察清單</button>
                </div>
            </div>
        `;
    });

    afterEach(() => {
        document.body.innerHTML = '';
        localStorage.clear();
    });

    describe('setupWatchlistButton', () => {
        test('初次訪問時按鈕應該是可點擊的', () => {
            const mockCompany = {
                id: '2330',
                shortName: '台積電'
            };

            setupWatchlistButton(mockCompany);

            const button = document.getElementById('add-to-watchlist-button');
            expect(button.disabled).toBe(false);
            expect(button.textContent).toBe('加入觀察清單');
        });

        test('當公司已在 watchlist 時按鈕應該被禁用', () => {
            // 先將公司加入 watchlist
            const watchlist = [{ id: '2330', name: '台積電' }];
            localStorage.setItem('stocksense_watchlist', JSON.stringify(watchlist));

            const mockCompany = {
                id: '2330',
                shortName: '台積電'
            };

            setupWatchlistButton(mockCompany);

            // 重新查詢按鈕（因為 setupWatchlistButton 會複製節點）
            const button = document.getElementById('add-to-watchlist-button');
            expect(button.disabled).toBe(true);
            expect(button.textContent).toBe('已加入觀察清單');
            expect(button.classList.contains('added')).toBe(true);
        });

        test('點擊按鈕應該將公司添加到 localStorage', (done) => {
            const mockCompany = {
                id: '2330',
                shortName: '台積電'
            };

            setupWatchlistButton(mockCompany);

            // 取得新的按鈕（因為 setupWatchlistButton 會複製）
            const button = document.getElementById('add-to-watchlist-button');

            // 模擬點擊
            button.click();

            // 使用 setTimeout 確保事件已處理
            setTimeout(() => {
                const watchlist = JSON.parse(localStorage.getItem('stocksense_watchlist'));
                expect(watchlist).toBeDefined();
                expect(watchlist.length).toBe(1);
                expect(watchlist[0].id).toBe('2330');
                expect(button.disabled).toBe(true);
                done();
            }, 0);
        });

        test('點擊後按鈕文字應該改變', (done) => {
            const mockCompany = {
                id: '2330',
                shortName: '台積電'
            };

            setupWatchlistButton(mockCompany);

            const button = document.getElementById('add-to-watchlist-button');
            button.click();

            setTimeout(() => {
                expect(button.textContent).toBe('已加入觀察清單');
                done();
            }, 0);
        });

        test('不應該重複添加同一家公司', (done) => {
            const mockCompany = {
                id: '2330',
                shortName: '台積電'
            };

            setupWatchlistButton(mockCompany);

            const button = document.getElementById('add-to-watchlist-button');
            button.click();

            setTimeout(() => {
                // 再次點擊
                button.click();

                setTimeout(() => {
                    const watchlist = JSON.parse(localStorage.getItem('stocksense_watchlist'));
                    // 應該只有一個條目
                    expect(watchlist.filter(item => item.id === '2330').length).toBe(1);
                    done();
                }, 0);
            }, 0);
        });
    });

    describe('handleSearch', () => {
        test('空輸入應該拋出錯誤', async () => {
            const mockFunctions = {
                fetchCompanyData: jest.fn(),
                fetchFinancialData: jest.fn(),
                fetchAnalysisReport: jest.fn()
            };

            await expect(handleSearch('', mockFunctions)).rejects.toThrow('請輸入公司代碼或名稱。');
        });

        test('應該並行獲取所有數據', async () => {
            const mockCompanyData = { id: '2330', name: '台積電' };
            const mockFinancialData = [{ period: '2024 Q4', revenue: 850 }];
            const mockReportData = { companyId: '2330', suggestion: '可考慮買進' };

            const mockFunctions = {
                fetchCompanyData: jest.fn().mockResolvedValue(mockCompanyData),
                fetchFinancialData: jest.fn().mockResolvedValue(mockFinancialData),
                fetchAnalysisReport: jest.fn().mockResolvedValue(mockReportData)
            };

            const result = await handleSearch('2330', mockFunctions);

            expect(result.companyData).toEqual(mockCompanyData);
            expect(result.financialData).toEqual(mockFinancialData);
            expect(result.analysisReport).toEqual(mockReportData);
        });

        test('所有 API 函數應該被呼叫', async () => {
            const mockFunctions = {
                fetchCompanyData: jest.fn().mockResolvedValue({}),
                fetchFinancialData: jest.fn().mockResolvedValue([]),
                fetchAnalysisReport: jest.fn().mockResolvedValue({})
            };

            await handleSearch('2330', mockFunctions);

            expect(mockFunctions.fetchCompanyData).toHaveBeenCalledWith('2330');
            expect(mockFunctions.fetchFinancialData).toHaveBeenCalledWith('2330');
            expect(mockFunctions.fetchAnalysisReport).toHaveBeenCalledWith('2330');
        });

        test('當任何 API 失敗時應該拋出錯誤', async () => {
            const mockFunctions = {
                fetchCompanyData: jest.fn().mockRejectedValue(new Error('Company not found')),
                fetchFinancialData: jest.fn(),
                fetchAnalysisReport: jest.fn()
            };

            await expect(handleSearch('9999', mockFunctions)).rejects.toThrow('查詢失敗');
        });

        test('只允許 trim 後非空的輸入', async () => {
            const mockFunctions = {
                fetchCompanyData: jest.fn(),
                fetchFinancialData: jest.fn(),
                fetchAnalysisReport: jest.fn()
            };

            await expect(handleSearch('   ', mockFunctions)).rejects.toThrow('請輸入公司代碼或名稱。');
        });
    });
});
